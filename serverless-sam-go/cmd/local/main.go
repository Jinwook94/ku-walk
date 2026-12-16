package main

import (
	"context"
	"crypto/rand"
	"encoding/hex"
	"errors"
	"fmt"
	"log/slog"
	"net/http"
	"os"
	"sync"
	"time"

	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/credentials"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb/types"
	"github.com/coder/websocket"

	"ku-walk/chat/internal/chat"
	"ku-walk/chat/internal/dynamostore"
)

type gateway struct {
	connections sync.Map
}

func (g *gateway) Send(ctx context.Context, id string, data []byte) error {
	conn, ok := g.connections.Load(id)
	if !ok {
		return chat.ErrGone
	}
	ctx, cancel := context.WithTimeout(ctx, 3*time.Second)
	defer cancel()
	// A canceled Write closes the socket. Keep the registration until its reader cleans up.
	return conn.(*websocket.Conn).Write(ctx, websocket.MessageText, data)
}

func (g *gateway) Close(_ context.Context, id string) error {
	conn, ok := g.connections.Load(id)
	if !ok {
		return nil
	}
	return conn.(*websocket.Conn).Close(websocket.StatusPolicyViolation, "chat flood")
}

func createTable(ctx context.Context, client *dynamodb.Client, name string) error {
	_, err := client.CreateTable(ctx, &dynamodb.CreateTableInput{
		TableName:   &name,
		BillingMode: types.BillingModePayPerRequest,
		KeySchema: []types.KeySchemaElement{
			{AttributeName: aws.String("pk"), KeyType: types.KeyTypeHash},
			{AttributeName: aws.String("sk"), KeyType: types.KeyTypeRange},
		},
		AttributeDefinitions: []types.AttributeDefinition{
			{AttributeName: aws.String("pk"), AttributeType: types.ScalarAttributeTypeS},
			{AttributeName: aws.String("sk"), AttributeType: types.ScalarAttributeTypeS},
		},
	})
	var exists *types.ResourceInUseException
	if err != nil && !errors.As(err, &exists) {
		return fmt.Errorf("create local chat table %s: %w", name, err)
	}
	return nil
}

func setting(name, fallback string) string {
	if value := os.Getenv(name); value != "" {
		return value
	}
	return fallback
}

func run(logger *slog.Logger) error {
	origins := setting("CHAT_ORIGINS", "http://127.0.0.1:5173,http://localhost:5173")
	endpoint := setting("DYNAMODB_LOCAL_URL", "http://127.0.0.1:18019")
	listen := setting("CHAT_LISTEN", "127.0.0.1:4391")
	cfg := aws.Config{Region: "ap-northeast-2", Credentials: credentials.NewStaticCredentialsProvider("local", "local", "")}
	client := dynamodb.NewFromConfig(cfg, func(o *dynamodb.Options) { o.BaseEndpoint = &endpoint })
	store := dynamostore.Store{Client: client, StateTable: "ku-walk-chat-local-state", MessageTable: "ku-walk-chat-local-messages"}
	ctx, cancel := context.WithTimeout(context.Background(), 12*time.Second)
	defer cancel()
	for _, name := range []string{store.StateTable, store.MessageTable} {
		if err := createTable(ctx, client, name); err != nil {
			return err
		}
	}
	sender := &gateway{}
	service := chat.New(store, sender, setting("CHAT_GUEST_SECRET", "ku-walk-local-dev-only-guest-signing-key"), logger)
	mux := http.NewServeMux()
	mux.HandleFunc("GET /chat", func(w http.ResponseWriter, r *http.Request) {
		if !chat.OriginAllowed(r.Header.Get("Origin"), origins) {
			http.Error(w, "forbidden origin", http.StatusForbidden)
			return
		}
		// The exact origin was validated above, including scheme and port.
		conn, err := websocket.Accept(w, r, &websocket.AcceptOptions{InsecureSkipVerify: true})
		if err != nil {
			return
		}
		defer conn.CloseNow()
		conn.SetReadLimit(chat.RequestLimit)
		id := hex.EncodeToString(randBytes())
		sender.connections.Store(id, conn)
		defer func() {
			sender.connections.Delete(id)
			ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
			defer cancel()
			if _, err := service.Disconnect(ctx, id); err != nil {
				logger.Warn("local chat disconnect", "connectionId", id, "error", err)
			}
		}()
		for {
			kind, data, err := conn.Read(r.Context())
			if err != nil {
				return
			}
			if kind != websocket.MessageText {
				conn.Close(websocket.StatusUnsupportedData, "expected text")
				return
			}
			ctx, cancel := context.WithTimeout(r.Context(), 25*time.Second)
			result, err := service.Handle(ctx, id, data)
			cancel()
			logger.Info("local chat request", "connectionId", id, "action", result.Action,
				"status", result.Status, "code", result.Code, "error", err)
		}
	})
	logger.Info("local chat listening", "address", listen, "dynamodb", endpoint)
	return (&http.Server{Addr: listen, Handler: mux, ReadHeaderTimeout: 5 * time.Second}).ListenAndServe()
}

func randBytes() []byte {
	var bytes [16]byte
	rand.Read(bytes[:])
	return bytes[:]
}

func main() {
	logger := slog.New(slog.NewJSONHandler(os.Stdout, nil))
	if err := run(logger); err != nil {
		logger.Error("local chat stopped", "error", err)
		os.Exit(1)
	}
}
