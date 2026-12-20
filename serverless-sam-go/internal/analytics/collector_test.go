package analytics

import (
	"bytes"
	"compress/gzip"
	"context"
	"encoding/base64"
	"encoding/json"
	"io"
	"log/slog"
	"slices"
	"testing"
	"time"

	"github.com/aws/aws-lambda-go/events"
)

type captureWriter struct{ records []Record }

func (w *captureWriter) Put(_ context.Context, row Record) error {
	w.records = append(w.records, row)
	return nil
}

func testCollector() (Collector, *captureWriter) {
	writer := &captureWriter{}
	return Collector{Writer: writer, Environment: "test", RetentionDays: 90, Logger: slog.New(slog.NewTextHandler(io.Discard, nil))}, writer
}

func TestBrowserEventKeepsOnlyAllowedProperties(t *testing.T) {
	collector, writer := testCollector()
	now := time.Now()
	client := ClientContext{
		DeviceID:        "86289638-6365-4a5c-91c2-2fd1d1bede01",
		SessionID:       "358bef56-8f50-4256-9d98-6de5b4e55e6c",
		InitialReferrer: "https://example.org/path?private=1#fragment", UserAgent: "example UA",
		Browser: "Chrome", OS: "macOS", ScreenHeight: 900, ScreenWidth: 1440,
	}
	event := Event{
		Name: "page_viewed", SchemaVersion: schema.Version, Context: client,
		OccurredAt: now.UnixMilli(), SentAt: now.Format(time.RFC3339Nano),
		InsertID:   "4988f421-0544-4450-a06e-2c179a782380",
		Properties: map[string]any{"page_name": "game", "name_kor": "고려대 산책", "route_name": "/", "url": "https://seoul.example/?secret=hidden", "token": "must not persist"},
	}
	body, err := json.Marshal([]Event{event})
	if err != nil {
		t.Fatal(err)
	}
	if count, status := collector.StoreBrowser(context.Background(), "https://seoul.example", "TW", body); count != 1 || status != 202 {
		t.Fatalf("count=%d status=%d", count, status)
	}
	stored := writer.records[0]
	if stored.DistinctID != client.DeviceID || stored.InitialReferrer != "https://example.org" ||
		stored.UserAgent != client.UserAgent || stored.ScreenHeight != 900 || stored.ProcessedAt == "" {
		t.Fatalf("incorrect common properties: %+v", stored)
	}
	if stored.Properties["url"] != "https://seoul.example/" || stored.Properties["token"] != nil {
		t.Fatalf("unsafe page properties: %v", stored.Properties)
	}
}

func TestServerEventsUseAPIRequestIdentity(t *testing.T) {
	collector, writer := testCollector()
	event := APICall("send", "request-1=", "rateLimit", 200, time.Now().Add(-time.Second), ClientContext{})
	log, err := json.Marshal(map[string]Event{"analytics": event})
	if err != nil {
		t.Fatal(err)
	}
	var compressed bytes.Buffer
	zip := gzip.NewWriter(&compressed)
	data := map[string]any{"messageType": "DATA_MESSAGE", "logEvents": []map[string]any{{"message": string(log)}}}
	if err := json.NewEncoder(zip).Encode(data); err != nil {
		t.Fatal(err)
	}
	if err := zip.Close(); err != nil {
		t.Fatal(err)
	}
	input := events.CloudwatchLogsEvent{AWSLogs: events.CloudwatchLogsRawData{Data: base64.StdEncoding.EncodeToString(compressed.Bytes())}}
	if err := collector.StoreLogs(context.Background(), input); err != nil {
		t.Fatal(err)
	}
	if len(writer.records) != 1 {
		t.Fatalf("expected one API event, got %d", len(writer.records))
	}
	stored := writer.records[0]
	if stored.InsertID != "api:request-1=" || stored.Origin != ServerOrigin || stored.ActorType != "system" ||
		stored.DistinctID != "" || stored.Properties["error_code"] != "rateLimit" {
		t.Fatalf("unexpected API event: %+v", stored)
	}
}

