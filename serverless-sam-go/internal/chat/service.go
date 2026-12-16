package chat

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"log/slog"
	"regexp"
	"strings"
	"sync"
	"sync/atomic"
	"time"
	"unicode"
	"unicode/utf8"

	"ku-walk/chat/internal/analytics"
)

const (
	historyPageSize = 15
	unreadLimit     = 300
	TextLimit       = 280
	RequestLimit    = 4096
	// Allow two missed four-minute heartbeats before dropping a stale registration.
	connectionTTL = 10 * time.Minute
)

var (
	ErrGone       = errors.New("connection gone")
	clientID      = regexp.MustCompile(`^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$`)
	historyCursor = regexp.MustCompile(`^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}\.[0-9]{3}Z#[0-9a-f]{32}#[0-9a-f-]{36}$`)
)

type Message struct {
	ID        string `json:"id" dynamodbav:"id"`
	Sender    Guest  `json:"sender" dynamodbav:"sender"`
	Text      string `json:"text" dynamodbav:"text"`
	CreatedAt string `json:"createdAt" dynamodbav:"created_at"`
}

type HistoryPage struct {
	Messages   []Message `json:"messages"`
	NextBefore *string   `json:"nextBefore"`
}

type frame struct {
	Adds        map[string]int64 `json:"adds"`
	Action      string           `json:"action"`
	Token       string           `json:"token"`
	Before      string           `json:"before"`
	ReadThrough *string          `json:"readThrough"`
	ID          string           `json:"id"`
	Text        string           `json:"text"`
	Analytics   json.RawMessage  `json:"analytics"`
}

type Connection struct {
	Guest
	Analytics analytics.ClientContext
}

type Peer struct {
	ID, GuestID string
}

type Store interface {
	AddHearts(ctx context.Context, id string, adds map[string]int64, now time.Time) error
	HeartCounts(ctx context.Context) (map[string]int64, error)
	Join(ctx context.Context, connectionID string, connection Connection, now, expires time.Time) (Connection, bool, error)
	Refresh(ctx context.Context, connectionID string, now, expires time.Time) (Connection, error)
	Connection(ctx context.Context, connectionID string, now time.Time) (Connection, error)
	Disconnect(ctx context.Context, connectionID string) (analytics.ClientContext, bool, error)
	Connections(ctx context.Context, now time.Time) ([]Peer, error)
	History(ctx context.Context, board bool, before string, limit int) (HistoryPage, error)
	UnreadKeys(ctx context.Context, after, guestID string, limit int) ([]string, error)
	SaveMessage(ctx context.Context, board bool, message Message, now time.Time) (Message, bool, error)
}

type Sender interface {
	Send(ctx context.Context, connectionID string, data []byte) error
	Close(ctx context.Context, connectionID string) error
}

type Result struct {
	Action    string
	Code      string
	Status    int
	Analytics analytics.ClientContext
}

type Service struct {
	store  Store
	sender Sender
	secret []byte
	logger *slog.Logger
}

func New(store Store, sender Sender, secret string, logger *slog.Logger) *Service {
	return &Service{store: store, sender: sender, secret: []byte(secret), logger: logger}
}

func (s *Service) Disconnect(ctx context.Context, connectionID string) (analytics.ClientContext, error) {
	client, removed, err := s.store.Disconnect(ctx, connectionID)
	if removed {
		s.publishPresence(ctx)
	}
	return client, err
}

