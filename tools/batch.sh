#!/usr/bin/env bash
# Voice and check several remake videos, three at a time.
# Usage: tools/batch.sh <step> <slug> [<slug> ...]   step: vc (voice+check) or render
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
STEP="$1"; shift
run() {
  local s="$1"
  if [[ "$STEP" == vc ]]; then
    "$ROOT/tools/remake.sh" "$s" voice > "$ROOT/videos/$s/out.batch.log" 2>&1 && \
    "$ROOT/tools/remake.sh" "$s" check >> "$ROOT/videos/$s/out.batch.log" 2>&1
  else
    "$ROOT/tools/remake.sh" "$s" render > "$ROOT/videos/$s/out.batch.log" 2>&1
  fi
  echo "== $s"; cat "$ROOT/videos/$s/out.batch.log"
}
export -f run; export ROOT STEP
printf '%s\n' "$@" | xargs -P 3 -I{} bash -c 'run {}'
