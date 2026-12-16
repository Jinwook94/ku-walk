package dynamostore

import (
	"context"
	"crypto/sha256"
	"errors"
	"fmt"
	"math/rand/v2"
	"strconv"
	"strings"
	"time"

	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb/types"
)

// Spread a popular poster across partition keys. Each shard packs the small
// catalog into one item, so a burst across several posters needs one ADD.
const heartShards = 16

func heartKey(shard int) map[string]types.AttributeValue {
	return key("daejabo#hearts#"+strconv.Itoa(shard), "counts")
}

func heartBackoff(ctx context.Context, attempt int) error {
	timer := time.NewTimer(time.Duration(5+rand.IntN(10<<min(attempt, 5))) * time.Millisecond)
	defer timer.Stop()
	select {
	case <-timer.C:
		return nil
	case <-ctx.Done():
		return ctx.Err()
	}
}

func (s Store) AddHearts(ctx context.Context, id string, adds map[string]int64, now time.Time) error {
	hash := sha256.Sum256([]byte(id))
	terms := make([]string, 0, len(adds))
	values := make(map[string]types.AttributeValue, len(adds))
	for post, delta := range adds {
		// IDs are validated numeric strings. Prefix them for DynamoDB attribute names.
		terms = append(terms, "p"+post+" :p"+post)
		values[":p"+post] = num(delta)
	}
	receipt := key("daejabo#receipt#"+id, "batch")
	receipt["expires_at"] = num(now.Add(48 * time.Hour).Unix())
	input := &dynamodb.TransactWriteItemsInput{TransactItems: []types.TransactWriteItem{
		{Put: &types.Put{TableName: &s.MessageTable, Item: receipt, ConditionExpression: aws.String("attribute_not_exists(pk)")}},
		{Update: &types.Update{TableName: &s.MessageTable, Key: heartKey(int(hash[0]) % heartShards),
			UpdateExpression: aws.String("ADD " + strings.Join(terms, ", ")), ExpressionAttributeValues: values}},
	}}
	for attempt := 0; ; attempt++ {
		_, err := s.Client.TransactWriteItems(ctx, input)
		if err == nil {
			return nil
		}
		var canceled *types.TransactionCanceledException
		if !errors.As(err, &canceled) || len(canceled.CancellationReasons) != 2 {
			return fmt.Errorf("commit heart batch %s: %w", id, err)
		}
		first, second := aws.ToString(canceled.CancellationReasons[0].Code), aws.ToString(canceled.CancellationReasons[1].Code)
		if first == "ConditionalCheckFailed" {
			// A previous attempt committed both the receipt and all deltas.
			return nil
		}
		if attempt >= 9 || (first != "TransactionConflict" && second != "TransactionConflict") {
			return fmt.Errorf("write heart batch %s: %w", id, err)
		}
		if err := heartBackoff(ctx, attempt); err != nil {
			return fmt.Errorf("retry heart batch %s: %w", id, err)
		}
	}
}

func (s Store) HeartCounts(ctx context.Context) (map[string]int64, error) {
	keys := make([]map[string]types.AttributeValue, heartShards)
	for i := range keys {
		keys[i] = heartKey(i)
	}
	request := map[string]types.KeysAndAttributes{s.MessageTable: {Keys: keys, ConsistentRead: aws.Bool(true)}}
	counts := map[string]int64{}
	for attempt := 0; ; attempt++ {
		res, err := s.Client.BatchGetItem(ctx, &dynamodb.BatchGetItemInput{RequestItems: request})
		if err != nil {
			return nil, fmt.Errorf("load heart counts: %w", err)
		}
		for _, item := range res.Responses[s.MessageTable] {
			for k, v := range item {
				if k == "pk" || k == "sk" {
					continue
				}
				n, ok := v.(*types.AttributeValueMemberN)
				if !ok || !strings.HasPrefix(k, "p") {
					return nil, fmt.Errorf("invalid heart attribute %q", k)
				}
				delta, err := strconv.ParseInt(n.Value, 10, 64)
				if err != nil {
					return nil, fmt.Errorf("decode heart count %s: %w", k, err)
				}
				counts[k[1:]] += delta
			}
		}
		request = res.UnprocessedKeys
		if len(request) == 0 {
			return counts, nil
		}
		if attempt >= 6 {
			return nil, fmt.Errorf("incomplete heart counts after %d attempts", attempt+1)
		}
		if err := heartBackoff(ctx, attempt); err != nil {
			return nil, fmt.Errorf("retry heart counts: %w", err)
		}
	}
}
