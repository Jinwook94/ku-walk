package chat

import (
	"strings"
	"testing"
)

func TestGuestIdentitySurvivesReconnectAndRejectsForgedTokens(t *testing.T) {
	service := &Service{secret: []byte("test-key-with-at-least-32-bytes")}
	first, token := service.guest("")
	if first.ID == "" || first.Nickname == "" || token == "" {
		t.Fatal("expected an assigned guest identity")
	}
	if got, gotToken := service.guest(token); got != first || gotToken != token {
		t.Fatal("valid session did not retain its guest identity")
	}
	if got, _ := service.guest(first.ID + ".forged"); got.ID == first.ID {
		t.Fatal("a forged token was allowed to impersonate a guest")
	}
	second, _ := service.guest("")
	if second.ID == first.ID || !strings.HasSuffix(second.Nickname, "·"+strings.ToUpper(second.ID[len(second.ID)-4:])) {
		t.Fatal("another visitor did not receive a separate identity")
	}
}

func TestStoredGuestUsesShortNickname(t *testing.T) {
	stored := Guest{ID: "020600000000000000000000003653a4", Nickname: "따뜻한 노을 3653A4"}
	short := stored.withShortNickname()
	if short.ID != stored.ID || short.Nickname != "노을·53A4" {
		t.Fatalf("shortened guest = %+v", short)
	}
}

func TestOriginAllowedMatchesSchemeAndPort(t *testing.T) {
	const origins = "https://seoul.example,http://localhost:5173"
	if !OriginAllowed("https://seoul.example", origins) || !OriginAllowed("http://localhost:5173", origins) {
		t.Fatal("exact origins should be accepted")
	}
	for _, target := range []string{"", "https://seoul.example.evil", "http://seoul.example", "http://localhost:4180"} {
		if OriginAllowed(target, origins) {
			t.Errorf("unexpected allowed origin %q", target)
		}
	}
}
