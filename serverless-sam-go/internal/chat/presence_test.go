package chat

import (
	"context"
	"encoding/json"
	"log/slog"
	"slices"
	"sync"
	"testing"
	"time"

	"ku-walk/chat/internal/analytics"
)

type presenceStore struct {
	Store
	peers []Peer
}

func (s *presenceStore) Connections(context.Context, time.Time) ([]Peer, error) {
	return slices.Clone(s.peers), nil
}

func (s *presenceStore) Disconnect(_ context.Context, id string) (analytics.ClientContext, bool, error) {
	before := len(s.peers)
	s.peers = slices.DeleteFunc(s.peers, func(p Peer) bool { return p.ID == id })
	return analytics.ClientContext{}, before != len(s.peers), nil
}

type presenceSender struct {
	Sender
	mu     sync.Mutex
	counts map[string][]int
}

func (s *presenceSender) Send(_ context.Context, id string, data []byte) error {
	if id == "gone" {
		return ErrGone
	}
	var event presenceSnapshot
	if err := json.Unmarshal(data, &event); err != nil {
		return err
	}
	if event.Type == "presence" && event.At > 0 {
		s.mu.Lock()
		defer s.mu.Unlock()
		s.counts[id] = append(s.counts[id], event.Count)
	}
	return nil
}

func TestPresenceCountsGuestsAndCorrectsMissedDisconnect(t *testing.T) {
	store := &presenceStore{peers: []Peer{
		{ID: "tab", GuestID: "a"}, {ID: "second", GuestID: "a"},
		{ID: "mobile", GuestID: "b"}, {ID: "gone", GuestID: "c"},
	}}
	sender := &presenceSender{counts: map[string][]int{}}
	service := New(store, sender, "test", slog.Default())
	service.publishPresence(t.Context())
	for _, id := range []string{"second", "mobile", "mobile"} {
		if _, err := service.Disconnect(t.Context(), id); err != nil {
			t.Fatal(err)
		}
	}
	if !slices.Equal(sender.counts["tab"], []int{3, 2, 2, 1}) ||
		!slices.Equal(sender.counts["mobile"], []int{3, 2, 2}) ||
		!slices.Equal(sender.counts["second"], []int{3, 2}) {
		t.Fatalf("unexpected counts per connection: %v", sender.counts)
	}
}
