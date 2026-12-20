package analytics

import (
	"context"
	"errors"
	"fmt"
	"time"

	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb/types"
)

const DayIndex = "by_event_day"

type Record struct {
	ViewerCountry  string `json:"viewer_country,omitempty" dynamodbav:"viewer_country,omitempty"`
	VisitorKey     string `json:"-" dynamodbav:"visitor_key"`
	EventKey       string `json:"-" dynamodbav:"event_key"`
	EventDay       string `json:"-" dynamodbav:"event_day"`
	ExpiresAt      int64  `json:"-" dynamodbav:"expires_at"`
	Name           string `json:"event" dynamodbav:"event"`
	SchemaVersion  int    `json:"schema_version" dynamodbav:"schema_version"`
	Service        string `json:"service" dynamodbav:"service"`
	Environment    string `json:"environment" dynamodbav:"environment"`
	Origin         string `json:"origin" dynamodbav:"origin"`
	ActorType      string `json:"actor_type" dynamodbav:"actor_type"`
	ClientPlatform string `json:"client_platform" dynamodbav:"client_platform"`
	DistinctID     string `json:"distinct_id,omitempty" dynamodbav:"distinct_id,omitempty"`
	Time           int64  `json:"time" dynamodbav:"time"`
	OccurredAtMS   int64  `json:"occurred_at_ms" dynamodbav:"occurred_at_ms"`
	SentAt         string `json:"event_sent_at" dynamodbav:"event_sent_at"`
	ProcessedAt    string `json:"time_processed_utc" dynamodbav:"time_processed_utc"`
	InsertID       string `json:"$insert_id" dynamodbav:"$insert_id"`
	ClientContext
	Properties map[string]any `json:"properties" dynamodbav:"properties"`
}

type Store struct {
	Client *dynamodb.Client
	Table  string
}

func record(event Event, origin, environment string, now time.Time, retentionDays int) Record {
	occurred := time.UnixMilli(event.OccurredAt).UTC()
	day := occurred.Format(time.DateOnly)
	visitorKey, actor, platform := event.Context.DeviceID, "anonymous", "WEB"
	if visitorKey == "" {
		// Spread unattributed API events over days and omit them from visitor counts.
		visitorKey, actor, platform = "unattributed#"+day, "system", ""
	}
	return Record{
		VisitorKey: visitorKey, EventKey: fmt.Sprintf("%013d#%s", event.OccurredAt, event.InsertID),
		EventDay: event.Name + "#" + day, ExpiresAt: occurred.AddDate(0, 0, retentionDays).Unix(),
		Name: event.Name, SchemaVersion: event.SchemaVersion,
		Service: "ku-walk", Environment: environment, Origin: origin,
		ActorType: actor, ClientPlatform: platform, DistinctID: event.Context.DeviceID,
		Time: occurred.Unix(), OccurredAtMS: event.OccurredAt, SentAt: event.SentAt,
		ProcessedAt: now.UTC().Format(time.RFC3339Nano), InsertID: event.InsertID,
		ClientContext: event.Context, Properties: event.Properties,
	}
}

func (s Store) Put(ctx context.Context, record Record) error {
	head, parts, err := encodeRecord(record)
	if err != nil {
		return err
	}
	// Publish the indexed event only after every part is durable.
	for _, part := range parts {
		if err := s.putOnce(ctx, part); err != nil {
			return err
		}
	}
	return s.putOnce(ctx, head)
}

func (s Store) putOnce(ctx context.Context, item item) error {
	_, err := s.Client.PutItem(ctx, &dynamodb.PutItemInput{
		TableName: &s.Table, Item: item, ConditionExpression: aws.String("attribute_not_exists(event_key)"),
	})
	var duplicate *types.ConditionalCheckFailedException
	if errors.As(err, &duplicate) {
		return nil
	}
	return err
}

func (s Store) Query(ctx context.Context, index, value string, start, end time.Time, visit func(Record) error) error {
	keyName := "visitor_key"
	if index != "" {
		keyName = "event_day"
	}
	query := &dynamodb.QueryInput{
		TableName:                &s.Table,
		KeyConditionExpression:   aws.String("#key = :key AND event_key BETWEEN :start AND :end"),
		ExpressionAttributeNames: map[string]string{"#key": keyName},
		ExpressionAttributeValues: map[string]types.AttributeValue{
			":key":   &types.AttributeValueMemberS{Value: value},
			":start": &types.AttributeValueMemberS{Value: fmt.Sprintf("%013d#", start.UnixMilli())},
			":end":   &types.AttributeValueMemberS{Value: fmt.Sprintf("%013d#", end.UnixMilli())},
		},
	}
	if index != "" {
		query.IndexName = aws.String(index)
	}
	paginator := dynamodb.NewQueryPaginator(s.Client, query)
	for paginator.HasMorePages() {
		page, err := paginator.NextPage(ctx)
		if err != nil {
			return err
		}
		for _, item := range page.Items {
			row, err := s.decodeRecord(ctx, item)
			if err != nil {
				return err
			}
			if row.OccurredAtMS >= end.UnixMilli() || row.ExpiresAt <= time.Now().Unix() {
				continue
			}
			if err := visit(row); err != nil {
				return err
			}
		}
	}
	return nil
}
