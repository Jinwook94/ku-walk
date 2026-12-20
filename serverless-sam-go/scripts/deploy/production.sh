#!/usr/bin/env bash
set +x
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/../.."

# Read literal settings only. Do not source shell code or export these to Vite.
settings=.env.production.local
[[ -r "$settings" ]] || { echo "Missing $settings (see server README)" >&2; exit 2; }
while IFS='=' read -r key value || [[ -n "$key" ]]; do
  case "$key" in
    ''|'#'*) continue ;;
    KU_WORKLOAD_PROFILE|KU_DNS_PROFILE|KU_WORKLOAD_ACCOUNT|KU_DNS_ACCOUNT|KU_ZONE_ID|KU_CERTIFICATE_ARN|KU_REDIRECT_ZONE_ID|KU_REDIRECT_DOMAINS|KU_PREVIOUS_STORAGE_PREFIX)
      printf -v "$key" '%s' "${value%$'\r'}" ;;
    *) echo "Unexpected deployment setting" >&2; exit 2 ;;
  esac
done < "$settings"

domain=ku-walk.com
primary_stack=ku-walk-prod-domain
web_stack=ku-walk-prod-web
chat_stack=ku-walk-chat-prod
bootstrap_stack=$chat_stack-deployment
prod=(--profile "${KU_WORKLOAD_PROFILE:?}")
shared=(--profile "${KU_DNS_PROFILE:?}")
seoul=("${prod[@]}" --region ap-northeast-2)
edge=("${prod[@]}" --region us-east-1)
dns=("${shared[@]}" --region us-east-1)
aliases="$domain,www.$domain"
redirects=()
if [[ -n "${KU_REDIRECT_DOMAINS:-}" ]]; then
  : "${KU_REDIRECT_ZONE_ID:?}"
  IFS=',' read -r -a redirects <<< "$KU_REDIRECT_DOMAINS"
  aliases+=",$KU_REDIRECT_DOMAINS"
fi

assert_accounts() {
  [[ $(aws "${prod[@]}" sts get-caller-identity --query Account --output text) == "${KU_WORKLOAD_ACCOUNT:?}" &&
     $(aws "${shared[@]}" sts get-caller-identity --query Account --output text) == "${KU_DNS_ACCOUNT:?}" ]] || {
    echo "Unexpected AWS account or inactive SSO session" >&2
    exit 1
  }
  : "${KU_ZONE_ID:?}" "${KU_CERTIFICATE_ARN:?}"
  [[ "$KU_CERTIFICATE_ARN" == arn:aws:acm:us-east-1:"$KU_WORKLOAD_ACCOUNT":certificate/* ]] || exit 2
}

output() {
  local stack=$1 key=$2
  shift 2
  aws "$@" cloudformation describe-stacks --stack-name "$stack" \
    --query "Stacks[0].Outputs[?OutputKey=='$key'].OutputValue | [0]" --output text
}

deploy_stack() {
  local stack=$1 template=$2
  shift 2
  aws cloudformation deploy --stack-name "$stack" --template-file "stacks/$template.yaml" \
    --tags Application=ku-walk Stage=prod --no-fail-on-empty-changeset "$@"
}

deploy_dns() {
  local cdn=$1 i
  deploy_stack "$primary_stack" production-domain "${dns[@]}" \
    --parameter-overrides "DomainName=$domain" "ZoneId=$KU_ZONE_ID" "DistributionDomainName=$cdn"
  for i in "${!redirects[@]}"; do
    deploy_stack "ku-walk-prod-redirect-$((i+1))" production-legacy "${dns[@]}" \
      --parameter-overrides "DomainName=${redirects[$i]}" "ZoneId=$KU_REDIRECT_ZONE_ID" "DistributionDomainName=$cdn"
  done
}

publish() (
  local ws analytics version bucket cdn build
  npm --prefix .. ci
  npm --prefix .. run verify:data
  npm --prefix .. run verify:i18n
  AWS_PROFILE="$KU_WORKLOAD_PROFILE" AWS_REGION=ap-northeast-2 \
    CHAT_ORIGINS="https://$domain" make deploy STAGE=prod
  ws=$(output "$chat_stack" WebSocketUrl "${seoul[@]}")
  [[ "$ws" == wss://*/prod ]]
  analytics=$(output "$chat_stack" AnalyticsUrl "${seoul[@]}")
  [[ "$analytics" == https://*/api/analytics/events ]]
  version=$(git rev-parse --short=12 HEAD)
  build=$(mktemp -d "${TMPDIR:-/tmp}/ku-walk-prod.XXXXXX")
  trap 'rm -rf -- "$build"' EXIT
  (cd .. && VITE_CHAT_WS_URL="$ws" VITE_ANALYTICS_URL="/api/analytics/events" VITE_CLIENT_APP_VERSION="$version" \
    VITE_PREVIOUS_STORAGE_PREFIX="${KU_PREVIOUS_STORAGE_PREFIX:-}" npm run build -- --outDir "$build")

  deploy_stack "$web_stack" production-web "${edge[@]}" --parameter-overrides \
    "AnalyticsHost=$(cut -d/ -f3 <<< "$analytics")" "PrimaryDomain=$domain" "PrimaryCertificateArn=$KU_CERTIFICATE_ARN" "SiteAliases=$aliases" PublishAliases=true
  bucket=$(output "$web_stack" SiteBucketName "${edge[@]}")
  cdn=$(output "$web_stack" DistributionDomainName "${edge[@]}")
  [[ "$bucket" == "$web_stack"-* && "$cdn" == *.cloudfront.net ]]
  bash scripts/deploy/upload.sh "$build" "$bucket" "${edge[@]}"
  curl --fail --retry 8 --retry-all-errors --retry-delay 4 --silent --show-error "https://$cdn/" >/dev/null
  deploy_dns "$cdn"
  curl --fail --retry 8 --retry-all-errors --retry-delay 4 --silent --show-error "https://$domain/" >/dev/null
  printf 'SiteUrl=https://%s\n' "$domain"
)


# Ignore only a missing stack. Expired credentials or missing permissions must stop cleanup.
optional_output() {
  local result
  if result=$(output "$@" 2>&1); then
    if [[ "$result" != None ]]; then printf '%s\n' "$result"; fi
  elif [[ "$result" != *"does not exist"* ]]; then
    printf '%s\n' "$result" >&2
    return 1
  fi
}

delete_stack() {
  local stack=$1 status
  shift
  if ! status=$(aws "$@" cloudformation describe-stacks --stack-name "$stack" \
    --query 'Stacks[0].StackStatus' --output text 2>&1); then
    if [[ "$status" == *"does not exist"* ]]; then return; fi
    printf '%s\n' "$status" >&2
    return 1
  fi
  aws "$@" cloudformation delete-stack --stack-name "$stack"
  aws "$@" cloudformation wait stack-delete-complete --stack-name "$stack"
}

other_apis_use_logs() {
  local rest_ids websocket_ids api stages
  rest_ids=$(aws "${seoul[@]}" apigateway get-rest-apis --query 'items[].id' --output text) || return 2
  websocket_ids=$(aws "${seoul[@]}" apigatewayv2 get-apis \
    --query "Items[?ProtocolType=='WEBSOCKET' && Name!='$chat_stack'].ApiId" --output text) || return 2
  for api in $rest_ids; do
    stages=$(aws "${seoul[@]}" apigateway get-stages --rest-api-id "$api" --output json) || return 2
    if jq -e 'any(.item[]?; .accessLogSettings.destinationArn or
      any(.methodSettings[]?; .loggingLevel == "INFO" or .loggingLevel == "ERROR" or .dataTraceEnabled))' \
      <<<"$stages" >/dev/null; then return 0; fi
  done
  for api in $websocket_ids; do
    stages=$(aws "${seoul[@]}" apigatewayv2 get-stages --api-id "$api" --output json) || return 2
    if jq -e 'any(.Items[]?; .AccessLogSettings.DestinationArn or
      any(.DefaultRouteSettings, .RouteSettings[]?; .LoggingLevel == "INFO" or .LoggingLevel == "ERROR" or .DataTraceEnabled))' \
      <<<"$stages" >/dev/null; then return 0; fi
  done
  return 1
}

