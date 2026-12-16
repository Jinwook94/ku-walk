package chat

import (
	"context"
	"encoding/json"
	"log/slog"
	"maps"
	"os"
	"strconv"
	"testing"
	"time"
)

func TestHeartCatalog(t *testing.T) {
	ids := map[string]bool{}
	data, err := os.ReadFile("../../../src/features/daejabo/catalog.json")
	if err != nil {
		t.Fatal(err)
	}
	var posts []struct {
		ID int `json:"id"`
	}
	if err := json.Unmarshal(data, &posts); err != nil {
		t.Fatal(err)
	}
	for _, post := range posts {
		id := strconv.Itoa(post.ID)
		if ids[id] {
			t.Fatalf("duplicate poster %s", id)
		}
		ids[id] = true
	}
	if !maps.Equal(ids, heartPosts) {
		t.Fatal("sync heartPosts with the daejabo catalog")
	}
}

type heartStore struct {
	boardStore
	counts map[string]int64
	joined bool
}

func (s *heartStore) Connection(context.Context, string, time.Time) (Connection, error) {
	if !s.joined {
		return Connection{}, nil
	}
	return Connection{Guest: Guest{ID: "guest"}}, nil
}
func (s *heartStore) AddHearts(_ context.Context, _ string, adds map[string]int64, _ time.Time) error {
	for post, delta := range adds {
		s.counts[post] += delta
	}
	return nil
}
func (s *heartStore) HeartCounts(context.Context) (map[string]int64, error) { return s.counts, nil }

func TestHeartRequests(t *testing.T) {
	store := &heartStore{counts: map[string]int64{}, joined: true}
	sender := &boardSender{}
	service := New(store, sender, "test", slog.Default())
	const id = `"id":"12345678-1234-1234-1234-123456789012"`
	const add = `{"action":"heartAdd",` + id + `,"adds":`
	for _, tc := range []struct{ req, code, event string }{
		{add + `{"2081335":98,"162145":2}}`, "", "heartSaved"},
		{add + `{"2081335":0}}`, "invalid", "error"},
		{add + `{"2081335":-1}}`, "invalid", "error"},
		{add + `{"2081335":1.5}}`, "invalid", "error"},
		{add + `{"2081335":99,"162145":2}}`, "invalid", "error"},
		{add + `{"12345":1}}`, "invalid", "error"},
		{add + `{}}`, "invalid", "error"},
		{`{"action":"heartAdd","id":"test","adds":{"2081335":1}}`, "invalid", "error"},
		{`{"action":"heartCounts",` + id + `}`, "", "heartCounts"},
	} {
		sender.events = nil
		result, err := service.Handle(context.Background(), "source", []byte(tc.req))
		if err != nil || result.Code != tc.code || len(sender.events) != 1 || sender.events[0] != "source/"+tc.event {
			t.Fatalf("%s: %v, %v, %v", tc.req, result, err, sender.events)
		}
	}
	store.joined = false
	result, err := service.Handle(context.Background(), "closed", []byte(add+`{"2081335":1}}`))
	if err != nil || result.Code != "notJoined" || !maps.Equal(store.counts, map[string]int64{"2081335": 98, "162145": 2}) {
		t.Fatalf("invalid writes: %v %v %v", result, err, store.counts)
	}
}
