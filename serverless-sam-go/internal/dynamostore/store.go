package dynamostore

import (
	"context"
	"errors"
	"fmt"
	"math/rand/v2"
	"slices"
	"strconv"
	"strings"
	"time"

	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/feature/dynamodb/attributevalue"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb/types"

	"ku-walk/chat/internal/analytics"
	"ku-walk/chat/internal/chat"
)

const (
	room        = "global"
	sendRateTTL = 3 * time.Hour
)

type Store struct {
	Client       *dynamodb.Client
	StateTable   string
	MessageTable string
}

func key(partition, sort string) map[string]types.AttributeValue {
	return map[string]types.AttributeValue{"pk": str(partition), "sk": str(sort)}
}

func str(value string) *types.AttributeValueMemberS {
	return &types.AttributeValueMemberS{Value: value}
}
func num(value int64) *types.AttributeValueMemberN {
	return &types.AttributeValueMemberN{Value: strconv.FormatInt(value, 10)}
}

type connectionEntry struct {
	GuestID   string                  `dynamodbav:"guest_id"`
	Nickname  string                  `dynamodbav:"nickname"`
	Expires   int64                   `dynamodbav:"expires_at"`
	Analytics analytics.ClientContext `dynamodbav:"analytics,omitempty"`
}

func (s Store) Join(ctx context.Context, connectionID string, connection chat.Connection, now, expires time.Time) (chat.Connection, bool, error) {
	entry := connectionEntry{GuestID: connection.ID, Nickname: connection.Nickname, Expires: expires.Unix(), Analytics: connection.Analytics}
	item, err := attributevalue.MarshalMap(entry)
	if err != nil {
		return chat.Connection{}, false, fmt.Errorf("encode chat connection: %w", err)
	}
	item["pk"], item["sk"] = str(room), str("connection#"+connectionID)
	_, err = s.Client.PutItem(ctx, &dynamodb.PutItemInput{
		TableName: &s.StateTable, Item: item, ConditionExpression: aws.String("attribute_not_exists(sk) OR expires_at <= :now"),
		ExpressionAttributeValues: map[string]types.AttributeValue{":now": num(now.Unix())},
	})
	created := err == nil
	var conditional *types.ConditionalCheckFailedException
	if errors.As(err, &conditional) {
		connection, err = s.Connection(ctx, connectionID, now)
		if err == nil && connection.ID == "" {
			err = chat.ErrGone
		}
	}
	if err != nil {
		return chat.Connection{}, false, fmt.Errorf("register chat connection: %w", err)
	}
	return connection, created, s.initSendRate(ctx, connection.ID, now)
}

func (s Store) Connection(ctx context.Context, connectionID string, now time.Time) (chat.Connection, error) {
	response, err := s.Client.GetItem(ctx, &dynamodb.GetItemInput{
		TableName: &s.StateTable, Key: key(room, "connection#"+connectionID), ConsistentRead: aws.Bool(true),
	})
	if err != nil {
		return chat.Connection{}, fmt.Errorf("read chat connection: %w", err)
	}
	return decodeConnection(response.Item, now)
}

// Refresh only a live registration. A late ping must never recreate a disconnected guest.
func (s Store) Refresh(ctx context.Context, connectionID string, now, expires time.Time) (chat.Connection, error) {
	response, err := s.Client.UpdateItem(ctx, &dynamodb.UpdateItemInput{
		TableName: &s.StateTable, Key: key(room, "connection#"+connectionID),
		ConditionExpression:       aws.String("expires_at > :now"),
		UpdateExpression:          aws.String("SET expires_at = :expires"),
		ExpressionAttributeValues: map[string]types.AttributeValue{":now": num(now.Unix()), ":expires": num(expires.Unix())},
		ReturnValues:              types.ReturnValueAllNew,
	})
	var conditional *types.ConditionalCheckFailedException
	if errors.As(err, &conditional) {
		return chat.Connection{}, nil
	}
	if err != nil {
		return chat.Connection{}, fmt.Errorf("refresh chat connection: %w", err)
	}
	return decodeConnection(response.Attributes, now)
}

