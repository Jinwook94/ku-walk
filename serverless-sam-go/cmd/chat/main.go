package main

import (
	"context"
	"errors"
	"log/slog"
	"os"
	"strings"
	"time"

	"github.com/aws/aws-lambda-go/events"
	"github.com/aws/aws-lambda-go/lambda"
	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/config"
	"github.com/aws/aws-sdk-go-v2/service/apigatewaymanagementapi"
	gatewaytypes "github.com/aws/aws-sdk-go-v2/service/apigatewaymanagementapi/types"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb"

	"ku-walk/chat/internal/analytics"
	"ku-walk/chat/internal/chat"
	"ku-walk/chat/internal/dynamostore"
)

type gateway struct {
	client *apigatewaymanagementapi.Client
}

func (g gateway) Send(ctx context.Context, connectionID string, data []byte) error {
	_, err := g.client.PostToConnection(ctx, &apigatewaymanagementapi.PostToConnectionInput{
		ConnectionId: aws.String(connectionID), Data: data,
	})
	var gone *gatewaytypes.GoneException
	if errors.As(err, &gone) {
		return chat.ErrGone
	}
	return err
}

func (g gateway) Close(ctx context.Context, connectionID string) error {
	_, err := g.client.DeleteConnection(ctx, &apigatewaymanagementapi.DeleteConnectionInput{
		ConnectionId: aws.String(connectionID),
	})
	var gone *gatewaytypes.GoneException
	if errors.As(err, &gone) {
		return nil
	}
	return err
}

func main() {
	logger := slog.New(slog.NewJSONHandler(os.Stdout, nil))
	origins, secret := os.Getenv("CHAT_ORIGINS"), os.Getenv("CHAT_GUEST_SECRET")
	state, messages := os.Getenv("CHAT_STATE_TABLE"), os.Getenv("CHAT_MESSAGE_TABLE")
	endpoint := os.Getenv("CHAT_MANAGEMENT_ENDPOINT")
	if origins == "" || len(secret) < 32 || state == "" || messages == "" || endpoint == "" {
		logger.Error("chat environment is incomplete")
		os.Exit(1)
	}
	cfg, err := config.LoadDefaultConfig(context.Background())
	if err != nil {
		logger.Error("load AWS config", "error", err)
		os.Exit(1)
	}
	store := dynamostore.Store{Client: dynamodb.NewFromConfig(cfg), StateTable: state, MessageTable: messages}
	sender := gateway{apigatewaymanagementapi.NewFromConfig(cfg, func(o *apigatewaymanagementapi.Options) { o.BaseEndpoint = &endpoint })}
	service := chat.New(store, sender, secret, logger)
	lambda.Start(func(ctx context.Context, event events.APIGatewayWebsocketProxyRequest) (events.APIGatewayProxyResponse, error) {
		started := time.Now()
		request := event.RequestContext
		result := chat.Result{Status: 200, Action: request.RouteKey}
		var err error
		switch request.RouteKey {
		case "$connect":
			// Both proxy headers and multi-value headers can be present.
			origin := ""
			for name, value := range event.Headers {
				if strings.EqualFold(name, "Origin") {
					origin = value
					break
				}
			}
			if origin == "" {
				for name, values := range event.MultiValueHeaders {
					if strings.EqualFold(name, "Origin") && len(values) == 1 {
						origin = values[0]
						break
					}
				}
			}
			if !chat.OriginAllowed(origin, origins) {
				result.Status = 403
			}
		case "$disconnect":
			result.Analytics, err = service.Disconnect(ctx, request.ConnectionID)
			if err != nil {
				result.Status = 500
			}
		default:
			if event.IsBase64Encoded {
				result.Status = 400
			} else {
				result, err = service.Handle(ctx, request.ConnectionID, []byte(event.Body))
			}
		}
		logger.Info("chat request", "requestId", request.RequestID, "connectionId", request.ConnectionID,
			"routeKey", request.RouteKey, "action", result.Action, "status", result.Status,
			"code", result.Code, "durationMs", time.Since(started).Milliseconds(), "error", err)
		if result.Analytics.UserAgent == "" {
			for name, value := range event.Headers {
				if strings.EqualFold(name, "User-Agent") {
					result.Analytics.UserAgent = value
					break
				}
			}
		}
		if os.Getenv("CHAT_ANALYTICS_ENABLED") == "true" {
			logger.Info("analytics event", "analytics", analytics.APICall(request.RouteKey, request.RequestID,
				result.Code, result.Status, started, analytics.CleanContext(result.Analytics)))
		}
		return events.APIGatewayProxyResponse{StatusCode: result.Status}, nil
	})
}
