package chat

import (
	"context"
	"time"

	"ku-walk/chat/internal/analytics"
)

// Post IDs are stable across campuses, sorting and filters. Only published
// posters may create counter attributes. TestHeartCatalog checks the web list.
var heartPosts = map[string]bool{
	"2082358": true, "2082355": true,
	"2082325": true, "2082317": true, "2081786": true, "2081752": true,
	"2081587": true, "2081359": true, "2081357": true, "2081335": true,
	"2081287": true, "2081286": true, "2081184": true, "2080457": true,
	"162242": true, "162240": true, "162232": true,
	"162216": true, "162214": true, "162194": true, "162187": true,
	"162177": true, "162164": true, "162162": true, "162160": true,
	"162158": true, "162156": true, "162154": true, "162149": true,
	"162147": true, "162145": true, "162143": true, "162139": true,
	"162137": true, "162106": true, "162086": true,
}

func (s *Service) hearts(ctx context.Context, connectionID string, req frame, client *analytics.ClientContext) (string, error) {
	if !clientID.MatchString(req.ID) || (req.Action == "heartAdd") != (len(req.Adds) > 0) {
		return "invalid", nil
	}
	remaining := int64(100)
	for id, delta := range req.Adds {
		if !heartPosts[id] || delta <= 0 || delta > remaining {
			return "invalid", nil
		}
		remaining -= delta
	}
	now := time.Now()
	connection, err := s.store.Connection(ctx, connectionID, now)
	if err != nil {
		return "", err
	}
	if connection.ID == "" {
		return "notJoined", nil
	}
	*client = connection.Analytics
	if req.Action == "heartAdd" {
		if err := s.store.AddHearts(ctx, req.ID, req.Adds, now); err != nil {
			return "", err
		}
		return "", s.reply(ctx, connectionID, map[string]string{"type": "heartSaved", "requestId": req.ID})
	}
	counts, err := s.store.HeartCounts(ctx)
	if err != nil {
		return "", err
	}
	return "", s.reply(ctx, connectionID, map[string]any{"type": "heartCounts", "requestId": req.ID, "counts": counts})
}
