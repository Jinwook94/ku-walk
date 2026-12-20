package analytics

import (
	"context"
	"encoding/json"
	"fmt"
	"math/rand/v2"
	"net/url"
	"os"
	"reflect"
	"strings"
	"testing"
	"time"

	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/credentials"
	"github.com/aws/aws-sdk-go-v2/feature/dynamodb/attributevalue"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb/types"
)

func sampleRecord(now time.Time) Record {
	e := Event{Name: "play_summary", SchemaVersion: 1, OccurredAt: now.UnixMilli(), SentAt: sentAt(now.UnixMilli()),
		InsertID: "4988f421-0544-4450-a06e-2c179a782380",
		Context: ClientContext{DeviceID: "86289638-6365-4a5c-91c2-2fd1d1bede01", SessionID: "358bef56-8f50-4256-9d98-6de5b4e55e6c",
			Language: "ko-KR", TimeZone: "Asia/Seoul", Browser: "Chrome", OS: "iOS", AppVersion: "8b804d507e17",
			ScreenWidth: 412, ScreenHeight: 892, UserAgent: strings.Repeat("a", 100), InitialReferrer: "https://t.co"},
		Properties: map[string]any{"region": "korea-university", "mode": "walk", "last_x_m": -111.0, "last_y_m": 45.0, "last_z_m": 28.0, "last_place": "중앙광장", "visited_cells": []any{"-2:0"}, "walk_cm": 125.0, "drive_cm": 0.0, "fly_cm": 10.0, "camera_yaw_deg": 60.0, "camera_pitch_deg": 12.0, "play_ms": 10000.0, "active_ms": 6000.0, "joystick_ms": 5000.0}}
	r := record(e, ClientOrigin, "prod", now, 90)
	r.ViewerCountry = "KR"
	return r
}

func TestCompactRecord(t *testing.T) {
	now := time.Now().UTC()
	small := sampleRecord(now)
	large := small
	large.UserAgent = strings.Repeat("a", 1024)
	large.SentAt = now.Add(time.Second).Format(time.RFC3339Nano)
	api := record(APICall("$connect", "request==", "", 200, now, ClientContext{}), ServerOrigin, "prod", now, 90)
	for i, r := range []Record{small, large, api} {
		legacy, err := attributevalue.MarshalMap(r)
		if err != nil {
			t.Fatal(err)
		}
		head, parts, err := encodeRecord(r)
		if err != nil || len(parts) > 0 || itemBytes(head) > itemBudget {
			t.Fatalf("case %d: %d bytes, %d parts, %v", i, itemBytes(head), len(parts), err)
		}
		if (head["z"] != nil) != (i == 1) {
			t.Fatalf("wrong format %d", i)
		}
		for _, m := range []item{head, legacy} {
			got, err := (Store{}).decodeRecord(context.Background(), m)
			// Generic DynamoDB properties decode all integer types as float64.
			a, e1 := json.Marshal(got)
			b, e2 := json.Marshal(r)
			if err != nil || e1 != nil || e2 != nil || string(a) != string(b) || got.ExpiresAt != r.ExpiresAt || got.VisitorKey != r.VisitorKey || got.EventKey != r.EventKey || got.EventDay != r.EventDay {
				t.Fatalf("round trip %d failed: %v", i, err)
			}
		}
	}
}

func TestMixedDynamoRecords(t *testing.T) {
	endpoint := os.Getenv("DYNAMODB_LOCAL_URL")
	if endpoint == "" {
		t.Skip("requires DynamoDB Local")
	}
	u, err := url.Parse(endpoint)
	if err != nil || u.Scheme != "http" || u.Hostname() != "127.0.0.1" && u.Hostname() != "localhost" {
		t.Fatal("use a loopback endpoint")
	}
	client := dynamodb.NewFromConfig(aws.Config{Region: "ap-northeast-2", Credentials: credentials.NewStaticCredentialsProvider("local", "local", "")}, func(o *dynamodb.Options) { o.BaseEndpoint = &endpoint })
	s := Store{Client: client, Table: fmt.Sprintf("compact-test-%d", time.Now().UnixNano())}
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()
	keys := func(hash string) []types.KeySchemaElement {
		return []types.KeySchemaElement{{AttributeName: &hash, KeyType: types.KeyTypeHash}, {AttributeName: aws.String("event_key"), KeyType: types.KeyTypeRange}}
	}
	table := dynamodb.CreateTableInput{TableName: &s.Table, BillingMode: types.BillingModePayPerRequest, KeySchema: keys("visitor_key"),
		GlobalSecondaryIndexes: []types.GlobalSecondaryIndex{{IndexName: aws.String(DayIndex), KeySchema: keys("event_day"), Projection: &types.Projection{ProjectionType: types.ProjectionTypeAll}}}}
	for _, k := range []string{"visitor_key", "event_day", "event_key"} {
		table.AttributeDefinitions = append(table.AttributeDefinitions, types.AttributeDefinition{AttributeName: &k, AttributeType: types.ScalarAttributeTypeS})
	}
	if _, err := client.CreateTable(ctx, &table); err != nil {
		t.Fatal(err)
	}
	defer client.DeleteTable(context.Background(), &dynamodb.DeleteTableInput{TableName: &s.Table})
	now := time.Now().UTC().Truncate(time.Hour)
	var want []Record
	for i := range 4 {
		r := sampleRecord(now.Add(time.Duration(i) * time.Second))
		switch i {
		case 0:
			m, err := attributevalue.MarshalMap(r)
			if err != nil {
				t.Fatal(err)
			}
			if err = s.putOnce(ctx, m); err != nil {
				t.Fatal(err)
			}
		case 2:
			r.UserAgent = strings.Repeat("b", 1024)
		case 3:
			rng := rand.New(rand.NewPCG(3, 9))
			b := make([]byte, 1024)
			for j := range b {
				b[j] = byte(33 + rng.IntN(90))
			}
			r.UserAgent = string(b)
			head, parts, err := encodeRecord(r)
			if err != nil || len(parts) < 2 || itemBytes(head) > itemBudget {
				t.Fatal("expected multipart")
			}
			for _, p := range parts {
				if itemBytes(p) > itemBudget || p["event_day"] != nil || p["expires_at"] == nil {
					t.Fatal("invalid part")
				}
			}
		}
		want = append(want, r)
		for range 2 {
			if err := s.Put(ctx, r); err != nil {
				t.Fatal(err)
			}
		}
	}
	for index, value := range map[string]string{"": want[0].VisitorKey, DayIndex: want[0].EventDay} {
		var got []Record
		err := s.Query(ctx, index, value, now, now.Add(time.Minute), func(r Record) error { got = append(got, r); return nil })
		if err != nil || !reflect.DeepEqual(want, got) {
			t.Fatalf("mixed query %q returned %d rows: %v", index, len(got), err)
		}
	}
}