func decodeConnection(item map[string]types.AttributeValue, now time.Time) (chat.Connection, error) {
	var entry connectionEntry
	if err := attributevalue.UnmarshalMap(item, &entry); err != nil {
		return chat.Connection{}, fmt.Errorf("decode chat connection: %w", err)
	}
	if entry.Expires <= now.Unix() {
		return chat.Connection{}, nil
	}
	return chat.Connection{Guest: chat.Guest{ID: entry.GuestID, Nickname: entry.Nickname}, Analytics: entry.Analytics}, nil
}

func (s Store) Disconnect(ctx context.Context, connectionID string) (analytics.ClientContext, bool, error) {
	response, err := s.Client.DeleteItem(ctx, &dynamodb.DeleteItemInput{
		TableName: &s.StateTable, Key: key(room, "connection#"+connectionID),
		ReturnValues: types.ReturnValueAllOld,
	})
	if err != nil {
		return analytics.ClientContext{}, false, fmt.Errorf("remove chat connection: %w", err)
	}
	var entry connectionEntry
	// A stale or malformed analytics field must not make disconnect fail.
	_ = attributevalue.UnmarshalMap(response.Attributes, &entry)
	return entry.Analytics, len(response.Attributes) > 0, nil
}

func (s Store) Connections(ctx context.Context, now time.Time) ([]chat.Peer, error) {
	const prefix = "connection#"
	query := dynamodb.NewQueryPaginator(s.Client, &dynamodb.QueryInput{
		TableName: &s.StateTable, KeyConditionExpression: aws.String("pk = :room AND begins_with(sk, :prefix)"),
		FilterExpression: aws.String("expires_at > :now"), ProjectionExpression: aws.String("sk, guest_id"),
		ExpressionAttributeValues: map[string]types.AttributeValue{":room": str(room), ":prefix": str(prefix), ":now": num(now.Unix())},
		ConsistentRead:            aws.Bool(true), Limit: aws.Int32(100),
	})
	var peers []chat.Peer
	for query.HasMorePages() {
		page, err := query.NextPage(ctx)
		if err != nil {
			return nil, fmt.Errorf("list chat connections: %w", err)
		}
		for _, item := range page.Items {
			id, ok := item["sk"].(*types.AttributeValueMemberS)
			guest, valid := item["guest_id"].(*types.AttributeValueMemberS)
			if ok && valid && guest.Value != "" {
				peers = append(peers, chat.Peer{ID: strings.TrimPrefix(id.Value, prefix), GuestID: guest.Value})
			}
		}
	}
	return peers, nil
}

func partition(board bool) string {
	if board {
		return "board#ku-plaza"
	}
	return room
}

func (s Store) messageQuery(board bool, limit int) *dynamodb.QueryInput {
	return &dynamodb.QueryInput{
		TableName: &s.MessageTable, KeyConditionExpression: aws.String("pk = :room"),
		ExpressionAttributeValues: map[string]types.AttributeValue{":room": str(partition(board))},
		ConsistentRead:            aws.Bool(true), ScanIndexForward: aws.Bool(false), Limit: aws.Int32(int32(limit)),
	}
}

func (s Store) UnreadKeys(ctx context.Context, after, guestID string, limit int) ([]string, error) {
	query := s.messageQuery(false, limit)
	if after != "" {
		query.KeyConditionExpression = aws.String("pk = :room AND sk > :after")
		query.ExpressionAttributeValues[":after"] = str(after)
	}
	query.ExpressionAttributeValues[":guest"] = str(guestID)
	query.ExpressionAttributeNames = map[string]string{"#sender": "sender", "#id": "id"}
	query.ProjectionExpression = aws.String("sk")
	query.FilterExpression = aws.String("#sender.#id <> :guest")

	keys := make([]string, 0, limit)
	pages := dynamodb.NewQueryPaginator(s.Client, query)
	for pages.HasMorePages() && len(keys) < limit {
		page, err := pages.NextPage(ctx)
		if err != nil {
			return nil, fmt.Errorf("read unread chat keys: %w", err)
		}
		for _, item := range page.Items {
			key, ok := item["sk"].(*types.AttributeValueMemberS)
			if !ok {
				return nil, fmt.Errorf("unread chat message is missing its key")
			}
			keys = append(keys, key.Value)
			if len(keys) == limit {
				break
			}
		}
	}
	return keys, nil
}

