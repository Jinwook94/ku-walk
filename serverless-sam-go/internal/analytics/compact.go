package analytics

import (
	"bytes"
	"compress/zlib"
	"context"
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"io"
	"strings"
	"time"

	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/feature/dynamodb/attributevalue"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb/types"
)

type item = map[string]types.AttributeValue

// Leave room for DynamoDB's per-item storage overhead. All numbers in the
// analytics schema are integers. Round their estimated sizes up.
const itemBudget = 920

func itemBytes(m item) int {
	n := 0
	for k, v := range m {
		n += len(k) + valueBytes(v)
	}
	return n
}

func valueBytes(v types.AttributeValue) int {
	switch a := v.(type) {
	case *types.AttributeValueMemberS:
		return len(a.Value)
	case *types.AttributeValueMemberN:
		return 2 + (len(a.Value)+1)/2
	case *types.AttributeValueMemberB:
		return len(a.Value)
	case *types.AttributeValueMemberM:
		return 3 + len(a.Value) + itemBytes(a.Value)
	case *types.AttributeValueMemberL:
		n := 3 + len(a.Value)
		for _, child := range a.Value {
			n += valueBytes(child)
		}
		return n
	default:
		return itemBudget + 1
	}
}

type details struct {
	ClientContext
	SentAt     string         `json:"sent,omitempty"`
	Properties map[string]any `json:"properties"`
}

func sentAt(ms int64) string {
	return time.UnixMilli(ms).UTC().Format("2006-01-02T15:04:05.000Z")
}

// Storage version 1 is independent of the public event schema. Keep the
// visitor, day index, timestamps, country and session directly queryable.
func encodeRecord(r Record) (item, []item, error) {
	m, err := attributevalue.MarshalMap(r)
	if err != nil {
		return nil, nil, err
	}
	m["v"] = &types.AttributeValueMemberN{Value: "1"}
	for _, key := range []string{"$device_id", "$insert_id", "time", "service", "origin", "actor_type", "client_platform"} {
		delete(m, key)
	}
	if r.SentAt == sentAt(r.OccurredAtMS) {
		delete(m, "event_sent_at")
	}
	if itemBytes(m) <= itemBudget {
		return m, nil, nil
	}

	// Long user agents, heart bursts or many visited cells can exceed the
	// budget. Only compress outliers. Retain all validated values losslessly.
	var buf bytes.Buffer
	w := zlib.NewWriter(&buf)
	extra := details{ClientContext: r.ClientContext, Properties: r.Properties}
	extra.DeviceID, extra.SessionID = "", ""
	if m["event_sent_at"] != nil {
		extra.SentAt = r.SentAt
	}
	if err := json.NewEncoder(w).Encode(extra); err != nil {
		return nil, nil, err
	}
	if err := w.Close(); err != nil {
		return nil, nil, err
	}
	head := item{}
	for _, k := range []string{"v", "visitor_key", "event_key", "event_day", "expires_at", "event", "occurred_at_ms", "distinct_id", "session_id", "viewer_country", "environment", "schema_version", "time_processed_utc"} {
		if v, ok := m[k]; ok {
			head[k] = v
		}
	}
	data := buf.Bytes()
	head["z"] = &types.AttributeValueMemberB{Value: data}
	if itemBytes(head) <= itemBudget {
		return head, nil, nil
	}
	delete(head, "z")

	// Rare incompressible records use immutable parts outside the day index.
	// Include expiry in the identity so a retry can never shorten a prior TTL.
	ref := fmt.Sprintf("parts#%d#%x", r.ExpiresAt, sha256.Sum256(data))
	head["ref"] = &types.AttributeValueMemberS{Value: ref}
	var parts []item
	for len(data) > 0 {
		n := min(768, len(data))
		parts = append(parts, item{
			"visitor_key": head["ref"], "event_key": &types.AttributeValueMemberS{Value: fmt.Sprintf("%06d", len(parts))},
			"expires_at": m["expires_at"], "z": &types.AttributeValueMemberB{Value: data[:n]},
		})
		data = data[n:]
	}
	return head, parts, nil
}

func (s Store) readParts(ctx context.Context, ref *types.AttributeValueMemberS, expires int64) ([]byte, error) {
	result, err := s.Client.Query(ctx, &dynamodb.QueryInput{
		TableName: &s.Table, ConsistentRead: aws.Bool(true),
		KeyConditionExpression:    aws.String("visitor_key = :ref"),
		ExpressionAttributeValues: item{":ref": ref},
	})
	if err != nil {
		return nil, err
	}
	var data []byte
	for _, part := range result.Items {
		z, ok := part["z"].(*types.AttributeValueMemberB)
		if !ok {
			return nil, fmt.Errorf("invalid analytics part")
		}
		data = append(data, z.Value...)
	}
	if fmt.Sprintf("parts#%d#%x", expires, sha256.Sum256(data)) != ref.Value {
		return nil, fmt.Errorf("incomplete analytics parts")
	}
	return data, nil
}

func (s Store) decodeRecord(ctx context.Context, m item) (Record, error) {
	var r Record
	if err := attributevalue.UnmarshalMap(m, &r); err != nil {
		return r, err
	}
	if m["v"] == nil || r.ExpiresAt <= time.Now().Unix() {
		return r, nil
	}
	if v, ok := m["v"].(*types.AttributeValueMemberN); !ok || v.Value != "1" {
		return r, fmt.Errorf("unknown analytics storage version")
	}
	var payload []byte
	if ref, ok := m["ref"].(*types.AttributeValueMemberS); ok {
		data, err := s.readParts(ctx, ref, r.ExpiresAt)
		if err != nil {
			return r, err
		}
		payload = data
	} else if z, ok := m["z"].(*types.AttributeValueMemberB); ok {
		payload = z.Value
	}
	if payload != nil {
		reader, err := zlib.NewReader(bytes.NewReader(payload))
		if err != nil {
			return r, err
		}
		defer reader.Close()
		data, err := io.ReadAll(io.LimitReader(reader, MaxBody*4))
		if err != nil {
			return r, err
		}
		extra := details{}
		if err := json.Unmarshal(data, &extra); err != nil {
			return r, err
		}
		r.SentAt = extra.SentAt
		extra.SessionID = r.SessionID
		r.ClientContext, r.Properties = extra.ClientContext, extra.Properties
	}
	_, id, ok := strings.Cut(r.EventKey, "#")
	if !ok {
		return r, fmt.Errorf("missing event id")
	}
	r.InsertID = id
	r.DeviceID = r.DistinctID
	r.Time = time.UnixMilli(r.OccurredAtMS).Unix()
	if r.SentAt == "" {
		r.SentAt = sentAt(r.OccurredAtMS)
	}
	r.Service = "ku-walk"
	r.Origin = ClientOrigin
	if r.Name == "api_called" {
		r.Origin = ServerOrigin
	}
	r.ActorType = "system"
	if r.DeviceID != "" {
		r.ActorType = "anonymous"
		r.ClientPlatform = "WEB"
	}
	return r, nil
}
