package chat

import (
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"strings"
)

type Guest struct {
	ID       string `json:"id" dynamodbav:"id"`
	Nickname string `json:"nickname" dynamodbav:"nickname"`
}

var landmarks = [...]string{"가로등", "남산", "따릉이", "구름", "한강", "골목길", "노을", "라이더"}

func (s *Service) guest(token string) (Guest, string) {
	id, signature, _ := strings.Cut(token, ".")
	raw, err := hex.DecodeString(id)
	if err != nil || len(raw) != 16 || !hmac.Equal([]byte(s.sign(id)), []byte(signature)) {
		raw = make([]byte, 16)
		rand.Read(raw)
		id = hex.EncodeToString(raw)
		token = id + "." + s.sign(id)
	}
	return (Guest{ID: id}).withShortNickname(), token
}

func (guest Guest) withShortNickname() Guest {
	raw, err := hex.DecodeString(guest.ID)
	if err == nil && len(raw) == 16 {
		name := landmarks[int(raw[1])%len(landmarks)]
		guest.Nickname = name + "·" + strings.ToUpper(guest.ID[len(guest.ID)-4:])
	}
	return guest
}

func (s *Service) sign(id string) string {
	mac := hmac.New(sha256.New, s.secret)
	mac.Write([]byte(id))
	return base64.RawURLEncoding.EncodeToString(mac.Sum(nil))
}
