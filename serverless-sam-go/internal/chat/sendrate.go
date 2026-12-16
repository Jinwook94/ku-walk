package chat

import (
	"errors"
	"time"
)

// Luanti 5.18.1 public chat uses these defaults and replenishes on whole Unix seconds.
// https://github.com/luanti-org/luanti/blob/5.18.1/src/remoteplayer.cpp#L54-L88
const (
	initialSendAllowance = 5
	maxSendAllowance     = 8
	maxRejectedSends     = 50
)

var (
	ErrSendRateLimited = errors.New("chat send rate limited")
	ErrChatFlood       = errors.New("chat disconnected due to flooding")
)

type SendRate struct {
	Allowance int64 `dynamodbav:"allowance"`
	CheckedAt int64 `dynamodbav:"checked_at"`
	Rejected  int   `dynamodbav:"rejected"`
}

func NewSendRate(now time.Time) SendRate {
	return SendRate{Allowance: initialSendAllowance, CheckedAt: now.Unix()}
}

func (rate SendRate) Attempt(now time.Time) (SendRate, error) {
	second := max(now.Unix(), rate.CheckedAt)
	rate.Allowance = min(maxSendAllowance, rate.Allowance+second-rate.CheckedAt)
	rate.CheckedAt = second
	if rate.Allowance == 0 {
		rate.Rejected++
		if rate.Rejected > maxRejectedSends {
			// After the disconnect, a new streak can begin against the shared guest allowance.
			rate.Rejected = 0
			return rate, ErrChatFlood
		}
		return rate, ErrSendRateLimited
	}
	rate.Allowance--
	rate.Rejected = 0
	return rate, nil
}
