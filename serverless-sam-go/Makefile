.DEFAULT_GOAL := help
.PHONY: help local check build deploy build-ChatFunction build-AnalyticsFunction

help:
	@printf '%s\n' \
		'make local                      Start the WebSocket server against DynamoDB Local' \
		'make check                      Test and vet the Go service' \
		'make build                      Validate and build the SAM stack' \
		'make deploy STAGE=dev DRY_RUN=1  Run the deployment checks and build locally' \
		'make deploy STAGE=dev CHAT_ORIGINS=https://example.com'

local:
	go run ./cmd/local

check:
	go test -race ./...
	go vet ./...

build:
	sam validate --lint --template-file template.yaml --region "$${AWS_REGION:-ap-northeast-2}"
	sam validate --lint --template-file stacks/deployment.yaml --region "$${AWS_REGION:-ap-northeast-2}"
	sam build

deploy:
	@set -- $(if $(filter 1,$(DRY_RUN)),--dry-run); \
	if [ -n "$$STAGE" ]; then set -- "$$@" --stage "$$STAGE"; fi; \
	bash scripts/deploy/sam-build-deploy.sh "$$@"

build-ChatFunction:
	GOOS=linux GOARCH=arm64 CGO_ENABLED=0 go build -trimpath -tags lambda.norpc -ldflags="-s -w" -o "$(ARTIFACTS_DIR)/bootstrap" ./cmd/chat

build-AnalyticsFunction:
	GOOS=linux GOARCH=arm64 CGO_ENABLED=0 go build -trimpath -tags lambda.norpc -ldflags="-s -w" -o "$(ARTIFACTS_DIR)/bootstrap" ./cmd/analytics
