package chat

import (
	"context"
	"encoding/json"
	"time"
)

type presenceSnapshot struct {
	Type  string `json:"type"`
	Count int    `json:"count"`
	At    int64  `json:"at"`
}

func (s *Service) presence(ctx context.Context, event string) ([]Peer, presenceSnapshot, bool) {
	now := time.Now()
	peers, err := s.store.Connections(ctx, now)
	if err != nil {
		s.logger.Warn("read chat presence", "error", err)
		return nil, presenceSnapshot{}, false
	}
	// Multiple tabs and overlapping reconnects share a signed guest identity.
	guests := make(map[string]struct{}, len(peers))
	for _, peer := range peers {
		guests[peer.GuestID] = struct{}{}
	}
	return peers, presenceSnapshot{Type: event, Count: len(guests), At: now.UnixMicro()}, true
}

func (s *Service) publishPresence(ctx context.Context) {
	ctx, cancel := context.WithTimeout(ctx, 3*time.Second)
	defer cancel()
	// Recount at most once when the gateway reports a missed disconnect.
	for attempt := 0; attempt < 2; attempt++ {
		peers, snapshot, ok := s.presence(ctx, "presence")
		if !ok || len(peers) == 0 {
			return
		}
		data, err := json.Marshal(snapshot)
		if err != nil || !s.deliver(ctx, peers, "", snapshot.Type, "", data) {
			return
		}
	}
}
