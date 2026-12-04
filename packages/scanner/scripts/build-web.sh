#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."
target_dir="${CARGO_TARGET_DIR:-target}"
RUSTFLAGS="${RUSTFLAGS:-} -C link-arg=--max-memory=67108864" \
  cargo build --lib --locked -j 2 --target wasm32-unknown-unknown --profile web
wasm="$target_dir/wasm32-unknown-unknown/web/diq_scanner.wasm"
raw="$(wc -c < "$wasm")"
compressed="$(gzip -n -9c "$wasm" | wc -c)"
printf 'Wasm: %s bytes raw, %s bytes gzip -9\n' "$raw" "$compressed"
if (( raw > 786432 || compressed > 327680 )); then
  printf 'Wasm exceeded the 768 KiB raw or 320 KiB gzip budget.\n' >&2
  exit 1
fi

output="$target_dir/web"
mkdir -p "$output"
install -m 644 web/index.html web/scanner.css web/scanner.js web/local-inputs.js web/scan-worker.js "$output/"
install -m 644 "$wasm" "$output/diq_scanner.wasm"