purge() {
  local bucket artifacts secret i role current log_status
  bucket=$(optional_output "$web_stack" SiteBucketName "${edge[@]}")
  artifacts=$(optional_output "$bootstrap_stack" ArtifactBucketName "${seoul[@]}")
  secret=$(optional_output "$bootstrap_stack" GuestSecretArn "${seoul[@]}")
  role=$(optional_output "$bootstrap_stack" ApiLoggingRoleArn "${seoul[@]}")
  if [[ -n "$role" ]]; then
    current=$(aws "${seoul[@]}" apigateway get-account --query cloudwatchRoleArn --output text)
    if [[ "$current" == "$role" ]]; then
      log_status=0
      other_apis_use_logs || log_status=$?
      if [[ "$log_status" != 1 ]]; then
        printf 'The regional logging role is in use, or its consumers could not be checked. Review the role before deleting KU Walk.\n' >&2
        return 1
      fi
    fi
  fi

  # Keep the registered domain, certificate and its validation records.
  for i in "${!redirects[@]}"; do
    delete_stack "ku-walk-prod-redirect-$((i+1))" "${dns[@]}"
  done
  delete_stack "$primary_stack" "${dns[@]}"
  if [[ -n "$bucket" ]]; then
    [[ "$bucket" == "$web_stack"-* ]] || return 1
    aws "${edge[@]}" s3 rm "s3://$bucket/" --recursive --only-show-errors
  fi
  delete_stack "$web_stack" "${edge[@]}"
  local messages
  messages=$(optional_output "$chat_stack" ChatMessagesTableName "${seoul[@]}")
  if [[ -n "$artifacts" ]]; then
    [[ "$artifacts" == "$bootstrap_stack"-* ]] || return 1
    delete_stack "$chat_stack" "${seoul[@]}"
  else
    delete_stack "$chat_stack" "${seoul[@]}"
  fi
  if [[ -n "$messages" ]]; then
    aws "${seoul[@]}" dynamodb update-table --table-name "$messages" --no-deletion-protection-enabled >/dev/null
    aws "${seoul[@]}" dynamodb wait table-exists --table-name "$messages"
    aws "${seoul[@]}" dynamodb delete-table --table-name "$messages" >/dev/null
    aws "${seoul[@]}" dynamodb wait table-not-exists --table-name "$messages"
  fi
  if [[ -n "$secret" ]]; then
    aws "${seoul[@]}" secretsmanager delete-secret --secret-id "$secret" --recovery-window-in-days 7 >/dev/null
  fi
  if [[ -n "$artifacts" ]]; then aws "${seoul[@]}" s3 rm "s3://$artifacts/" --recursive --only-show-errors; fi
  delete_stack "$bootstrap_stack" "${seoul[@]}"
}

case "${1:-}" in
  deploy) assert_accounts; publish ;;
  delete)
    [[ "${2:-}" == --purge-data ]] || { echo 'Permanent deletion requires --purge-data' >&2; exit 2; }
    assert_accounts
    purge
    ;;
  *) echo 'Usage: production.sh deploy | delete --purge-data' >&2; exit 2 ;;
esac
