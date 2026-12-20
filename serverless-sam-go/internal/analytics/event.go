package analytics

import (
	_ "embed"
	"encoding/json"
	"fmt"
	"math"
	"net/url"
	"regexp"
	"strings"
	"time"
	"unicode"
	"unicode/utf8"
)

//go:embed events.json
var eventSchema []byte

type definition struct {
	Origin   string
	Required map[string]string
	Optional map[string]string
}

var schema = func() struct {
	Version int
	Events  map[string]definition
} {
	var parsed struct {
		Version int
		Events  map[string]definition
	}
	if err := json.Unmarshal(eventSchema, &parsed); err != nil {
		panic(err)
	}
	return parsed
}()

const (
	ClientOrigin         = "client-web"
	ServerOrigin         = "server-core"
	DefaultRetentionDays = 90
)

var (
	cellPattern    = regexp.MustCompile(`^-?[0-9]{1,5}:-?[0-9]{1,5}$`)
	uuid           = regexp.MustCompile(`^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$`)
	key            = regexp.MustCompile(`^[a-zA-Z0-9][a-zA-Z0-9_-]{0,95}$`)
	identifier     = regexp.MustCompile(`^[a-zA-Z0-9][a-zA-Z0-9_.:+/=-]{0,127}$`)
	websocketRoute = regexp.MustCompile(`^\$?[a-zA-Z][a-zA-Z0-9_]{0,63}$`)
)

type ClientContext struct {
	Language        string `json:"browser_language,omitempty" dynamodbav:"browser_language,omitempty"`
	TimeZone        string `json:"time_zone,omitempty" dynamodbav:"time_zone,omitempty"`
	DeviceID        string `json:"$device_id,omitempty" dynamodbav:"$device_id,omitempty"`
	SessionID       string `json:"session_id,omitempty" dynamodbav:"session_id,omitempty"`
	AppVersion      string `json:"client_app_version,omitempty" dynamodbav:"client_app_version,omitempty"`
	Browser         string `json:"browser,omitempty" dynamodbav:"browser,omitempty"`
	OS              string `json:"operating_system,omitempty" dynamodbav:"operating_system,omitempty"`
	InitialReferrer string `json:"initial_referrer,omitempty" dynamodbav:"initial_referrer,omitempty"`
	UserAgent       string `json:"raw_user_agent,omitempty" dynamodbav:"raw_user_agent,omitempty"`
	ScreenHeight    int    `json:"screen_height,omitempty" dynamodbav:"screen_height,omitempty"`
	ScreenWidth     int    `json:"screen_width,omitempty" dynamodbav:"screen_width,omitempty"`
}

// CleanContext keeps the analysis identity independent of the chat credential.
func CleanContext(raw ClientContext) ClientContext {
	if !uuid.MatchString(raw.DeviceID) || !uuid.MatchString(raw.SessionID) {
		raw.DeviceID, raw.SessionID = "", ""
	}
	if !identifier.MatchString(raw.AppVersion) {
		raw.AppVersion = ""
	}
	if !key.MatchString(raw.Language) || len(raw.Language) > 48 {
		raw.Language = ""
	}
	if !identifier.MatchString(raw.TimeZone) || len(raw.TimeZone) > 64 {
		raw.TimeZone = ""
	}
	raw.Browser = cleanLabel(raw.Browser, 40)
	raw.OS = cleanLabel(raw.OS, 40)
	raw.UserAgent = cleanLabel(raw.UserAgent, 1024)
	if referrer := webURL(raw.InitialReferrer); referrer != nil {
		raw.InitialReferrer = referrer.Scheme + "://" + referrer.Host
	} else {
		raw.InitialReferrer = ""
	}
	if raw.ScreenHeight < 0 || raw.ScreenHeight > 32768 {
		raw.ScreenHeight = 0
	}
	if raw.ScreenWidth < 0 || raw.ScreenWidth > 32768 {
		raw.ScreenWidth = 0
	}
	return raw
}

func ContextFromFrame(data json.RawMessage) ClientContext {
	var value ClientContext
	if json.Unmarshal(data, &value) != nil {
		return ClientContext{}
	}
	return CleanContext(value)
}

type Event struct {
	Name          string         `json:"event"`
	SchemaVersion int            `json:"schema_version"`
	Context       ClientContext  `json:"context"`
	OccurredAt    int64          `json:"time"`
	SentAt        string         `json:"event_sent_at"`
	InsertID      string         `json:"$insert_id"`
	Properties    map[string]any `json:"properties"`
}

func APICall(route, requestID, code string, status int, started time.Time, client ClientContext) Event {
	finished := time.Now().UTC()
	operation := "chat_" + strings.TrimPrefix(route, "$")
	if operation == "chat_default" {
		operation = "chat_unknown"
	}
	properties := map[string]any{
		"operation_id": operation, "protocol": "websocket", "route_key": route,
		"request_id": requestID, "status_code": status, "duration_ms": finished.Sub(started).Milliseconds(),
		"api_component": "chat",
	}
	if code != "" {
		properties["error_code"] = code
	}
	return Event{
		Name: "api_called", SchemaVersion: schema.Version, Context: client,
		OccurredAt: finished.UnixMilli(), SentAt: finished.Format(time.RFC3339Nano),
		InsertID: "api:" + requestID, Properties: properties,
	}
}