func (s Store) History(ctx context.Context, board bool, before string, limit int) (chat.HistoryPage, error) {
	query := s.messageQuery(board, limit+1)
	if before != "" {
		query.ExclusiveStartKey = key(partition(board), before)
	}
	response, err := s.Client.Query(ctx, query)
	if err != nil {
		return chat.HistoryPage{}, fmt.Errorf("read chat history: %w", err)
	}

	items := response.Items
	nextKey := response.LastEvaluatedKey
	if len(items) > limit {
		// The extra row confirms that the oldest item we return has a predecessor.
		items = items[:limit]
		nextKey = items[limit-1]
	}
	page := chat.HistoryPage{Messages: make([]chat.Message, 0, len(items))}
	if oldest, ok := nextKey["sk"].(*types.AttributeValueMemberS); ok {
		page.NextBefore = &oldest.Value
	}
	if err := attributevalue.UnmarshalListOfMaps(items, &page.Messages); err != nil {
		return chat.HistoryPage{}, fmt.Errorf("decode chat history: %w", err)
	}
	return page, nil
}

func (s Store) findMessage(ctx context.Context, id string) (chat.Message, error) {
	response, err := s.Client.GetItem(ctx, &dynamodb.GetItemInput{
		TableName: &s.MessageTable, Key: key("request#"+id, "message"), ConsistentRead: aws.Bool(true),
	})
	if err != nil {
		return chat.Message{}, fmt.Errorf("read chat send receipt: %w", err)
	}
	var message chat.Message
	if err := attributevalue.UnmarshalMap(response.Item, &message); err != nil {
		return chat.Message{}, fmt.Errorf("decode chat send receipt: %w", err)
	}
	return message, nil
}

func (s Store) initSendRate(ctx context.Context, guestID string, now time.Time) error {
	initial, err := attributevalue.Marshal(chat.NewSendRate(now))
	if err != nil {
		return fmt.Errorf("encode initial chat send rate: %w", err)
	}
	_, err = s.Client.UpdateItem(ctx, &dynamodb.UpdateItemInput{
		TableName: &s.StateTable, Key: key("guest#"+guestID, "rate"),
		UpdateExpression: aws.String("SET send_rate = if_not_exists(send_rate, :initial), expires_at = :expiry"),
		ExpressionAttributeValues: map[string]types.AttributeValue{
			":initial": initial, ":expiry": num(now.Add(sendRateTTL).Unix()),
		},
	})
	if err != nil {
		return fmt.Errorf("initialize guest chat send rate: %w", err)
	}
	return nil
}

func (s Store) sendRateUpdate(ctx context.Context, guestID string, now time.Time) (types.Update, error, error) {
	rateKey := key("guest#"+guestID, "rate")
	response, err := s.Client.GetItem(ctx, &dynamodb.GetItemInput{
		TableName: &s.StateTable, Key: rateKey, ConsistentRead: aws.Bool(true),
		ProjectionExpression: aws.String("send_rate"),
	})
	if err != nil {
		return types.Update{}, nil, fmt.Errorf("read guest chat send rate: %w", err)
	}
	rate := chat.NewSendRate(now)
	previous := response.Item["send_rate"]
	if previous != nil {
		if err := attributevalue.Unmarshal(previous, &rate); err != nil {
			return types.Update{}, nil, fmt.Errorf("decode guest chat send rate: %w", err)
		}
	}
	next, decision := rate.Attempt(now)
	value, err := attributevalue.Marshal(next)
	if err != nil {
		return types.Update{}, nil, fmt.Errorf("encode guest chat send rate: %w", err)
	}
	values := map[string]types.AttributeValue{
		":rate": value, ":expiry": num(now.Add(sendRateTTL).Unix()),
	}
	condition := "attribute_not_exists(send_rate)"
	if previous != nil {
		condition = "send_rate = :previous"
		values[":previous"] = previous
	}
	return types.Update{
		TableName: &s.StateTable, Key: rateKey,
		UpdateExpression:    aws.String("SET send_rate = :rate, expires_at = :expiry"),
		ConditionExpression: &condition, ExpressionAttributeValues: values,
	}, decision, nil
}

