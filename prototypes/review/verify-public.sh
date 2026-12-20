#!/usr/bin/env bash
# Check the deployed bytes without relying on cookies or a Sites checkout.
set -euo pipefail
cd "$(dirname "$0")"
site=https://ritmo-2027-maquetas.founderz-6886.chatgpt.site
while read -r expected file; do
  path=${file#./}
  digest=$(curl -q --fail --silent --show-error --compressed --max-time 40 --retry 1 \
    "$site/${path%index.html}" | sha256sum)
  if [[ ${digest%% *} != "$expected" ]]; then
    printf 'Checksum mismatch for %s\n' "$path" >&2
    exit 1
  fi
  printf 'OK  %s\n' "$path"
done < checksums.sha256