func (event Event) validate(origin, site string, now time.Time, retentionDays int) (Event, error) {
	def, ok := schema.Events[event.Name]
	if !ok || event.SchemaVersion != schema.Version || def.Origin != origin {
		return Event{}, fmt.Errorf("invalid event type or version")
	}
	if (origin == ClientOrigin && !uuid.MatchString(event.InsertID)) ||
		(origin == ServerOrigin && !identifier.MatchString(event.InsertID)) {
		return Event{}, fmt.Errorf("invalid event ID")
	}
	occurred := time.UnixMilli(event.OccurredAt)
	if occurred.Before(now.AddDate(0, 0, -retentionDays)) || occurred.After(now.Add(5*time.Minute)) {
		return Event{}, fmt.Errorf("invalid event time")
	}
	sent, err := time.Parse(time.RFC3339Nano, event.SentAt)
	if err != nil || sent.After(now.Add(5*time.Minute)) || sent.Before(occurred.Add(-time.Minute)) {
		return Event{}, fmt.Errorf("invalid send time")
	}
	event.Context = CleanContext(event.Context)
	if origin == ClientOrigin && event.Context.DeviceID == "" {
		return Event{}, fmt.Errorf("missing browser identity")
	}
	properties := make(map[string]any, len(event.Properties))
	for name, kind := range def.Required {
		value, ok := property(kind, event.Properties[name], site)
		if !ok {
			return Event{}, fmt.Errorf("missing or invalid %s", name)
		}
		properties[name] = value
	}
	for name, kind := range def.Optional {
		if value, ok := property(kind, event.Properties[name], site); ok {
			properties[name] = value
		}
	}
	if offsets, ok := properties["click_offsets_ms"].([]int); ok {
		if properties["button_name"] == "heart_daejabo" {
			properties["click_count"] = len(offsets)
		} else {
			delete(properties, "click_offsets_ms")
		}
	}
	event.Properties = properties
	return event, nil
}

func cleanLabel(value string, max int) string {
	if len(value) > max || !utf8.ValidString(value) || strings.ContainsFunc(value, unicode.IsControl) {
		return ""
	}
	return value
}

func webURL(value string) *url.URL {
	if len(value) > 2048 {
		return nil
	}
	parsed, err := url.Parse(value)
	if err != nil || parsed.Hostname() == "" || parsed.User != nil ||
		(parsed.Scheme != "http" && parsed.Scheme != "https") {
		return nil
	}
	return parsed
}

func property(kind string, value any, site string) (any, bool) {
	switch kind {
	case "coordinate", "counter":
		n, ok := value.(float64)
		if kind == "coordinate" {
			return n, ok && n == math.Trunc(n) && math.Abs(n) <= 1_000_000
		}
		return n, ok && n == math.Trunc(n) && n >= 0 && n <= 1_000_000_000
	case "cells":
		cells, ok := value.([]any)
		if !ok || len(cells) > 64 {
			return nil, false
		}
		for _, v := range cells {
			cell, ok := v.(string)
			if !ok || !cellPattern.MatchString(cell) {
				return nil, false
			}
		}
		return cells, true
	case "click_offsets":
		values, ok := value.([]any)
		if !ok || len(values) == 0 || len(values) > 100 {
			return nil, false
		}
		offsets := make([]int, len(values))
		for i, raw := range values {
			n, ok := raw.(float64)
			if !ok || n != math.Trunc(n) || n < 0 || n > 1500 || (i == 0 && n != 0) || (i > 0 && int(n) < offsets[i-1]) {
				return nil, false
			}
			offsets[i] = int(n)
		}
		return offsets, true
	case "duration", "status":
		n, ok := value.(float64)
		if kind == "status" {
			return n, ok && n == math.Trunc(n) && n >= 100 && n <= 599
		}
		return n, ok && n == math.Trunc(n) && n >= 0 && n <= 600_000
	}
	text, ok := value.(string)
	if !ok || text == "" {
		return nil, false
	}
	switch kind {
	case "key":
		return text, key.MatchString(text)
	case "label":
		return text, cleanLabel(text, 160) != ""
	case "request_id":
		return text, identifier.MatchString(text)
	case "ws_route":
		return text, websocketRoute.MatchString(text)
	case "route":
		return text, text == "/" || text == "/data-sources.html"
	case "url":
		if parsed := webURL(text); parsed != nil && parsed.Scheme+"://"+parsed.Host == site &&
			(parsed.Path == "/" || parsed.Path == "/data-sources.html") {
			return site + parsed.Path, true
		}
	}
	return nil, false
}