func (s Store) SaveMessage(ctx context.Context, board bool, message chat.Message, now time.Time) (chat.Message, bool, error) {
	item, err := attributevalue.MarshalMap(message)
	if err != nil {
		return chat.Message{}, false, fmt.Errorf("encode chat message: %w", err)
	}
	receipt, err := attributevalue.MarshalMap(message)
	if err != nil {
		return chat.Message{}, false, fmt.Errorf("encode chat send receipt: %w", err)
	}
	item["pk"], item["sk"] = str(partition(board)), str(message.CreatedAt+"#"+message.ID)
	receiptID := message.ID
	if board {
		receiptID = partition(board) + "#" + receiptID
	}
	receipt["pk"], receipt["sk"] = str("request#"+receiptID), str("message")
	receipt["expires_at"] = num(now.Add(24 * time.Hour).Unix())
	// A committed message and its receipt consume one slot together, including under concurrent sends.
	for range 16 {
		update, decision, err := s.sendRateUpdate(ctx, message.Sender.ID, now)
		if err != nil {
			return chat.Message{}, false, err
		}
		if decision != nil {
			current, readErr := s.findMessage(ctx, receiptID)
			if readErr != nil || current.ID != "" {
				return current, false, readErr
			}

			// Rejected attempts advance the streak without writing a message or consuming allowance.
			_, err := s.Client.UpdateItem(ctx, &dynamodb.UpdateItemInput{
				TableName: update.TableName, Key: update.Key, UpdateExpression: update.UpdateExpression,
				ConditionExpression: update.ConditionExpression, ExpressionAttributeValues: update.ExpressionAttributeValues,
			})
			var conditional *types.ConditionalCheckFailedException
			var conflict *types.TransactionConflictException
			if errors.As(err, &conditional) || errors.As(err, &conflict) {
				continue
			}
			if err != nil {
				return chat.Message{}, false, fmt.Errorf("record blocked chat send: %w", err)
			}
			return chat.Message{}, false, decision
		}

		_, err = s.Client.TransactWriteItems(ctx, &dynamodb.TransactWriteItemsInput{
			TransactItems: []types.TransactWriteItem{
				{Put: &types.Put{TableName: &s.MessageTable, Item: receipt, ConditionExpression: aws.String("attribute_not_exists(pk)")}},
				{Put: &types.Put{TableName: &s.MessageTable, Item: item}},
				{Update: &update},
			},
		})
		if err == nil {
			return message, true, nil
		}
		var canceled *types.TransactionCanceledException
		if !errors.As(err, &canceled) || len(canceled.CancellationReasons) != 3 {
			return chat.Message{}, false, fmt.Errorf("save chat message: %w", err)
		}
		reasons := canceled.CancellationReasons
		if aws.ToString(reasons[0].Code) == "ConditionalCheckFailed" {
			current, readErr := s.findMessage(ctx, receiptID)
			return current, false, readErr
		}
		if aws.ToString(reasons[2].Code) != "ConditionalCheckFailed" && !slices.ContainsFunc(reasons, func(reason types.CancellationReason) bool {
			return aws.ToString(reason.Code) == "TransactionConflict"
		}) {
			return chat.Message{}, false, fmt.Errorf("save chat message: %w", err)
		}
		timer := time.NewTimer(time.Duration(5+rand.IntN(20)) * time.Millisecond)
		select {
		case <-ctx.Done():
			timer.Stop()
			return chat.Message{}, false, fmt.Errorf("retry chat send: %w", ctx.Err())
		case <-timer.C:
		}
	}
	return chat.Message{}, false, fmt.Errorf("save chat message %s: concurrent sends did not settle", message.ID)
}