func TestDaejaboEvents(t *testing.T) {
	now := time.Now().UTC()
	const site = "https://seoul.example"
	event := Event{
		SchemaVersion: schema.Version, OccurredAt: now.UnixMilli(), SentAt: now.Format(time.RFC3339Nano),
		InsertID: "4988f421-0544-4450-a06e-2c179a782380",
		Context:  ClientContext{DeviceID: "86289638-6365-4a5c-91c2-2fd1d1bede01", SessionID: "358bef56-8f50-4256-9d98-6de5b4e55e6c"},
		Properties: map[string]any{
			"page_name": "daejabo_detail", "name_kor": "대자보 상세", "route_name": "/", "url": site + "/?daejabo=2082325",
			"target_resource_type": "daejabo", "target_resource_id": "2082325", "location_id": "ku-sci-east-board",
			"entry_point": "shared_link", "click_count": 99999, "title": "private",
		},
	}
	store := func(name string) map[string]any {
		t.Helper()
		collector, writer := testCollector()
		event.Name = name
		body, err := json.Marshal([]Event{event})
		if err != nil {
			t.Fatal(err)
		}
		if _, status := collector.StoreBrowser(context.Background(), site, "", body); status != 202 {
			t.Fatalf("status %d", status)
		}
		p := writer.records[0].Properties
		if p["target_resource_id"] != "2082325" || p["location_id"] != "ku-sci-east-board" || p["url"] != site+"/" || p["title"] != nil {
			t.Fatalf("unexpected properties: %v", p)
		}
		return p
	}
	if p := store("page_viewed"); p["entry_point"] != "shared_link" || p["click_count"] != nil {
		t.Fatal(p)
	}
	event.Properties["button_name"] = "heart_daejabo"
	event.Properties["click_offsets_ms"] = []int{0, 0, 75, 1500}
	p := store("button_clicked")
	if p["click_count"] != 4 || !slices.Equal(p["click_offsets_ms"].([]int), []int{0, 0, 75, 1500}) {
		t.Fatal(p)
	}
	for _, invalid := range []any{[]int{}, []int{1}, []int{0, -1}, []int{0, 4, 3}, []float64{0, 1.5}, []int{0, 1501}, make([]int, 101)} {
		event.Properties["click_offsets_ms"] = invalid
		if p := store("button_clicked"); p["click_count"] != nil || p["click_offsets_ms"] != nil {
			t.Fatal(p)
		}
	}
	event.Properties["button_name"] = "share_daejabo"
	event.Properties["click_offsets_ms"] = []int{0, 10}
	if p := store("button_clicked"); p["click_count"] != nil || p["click_offsets_ms"] != nil {
		t.Fatal(p)
	}
}

func TestPlaySummary(t *testing.T) {
	now := time.Now()
	row := Event{
		Name: "play_summary", SchemaVersion: schema.Version, OccurredAt: now.UnixMilli(), SentAt: now.Format(time.RFC3339Nano),
		InsertID:   "4988f421-0544-4450-a06e-2c179a782380",
		Context:    ClientContext{Language: "zh-TW", TimeZone: "Asia/Taipei", DeviceID: "86289638-6365-4a5c-91c2-2fd1d1bede01", SessionID: "358bef56-8f50-4256-9d98-6de5b4e55e6c"},
		Properties: map[string]any{"region": "korea-university", "mode": "fly", "walk_cm": 10, "drive_cm": 0, "fly_cm": 123, "active_ms": 500, "play_ms": 550, "joystick_ms": 340, "camera_yaw_deg": 2, "camera_pitch_deg": 7, "last_x_m": -100, "last_y_m": 45, "last_z_m": 28, "visited_cells": []string{"-1:0"}, "viewer_country": "TW"},
	}
	collector, writer := testCollector()
	store := func(country string) int {
		body, err := json.Marshal([]Event{row})
		if err != nil {
			t.Fatal(err)
		}
		_, status := collector.StoreBrowser(context.Background(), "https://example.org", country, body)
		return status
	}
	if store("KR") != 202 || store("bad") != 202 {
		t.Fatal("rejected valid summary")
	}
	r := writer.records[0]
	if r.ViewerCountry != "KR" || r.Language != "zh-TW" || r.TimeZone != "Asia/Taipei" || r.Properties["viewer_country"] != nil || writer.records[1].ViewerCountry != "" || r.Properties["visited_cells"] == nil {
		t.Fatal(r)
	}
	row.Properties["walk_cm"] = -1
	if store("") != 400 {
		t.Fatal("negative distance")
	}
}
