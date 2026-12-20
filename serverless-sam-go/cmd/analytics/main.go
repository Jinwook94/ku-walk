package main

import (
	"context"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"io"
	"log/slog"
	"net"
	"net/http"
	"os"
	"strconv"
	"strings"
	"time"

	"github.com/aws/aws-lambda-go/events"
	"github.com/aws/aws-lambda-go/lambda"
	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/config"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb"

	"ku-walk/chat/internal/analytics"
	"ku-walk/chat/internal/chat"
)

const route = "/api/analytics/events"

func main() {
	logger := slog.New(slog.NewJSONHandler(os.Stderr, nil))
	ctx := context.Background()
	table, stage, origins := os.Getenv("ANALYTICS_TABLE"), os.Getenv("STAGE"), os.Getenv("ALLOWED_ORIGINS")
	if table == "" || stage == "" || origins == "" {
		logger.Error("analytics environment is incomplete")
		os.Exit(1)
	}
	retention := analytics.DefaultRetentionDays
	if value := os.Getenv("ANALYTICS_RETENTION_DAYS"); value != "" {
		days, err := strconv.Atoi(value)
		if err != nil || days < 1 {
			logger.Error("invalid analytics retention")
			os.Exit(1)
		}
		retention = days
	}
	cfg, err := config.LoadDefaultConfig(ctx)
	if err != nil {
		logger.Error("load AWS config", "error", err)
		os.Exit(1)
	}
	client := dynamodb.NewFromConfig(cfg, func(o *dynamodb.Options) {
		if endpoint := os.Getenv("ANALYTICS_DYNAMODB_ENDPOINT"); endpoint != "" {
			o.BaseEndpoint = aws.String(endpoint)
		}
	})
	collector := analytics.Collector{
		Writer: analytics.Store{Client: client, Table: table}, Environment: stage,
		RetentionDays: retention, Logger: logger,
	}
	if addr := os.Getenv("ANALYTICS_LOCAL_ADDR"); addr != "" {
		serveLocal(addr, origins, collector, logger)
		return
	}
	lambda.Start(func(ctx context.Context, raw json.RawMessage) (any, error) {
		var envelope struct {
			Logs json.RawMessage `json:"awslogs"`
		}
		if err := json.Unmarshal(raw, &envelope); err != nil {
			return nil, err
		}
		if envelope.Logs != nil {
			var logEvent events.CloudwatchLogsEvent
			if err := json.Unmarshal(raw, &logEvent); err != nil {
				return nil, err
			}
			return nil, collector.StoreLogs(ctx, logEvent)
		}
		var request events.APIGatewayV2HTTPRequest
		if err := json.Unmarshal(raw, &request); err != nil {
			return nil, err
		}
		origin := request.Headers["origin"]
		if !chat.OriginAllowed(origin, origins) {
			return events.APIGatewayV2HTTPResponse{StatusCode: http.StatusForbidden}, nil
		}
		if request.RawPath != route || request.RequestContext.HTTP.Method != "POST" {
			return events.APIGatewayV2HTTPResponse{StatusCode: http.StatusNotFound}, nil
		}
		body := []byte(request.Body)
		if request.IsBase64Encoded {
			var err error
			body, err = base64.StdEncoding.DecodeString(request.Body)
			if err != nil {
				return events.APIGatewayV2HTTPResponse{StatusCode: http.StatusBadRequest}, nil
			}
		}
		accepted, status := collector.StoreBrowser(ctx, origin, request.Headers["cloudfront-viewer-country"], body)
		return events.APIGatewayV2HTTPResponse{
			StatusCode: status, Headers: map[string]string{"content-type": "application/json"},
			Body: fmt.Sprintf(`{"accepted":%d}`, accepted),
		}, nil
	})
}

func serveLocal(addr, origins string, collector analytics.Collector, logger *slog.Logger) {
	host, _, err := net.SplitHostPort(addr)
	if err != nil || !strings.Contains("|127.0.0.1|localhost|::1|", "|"+host+"|") || host == "" {
		logger.Error("local analytics must listen on loopback")
		os.Exit(1)
	}
	mux := http.NewServeMux()
	mux.HandleFunc("POST "+route, func(w http.ResponseWriter, r *http.Request) {
		origin := r.Header.Get("Origin")
		if !chat.OriginAllowed(origin, origins) {
			w.WriteHeader(http.StatusForbidden)
			return
		}
		w.Header().Set("Access-Control-Allow-Origin", origin)
		w.Header().Set("Vary", "Origin")
		body, err := io.ReadAll(http.MaxBytesReader(w, r.Body, analytics.MaxBody))
		if err != nil {
			w.WriteHeader(http.StatusRequestEntityTooLarge)
			return
		}
		accepted, status := collector.StoreBrowser(r.Context(), origin, "", body)
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(status)
		fmt.Fprintf(w, `{"accepted":%d}`, accepted)
	})
	server := &http.Server{Addr: addr, Handler: mux, ReadHeaderTimeout: 5 * time.Second, ReadTimeout: 10 * time.Second, WriteTimeout: 10 * time.Second}
	logger.Info("local analytics listening", "address", addr)
	if err := server.ListenAndServe(); err != nil {
		logger.Error("serve local analytics", "error", err)
		os.Exit(1)
	}
}
