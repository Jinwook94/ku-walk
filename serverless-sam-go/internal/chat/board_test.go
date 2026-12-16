package chat

import (
	"context"
	"encoding/json"
	"log/slog"
	"slices"
	"testing"
	"time"
)

type boardStore struct {
	Store
	saved []Message
}

func (s *boardStore) Connection(context.Context, string, time.Time) (Connection, error) {
	return Connection{Guest: Guest{ID: "12345678901234567890123456789012"}}, nil
}
func (s *boardStore) SaveMessage(_ context.Context, board bool, msg Message, _ time.Time) (Message, bool, error) {
	if board {
		s.saved = append(s.saved, msg)
	}
	return msg, true, nil
}
func (s *boardStore) History(_ context.Context, board bool, _ string, _ int) (HistoryPage, error) {
	if board {
		return HistoryPage{Messages: s.saved}, nil
	}
	return HistoryPage{}, nil
}
func (s *boardStore) Connections(_ context.Context, _ time.Time) ([]Peer, error) {
	return []Peer{{ID: "author", GuestID: "a"}, {ID: "visitor", GuestID: "b"}}, nil
}

type boardSender struct {
	Sender
	events []string
}

func (s *boardSender) Send(_ context.Context, id string, data []byte) error {
	var event struct {
		Type     string
		Messages []Message
	}
	if err := json.Unmarshal(data, &event); err != nil {
		return err
	}
	s.events = append(s.events, id+"/"+event.Type)
	for _, m := range event.Messages {
		s.events = append(s.events, m.Text)
	}
	return nil
}

func TestGuestbookDeliveryAndHistory(t *testing.T) {
	store := &boardStore{}
	sender := &boardSender{}
	service := New(store, sender, "test", slog.Default())
	for _, tc := range []struct{ action, code string }{
		{"boardPost", ""}, {"boardHistory", ""}, {"history", "invalid"},
	} {
		result, err := service.Handle(context.Background(), "author", []byte(`{"id":"12345678-1234-1234-1234-123456789012","text":" 안녕 ","action":"`+tc.action+`"}`))
		if err != nil || result.Code != tc.code {
			t.Fatalf("%s: %+v %v", tc.action, result, err)
		}
	}
	want := []string{"author/boardSent", "visitor/boardPost", "author/boardHistory", "안녕", "author/error"}
	if !slices.Equal(sender.events, want) {
		t.Fatalf("events = %v", sender.events)
	}
}
