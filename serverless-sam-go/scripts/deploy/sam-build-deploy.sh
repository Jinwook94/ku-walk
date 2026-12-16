#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/../.."
stage=dev
region="${AWS_REGION:-ap-northeast-2}"
profile="${AWS_PROFILE:-}"
origins="${CHAT_ORIGINS:-}"
dry_run=false

while (($#)); do
  case "$1" in
    --stage) stage="${2:?missing stage}"; shift 2 ;;
    --region) region="${2:?missing region}"; shift 2 ;;
    --profile) profile="${2:?missing profile}"; shift 2 ;;
    --origins) origins="${2:?missing origins}"; shift 2 ;;
    --dry-run) dry_run=true; shift ;;
    --help|-h)
      printf '%s\n' 'Usage: sam-build-deploy.sh [--stage dev|prod] [--region REGION] [--profile PROFILE] [--origins URL,URL] [--dry-run]'
      exit 0 ;;
    *) printf 'Unknown argument %s\n' "$1" >&2; exit 2 ;;
  esac
done

case "$stage" in
  dev|prod) ;;
  *) printf 'Stage must be dev or prod\n' >&2; exit 2 ;;
esac

if [[ "$dry_run" == false ]]; then
  origin_pattern='^https?://[A-Za-z0-9.-]+(:[0-9]+)?(,https?://[A-Za-z0-9.-]+(:[0-9]+)?)*$'
  if [[ ! "$origins" =~ $origin_pattern ]]; then
    printf 'Set CHAT_ORIGINS to comma-separated browser origins without paths or trailing slashes\n' >&2
    exit 2
  fi
fi

make check
make build AWS_REGION="$region"
if [[ "$dry_run" == true ]]; then
  printf 'SAM dry run complete\n'
  exit 0
fi

stack="ku-walk-chat-$stage"
deployment_stack="$stack-deployment"
aws_args=(--region "$region")
if [[ -n "$profile" ]]; then
  aws_args+=(--profile "$profile")
fi

stack_output() {
  aws cloudformation describe-stacks "${aws_args[@]}" --stack-name "$deployment_stack" \
    --query "Stacks[0].Outputs[?OutputKey=='$1'].OutputValue | [0]" --output text
}

# The API Gateway account setting is shared by WebSocket and REST APIs in this region.
logs_role="$(aws apigateway get-account "${aws_args[@]}" --query cloudwatchRoleArn --output text)"
owned_role="$(stack_output ApiLoggingRoleArn 2>/dev/null || true)"
# API Gateway can keep the ARN after CloudFormation deletes the IAM role.
if [[ -n "$logs_role" && "$logs_role" != None && "$logs_role" != "$owned_role" ]]; then
  if ! role_result="$(aws iam get-role "${aws_args[@]}" --role-name "${logs_role##*/}" 2>&1)"; then
    if [[ "$role_result" != *NoSuchEntity* ]]; then printf '%s\n' "$role_result" >&2; exit 1; fi
    logs_role=None
  fi
fi
manage_logs_role=false
if [[ -z "$logs_role" || "$logs_role" == None || "$logs_role" == "$owned_role" ]]; then
  manage_logs_role=true
elif [[ -n "$owned_role" && "$owned_role" != None ]]; then
  printf 'The API Gateway logging role changed outside this deployment. Review its ownership before updating.\n' >&2
  exit 1
fi

sam deploy "${aws_args[@]}" --template-file stacks/deployment.yaml \
  --stack-name "$deployment_stack" --capabilities CAPABILITY_IAM \
  --parameter-overrides "Stage=$stage" "ManageLogsRole=$manage_logs_role" \
  --tags Application=ku-walk "Stage=$stage" --no-confirm-changeset --no-fail-on-empty-changeset

bucket="$(stack_output ArtifactBucketName)"
secret="$(stack_output GuestSecretArn)"
if [[ -z "$bucket" || "$bucket" == None || -z "$secret" || "$secret" == None ]]; then
  printf 'Missing deployment artifact bucket or guest signing secret\n' >&2
  exit 1
fi

sam deploy "${aws_args[@]}" --template-file .aws-sam/build/template.yaml \
  --stack-name "$stack" --s3-bucket "$bucket" --s3-prefix sam \
  --capabilities CAPABILITY_IAM --no-confirm-changeset --no-fail-on-empty-changeset \
  --tags Application=ku-walk "Stage=$stage" \
  --parameter-overrides "Stage=$stage" "AllowedOrigins=$origins" "GuestSecretArn=$secret"

endpoint="$(aws cloudformation describe-stacks "${aws_args[@]}" --stack-name "$stack" \
  --query "Stacks[0].Outputs[?OutputKey=='WebSocketUrl'].OutputValue | [0]" --output text)"
if [[ -z "$endpoint" || "$endpoint" == None ]]; then
  printf 'Missing deployed WebSocket URL\n' >&2
  exit 1
fi
printf 'VITE_CHAT_WS_URL=%s\n' "$endpoint"
