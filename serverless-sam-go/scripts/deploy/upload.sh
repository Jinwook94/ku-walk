#!/usr/bin/env bash
set -euo pipefail
build=${1:?build directory required}
bucket=${2:?bucket required}
shift 2
edge=("$@")
[[ -f "$build/index.html" && "$bucket" == ku-walk-prod-web-* ]]
# Publish all referenced files first. Old hashed chunks can still be in use by open clients.
for archive in ku-shops ku-world gpu-textures; do
  aws "${edge[@]}" s3 sync "$build/$archive/" "s3://$bucket/$archive/" \
    --exclude '*' --include '*.bin' --cache-control 'public,max-age=31536000,immutable' --only-show-errors
done
aws "${edge[@]}" s3 sync "$build/" "s3://$bucket/" \
  --exclude index.html --exclude 'ku-shops/*' --exclude 'ku-world/*' --exclude 'gpu-textures/*' --only-show-errors
for archive in ku-shops ku-world gpu-textures; do
  aws "${edge[@]}" s3 cp "$build/$archive/index.json" "s3://$bucket/$archive/index.json" \
    --content-type application/json --cache-control no-cache --only-show-errors
done
aws "${edge[@]}" s3 cp "$build/index.html" "s3://$bucket/index.html" \
  --content-type 'text/html; charset=utf-8' --cache-control no-cache --only-show-errors
