package analytics

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"log/slog"
	"sync"
	"time"

	"github.com/aws/aws-lambda-go/events"
)

const MaxBody = 48 * 1024
const maxClientBatch = 12

type EventWriter interface {
	Put(context.Context, Record) error
}

type Collector struct {
	Writer        EventWriter
	Environment   string
	RetentionDays int
	Logger        *slog.Logger
}

func (c Collector) StoreBrowser(ctx context.Context, site, country string, body []byte) (accepted int, status int) {
	if len(body) > MaxBody {
		return 0, 413
	}
	var batch []Event
	if json.Unmarshal(body, &batch) != nil || len(batch) == 0 || len(batch) > maxClientBatch {
		return 0, 400
	}
	now := time.Now()
	records := make([]Record, 0, len(batch))
	for _, event := range batch {
		checked, err := event.validate(ClientOrigin, site, now, c.RetentionDays)
		if err != nil {
			return 0, 400
		}
		row := record(checked, ClientOrigin, c.Environment, now, c.RetentionDays)
		if len(country) == 2 && country[0] >= 'A' && country[0] <= 'Z' && country[1] >= 'A' && country[1] <= 'Z' {
			row.ViewerCountry = country
		}
		records = append(records, row)
	}
	if err := c.persist(ctx, records); err != nil {
		c.Logger.Error("store browser analytics batch", "count", len(records), "error", err)
		return 0, 503
	}
	return len(records), 202
}

func (c Collector) StoreLogs(ctx context.Context, input events.CloudwatchLogsEvent) error {
	payload, err := input.AWSLogs.Parse()
	if err != nil {
		return fmt.Errorf("decode analytics log subscription: %w", err)
	}
	if payload.MessageType != "DATA_MESSAGE" {
		return nil
	}
	now := time.Now()
	records := make([]Record, 0, len(payload.LogEvents))
	for _, log := range payload.LogEvents {
		var envelope struct {
			Event Event `json:"analytics"`
		}
		if json.Unmarshal([]byte(log.Message), &envelope) != nil {
			continue
		}
		checked, err := envelope.Event.validate(ServerOrigin, "", now, c.RetentionDays)
		if err != nil {
			c.Logger.Warn("invalid server analytics event", "error", err)
			continue
		}
		records = append(records, record(checked, ServerOrigin, c.Environment, now, c.RetentionDays))
	}
	return c.persist(ctx, records)
}

func (c Collector) persist(ctx context.Context, records []Record) error {
	var group sync.WaitGroup
	results := make([]error, len(records))
	for worker := range min(8, len(records)) {
		group.Add(1)
		go func() {
			defer group.Done()
			for i := worker; i < len(records); i += 8 {
				if ctx.Err() != nil {
					results[i] = ctx.Err()
					return
				}
				results[i] = c.Writer.Put(ctx, records[i])
			}
		}()
	}
	group.Wait()
	return errors.Join(results...)
}
