package main

import (
	"context"
	"encoding/json"
	"flag"
	"fmt"
	"os"
	"time"

	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/config"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb"

	"ku-walk/chat/internal/analytics"
)

type summary struct {
	Countries      map[string]int        `json:"page_views_by_country"`
	Play           map[string]float64    `json:"play_totals"`
	FromUTC        string                `json:"from_utc"`
	UntilUTC       string                `json:"until_utc"`
	UniqueVisitors int                   `json:"unique_visitors"`
	PageViews      int                   `json:"page_views"`
	Pages          map[string]int        `json:"page_views_by_name"`
	Posts          map[string]*postCount `json:"daejabo_posts"`
	GamesReady     int                   `json:"games_ready"`
	Buttons        map[string]int        `json:"button_clicks"`
	API            map[string]*apiCount  `json:"api_operations"`
}

type postCount struct {
	Views  int `json:"detail_views"`
	Shares int `json:"share_clicks"`
	Hearts int `json:"heart_clicks"`
}

func (s *summary) post(row analytics.Record) *postCount {
	id, _ := row.Properties["target_resource_id"].(string)
	if row.Properties["target_resource_type"] != "daejabo" || id == "" {
		return nil
	}
	if s.Posts[id] == nil {
		s.Posts[id] = &postCount{}
	}
	return s.Posts[id]
}

func (s *summary) countButton(row analytics.Record) {
	name, _ := row.Properties["button_name"].(string)
	clicks := 1
	if n, ok := row.Properties["click_count"].(float64); ok && name == "heart_daejabo" && n >= 1 && n <= 100 {
		clicks = int(n)
	}
	s.Buttons[name] += clicks
	if post := s.post(row); post != nil {
		switch name {
		case "heart_daejabo":
			post.Hearts += clicks
		case "share_daejabo":
			post.Shares++
		}
	}
}

type apiCount struct {
	Calls  int `json:"calls"`
	Failed int `json:"failed"`
}

func main() {
	if err := run(); err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
}

func run() error {
	table := flag.String("table", os.Getenv("ANALYTICS_TABLE"), "analytics table name")
	from := flag.String("from", time.Now().UTC().AddDate(0, 0, -6).Format(time.DateOnly), "inclusive UTC date (YYYY-MM-DD)")
	through := flag.String("through", time.Now().UTC().Format(time.DateOnly), "inclusive UTC date (YYYY-MM-DD)")
	visitor := flag.String("visitor", "", "distinct ID for a visitor timeline")
	events := flag.Bool("events", false, "emit decoded records grouped by UTC day and event type")
	flag.Parse()
	start, err := time.Parse(time.DateOnly, *from)
	if err != nil {
		return fmt.Errorf("invalid --from: %w", err)
	}
	last, err := time.Parse(time.DateOnly, *through)
	if err != nil {
		return fmt.Errorf("invalid --through: %w", err)
	}
	end := last.AddDate(0, 0, 1)
	if *table == "" || !start.Before(end) {
		return fmt.Errorf("provide --table and an ascending UTC date range")
	}
	ctx, cancel := context.WithTimeout(context.Background(), 3*time.Minute)
	defer cancel()
	cfg, err := config.LoadDefaultConfig(ctx)
	if err != nil {
		return err
	}
	store := analytics.Store{
		Table: *table, Client: dynamodb.NewFromConfig(cfg, func(options *dynamodb.Options) {
			if endpoint := os.Getenv("ANALYTICS_DYNAMODB_ENDPOINT"); endpoint != "" {
				options.BaseEndpoint = aws.String(endpoint)
			}
		}),
	}
	output := json.NewEncoder(os.Stdout)
	if *visitor != "" {
		return store.Query(ctx, "", *visitor, start, end, func(event analytics.Record) error {
			return output.Encode(event)
		})
	}
	result := summary{
		FromUTC: start.Format(time.DateOnly), UntilUTC: end.Format(time.DateOnly),
		Countries: map[string]int{}, Play: map[string]float64{}, Pages: map[string]int{}, Posts: map[string]*postCount{}, Buttons: map[string]int{}, API: map[string]*apiCount{},
	}
	unique := map[string]struct{}{}
	for day := start; day.Before(end); day = day.AddDate(0, 0, 1) {
		for _, event := range []string{"page_viewed", "game_ready", "play_summary", "button_clicked", "api_called"} {
			err := store.Query(ctx, analytics.DayIndex, event+"#"+day.Format(time.DateOnly), day, day.AddDate(0, 0, 1), func(row analytics.Record) error {
				if *events {
					return output.Encode(row)
				}
				switch row.Name {
				case "page_viewed":
					result.PageViews++
					if row.ViewerCountry != "" {
						result.Countries[row.ViewerCountry]++
					}
					name, _ := row.Properties["page_name"].(string)
					result.Pages[name]++
					if post := result.post(row); post != nil && name == "daejabo_detail" {
						post.Views++
					}
					if row.DistinctID != "" {
						unique[row.DistinctID] = struct{}{}
					}
				case "play_summary":
					for _, k := range []string{"walk_cm", "drive_cm", "fly_cm", "active_ms", "joystick_ms", "play_ms", "camera_yaw_deg", "camera_pitch_deg"} {
						if n, ok := row.Properties[k].(float64); ok {
							result.Play[k] += n
						}
					}
				case "game_ready":
					result.GamesReady++
				case "button_clicked":
					result.countButton(row)
				case "api_called":
					name, _ := row.Properties["operation_id"].(string)
					if result.API[name] == nil {
						result.API[name] = &apiCount{}
					}
					count := result.API[name]
					count.Calls++
					status, _ := row.Properties["status_code"].(float64)
					code, _ := row.Properties["error_code"].(string)
					if status >= 400 || code != "" {
						count.Failed++
					}
				}
				return nil
			})
			if err != nil {
				return fmt.Errorf("query %s on %s: %w", event, day.Format(time.DateOnly), err)
			}
		}
	}
	if *events {
		return nil
	}
	result.UniqueVisitors = len(unique)
	output.SetIndent("", "  ")
	return output.Encode(result)
}