func (s *Service) Handle(ctx context.Context, connectionID string, body []byte) (result Result, err error) {
	var req frame
	if len(body) > RequestLimit || !utf8.Valid(body) || json.Unmarshal(body, &req) != nil {
		req.Action = ""
	}
	result = Result{Action: req.Action, Status: 200}
	switch req.Action {
	case "join":
		result.Analytics, err = s.join(ctx, connectionID, req, analytics.ContextFromFrame(req.Analytics))
	case "heartCounts", "heartAdd":
		result.Code, err = s.hearts(ctx, connectionID, req, &result.Analytics)
	case "history", "boardHistory":
		result.Code, err = s.loadHistory(ctx, connectionID, req, &result.Analytics)
	case "ping":
		now := time.Now()
		var connection Connection
		connection, err = s.store.Refresh(ctx, connectionID, now, now.Add(connectionTTL))
		result.Analytics = connection.Analytics
		if err == nil && connection.ID == "" {
			result.Code = "notJoined"
		} else if err == nil {
			// Repair a missed update on the existing heartbeat without another broadcast.
			_, snapshot, ok := s.presence(ctx, "pong")
			if ok {
				err = s.reply(ctx, connectionID, snapshot)
			} else {
				err = s.reply(ctx, connectionID, map[string]string{"type": "pong"})
			}
		}
	case "send", "boardPost":
		result.Code, err = s.send(ctx, connectionID, req, &result.Analytics)
	default:
		result.Action = "unknown"
		result.Code = "invalid"
	}
	if err != nil {
		result.Code = "unavailable"
		result.Status = 500
	}
	if result.Code != "" {
		replyErr := s.reply(ctx, connectionID, map[string]string{"type": "error", "code": result.Code, "requestId": req.ID})
		err = errors.Join(err, replyErr)
	}
	if result.Code == "rateLimitKick" {
		_, disconnectErr := s.Disconnect(ctx, connectionID)
		err = errors.Join(err, disconnectErr, s.sender.Close(ctx, connectionID))
	}
	return result, err
}

func (s *Service) join(ctx context.Context, connectionID string, req frame, client analytics.ClientContext) (analytics.ClientContext, error) {
	now := time.Now()
	guest, token := s.guest(req.Token)
	registered, created, err := s.store.Join(ctx, connectionID, Connection{Guest: guest, Analytics: client}, now, now.Add(connectionTTL))
	if err != nil {
		return registered.Analytics, err
	}
	if created {
		defer s.publishPresence(ctx)
	}
	if registered.ID != guest.ID {
		token = registered.ID + "." + s.sign(registered.ID)
	}
	page, err := s.history(ctx, false, "")
	if err != nil {
		return registered.Analytics, err
	}
	err = s.reply(ctx, connectionID, struct {
		Type  string `json:"type"`
		Guest Guest  `json:"guest"`
		Token string `json:"token"`
		HistoryPage
	}{Type: "ready", Guest: registered.withShortNickname(), Token: token, HistoryPage: page})
	if err != nil || req.ReadThrough == nil {
		return registered.Analytics, err
	}

	after := *req.ReadThrough
	if after != "" && !historyCursor.MatchString(after) {
		after = ""
	}
	keys, err := s.store.UnreadKeys(ctx, after, registered.ID, unreadLimit)
	if err != nil {
		return registered.Analytics, err
	}
	// Send keys separately to keep the history and unread frames below the WebSocket frame limit.
	return registered.Analytics, s.reply(ctx, connectionID, struct {
		Type string   `json:"type"`
		Keys []string `json:"keys"`
	}{Type: "unread", Keys: keys})
}

func (s *Service) loadHistory(ctx context.Context, connectionID string, req frame, client *analytics.ClientContext) (string, error) {
	board := req.Action == "boardHistory"
	if !clientID.MatchString(req.ID) || (!(board && req.Before == "") && !historyCursor.MatchString(req.Before)) {
		return "invalid", nil
	}
	connection, err := s.store.Connection(ctx, connectionID, time.Now())
	if err != nil {
		return "", err
	}
	*client = connection.Analytics
	if connection.ID == "" {
		return "notJoined", nil
	}
	page, err := s.history(ctx, board, req.Before)
	if err != nil {
		return "", err
	}
	return "", s.reply(ctx, connectionID, struct {
		Type      string `json:"type"`
		RequestID string `json:"requestId"`
		HistoryPage
	}{Type: req.Action, RequestID: req.ID, HistoryPage: page})
}

func (s *Service) history(ctx context.Context, board bool, before string) (HistoryPage, error) {
	page, err := s.store.History(ctx, board, before, historyPageSize)
	if err != nil {
		return HistoryPage{}, err
	}
	for index := range page.Messages {
		page.Messages[index].Sender = page.Messages[index].Sender.withShortNickname()
	}
	return page, nil
}

