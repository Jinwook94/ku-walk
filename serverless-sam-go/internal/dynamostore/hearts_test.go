package dynamostore

import (
	"context"
	"fmt"
	"maps"
	"net/url"
	"os"
	"sync"
	"testing"
	"time"

	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/credentials"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb/types"
)

// DYNAMODB_LOCAL_URL=http://127.0.0.1:18019 go test -race -run TestConcurrentHearts ./internal/dynamostore
func TestConcurrentHearts(t *testing.T) {
	endpoint := os.Getenv("DYNAMODB_LOCAL_URL")
	if endpoint == "" {
		t.Skip("set DYNAMODB_LOCAL_URL to run with DynamoDB Local")
	}
	u, err := url.Parse(endpoint)
	if err != nil || u.Scheme != "http" || u.Hostname() != "127.0.0.1" && u.Hostname() != "localhost" {
		t.Fatal("use a loopback DynamoDB Local instance")
	}
	client := dynamodb.NewFromConfig(aws.Config{Region: "ap-northeast-2", Credentials: credentials.NewStaticCredentialsProvider("local", "local", "")}, func(o *dynamodb.Options) { o.BaseEndpoint = &endpoint })
	store := Store{Client: client, MessageTable: fmt.Sprintf("heart-test-%d", time.Now().UnixNano())}
	ctx, cancel := context.WithTimeout(context.Background(), 45*time.Second)
	defer cancel()
	_, err = client.CreateTable(ctx, &dynamodb.CreateTableInput{
		TableName: &store.MessageTable, BillingMode: types.BillingModePayPerRequest,
		KeySchema:            []types.KeySchemaElement{{AttributeName: aws.String("pk"), KeyType: types.KeyTypeHash}, {AttributeName: aws.String("sk"), KeyType: types.KeyTypeRange}},
		AttributeDefinitions: []types.AttributeDefinition{{AttributeName: aws.String("pk"), AttributeType: types.ScalarAttributeTypeS}, {AttributeName: aws.String("sk"), AttributeType: types.ScalarAttributeTypeS}},
	})
	if err != nil {
		t.Fatal(err)
	}
	defer client.DeleteTable(context.Background(), &dynamodb.DeleteTableInput{TableName: &store.MessageTable})
	const batches = 120
	var wg sync.WaitGroup
	for i := range batches {
		for range 2 {
			wg.Add(1)
			go func() {
				defer wg.Done()
				err := store.AddHearts(ctx, fmt.Sprintf("12345678-1234-1234-1234-%012d", i), map[string]int64{"2081335": 19, "162145": 2}, time.Now())
				if err != nil {
					t.Error(err)
				}
			}()
		}
	}
	wg.Wait()
	got, err := store.HeartCounts(ctx)
	if err != nil || !maps.Equal(got, map[string]int64{"2081335": 19 * batches, "162145": 2 * batches}) {
		t.Fatalf("heart counts after concurrent duplicate sends: %v %v", got, err)
	}
	t.Logf("applied %d distinct batches once: %v", batches, got)
}
