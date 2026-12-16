package chat

import (
	"testing"
	"time"
)

func TestLuantiChatAllowance(t *testing.T) {
	now := time.Unix(1000, 0)
	rate := NewSendRate(now)
	for attempt := 1; attempt <= 5; attempt++ {
		next, err := rate.Attempt(now)
		if err != nil {
			t.Fatalf("initial attempt %d: %v", attempt, err)
		}
		rate = next
	}
	rate, err := rate.Attempt(now.Add(999 * time.Millisecond))
	if err != ErrSendRateLimited {
		t.Fatalf("first excess attempt = %v", err)
	}
	rate, err = rate.Attempt(now.Add(time.Second))
	if err != nil || rate.Allowance != 0 || rate.Rejected != 0 {
		t.Fatalf("one second later: rate %+v, error %v", rate, err)
	}

	later := now.Add(time.Minute)
	for attempt := 1; attempt <= 8; attempt++ {
		rate, err = rate.Attempt(later)
		if err != nil {
			t.Fatalf("attempt %d after idle: %v", attempt, err)
		}
	}
	if _, err := rate.Attempt(later); err != ErrSendRateLimited {
		t.Fatalf("ninth attempt after idle = %v", err)
	}
}

func TestLuantiChatFloodDisconnectThreshold(t *testing.T) {
	now := time.Unix(1000, 0)
	rate := SendRate{CheckedAt: now.Unix()}
	for attempt := 1; attempt <= 50; attempt++ {
		next, err := rate.Attempt(now)
		if err != ErrSendRateLimited {
			t.Fatalf("blocked attempt %d = %v", attempt, err)
		}
		rate = next
	}
	if rate.Rejected != 50 {
		t.Fatalf("blocked streak = %d", rate.Rejected)
	}
	next, err := rate.Attempt(now)
	if err != ErrChatFlood || next.Rejected != 0 || next.Allowance != 0 {
		t.Fatalf("51st blocked attempt: rate %+v, error %v", next, err)
	}
	next, err = rate.Attempt(now.Add(time.Second))
	if err != nil || next.Rejected != 0 {
		t.Fatalf("successful send breaks the streak: rate %+v, error %v", next, err)
	}
}
