package chat

import (
	"slices"
	"strings"
)

func OriginAllowed(origin, allowed string) bool {
	return origin != "" && slices.Contains(strings.FieldsFunc(allowed, func(r rune) bool {
		return r == ',' || r == ' ' || r == '\n'
	}), origin)
}