func (s *Service) send(ctx context.Context, connectionID string, req frame, client *analytics.ClientContext) (string, error) {
	text := strings.TrimSpace(req.Text)
	if !clientID.MatchString(req.ID) || text == "" || utf8.RuneCountInString(text) > TextLimit ||
		strings.ContainsFunc(text, func(r rune) bool { return unicode.IsControl(r) || r == utf8.RuneError }) {
		return "invalid", nil
	}
	now := time.Now().UTC()
	connection, err := s.store.Connection(ctx, connectionID, now)
	if err != nil {
		return "", err
	}
	*client = connection.Analytics
	if connection.ID == "" {
		return "notJoined", nil
	}
	board := req.Action == "boardPost"
	message, inserted, err := s.store.SaveMessage(ctx, board, Message{
		ID: connection.ID + "#" + req.ID, Sender: connection.Guest.withShortNickname(), Text: text,
		CreatedAt: now.Format("2006-01-02T15:04:05.000Z"),
	}, now)
	if errors.Is(err, ErrChatFlood) {
		return "rateLimitKick", nil
	}
	if errors.Is(err, ErrSendRateLimited) {
		return "rateLimit", nil
	}
	if err != nil {
		return "", err
	}
	ack, event := "sent", "message"
	if board {
		ack, event = "boardSent", "boardPost"
	}
	ackErr := s.ack(ctx, connectionID, req.ID, ack, message)
	if inserted {
		s.broadcast(ctx, connectionID, event, message, now)
	}
	return "", ackErr
}

func (s *Service) ack(ctx context.Context, connectionID, requestID, event string, message Message) error {
	message.Sender = message.Sender.withShortNickname()
	return s.reply(ctx, connectionID, map[string]any{"type": event, "requestId": requestID, "message": message})
}

func (s *Service) reply(ctx context.Context, connectionID string, payload any) error {
	data, err := json.Marshal(payload)
	if err != nil {
		return fmt.Errorf("encode chat reply: %w", err)
	}
	if err := s.sender.Send(ctx, connectionID, data); err != nil {
		return fmt.Errorf("send chat reply: %w", err)
	}
	return nil
}

func (s *Service) broadcast(ctx context.Context, source, event string, message Message, now time.Time) {
	payload, err := json.Marshal(map[string]any{"type": event, "message": message})
	if err != nil {
		s.logger.Error("encode chat broadcast", "messageId", message.ID, "error", err)
		return
	}
	ctx, cancel := context.WithTimeout(ctx, 15*time.Second)
	defer cancel()
	peers, err := s.store.Connections(ctx, now)
	if err != nil {
		s.logger.Warn("list chat recipients", "messageId", message.ID, "error", err)
		return
	}
	if s.deliver(ctx, peers, source, event, message.ID, payload) {
		s.publishPresence(ctx)
	}
}

// Return true when delivery found dead sockets that may have affected the count.
func (s *Service) deliver(ctx context.Context, peers []Peer, source, event, messageID string, payload []byte) bool {
	var delivered, failed, stale atomic.Int64
	var batch sync.WaitGroup
	slots := make(chan struct{}, 16)
send:
	for _, peer := range peers {
		id := peer.ID
		if id == source {
			continue
		}
		select {
		case slots <- struct{}{}:
		case <-ctx.Done():
			break send
		}
		batch.Add(1)
		go func() {
			defer batch.Done()
			defer func() { <-slots }()
			switch err := s.sender.Send(ctx, id, payload); {
			case errors.Is(err, ErrGone):
				stale.Add(1)
				if _, _, err := s.store.Disconnect(ctx, id); err != nil {
					failed.Add(1)
				}
			case err != nil:
				failed.Add(1)
			default:
				delivered.Add(1)
			}
		}()
	}
	batch.Wait()
	attrs := []any{"action", event, "messageId", messageID, "delivered", delivered.Load(), "stale", stale.Load(), "failed", failed.Load()}
	if err := ctx.Err(); err != nil || failed.Load() > 0 {
		s.logger.Warn("chat broadcast incomplete", append(attrs, "error", err)...)
	} else if event != "presence" {
		s.logger.Info("chat broadcast completed", attrs...)
	}
	return stale.Load() > 0
}
