#!/usr/bin/env bash
# Build, voice, check, render and verify one Margin & Model video.
# Usage: tools/make.sh <slug> [voice|render|all]   (default: all)
set -uo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SLUG="$1"; STEP="${2:-all}"
P="$ROOT/videos/$SLUG"
X="npx --yes explainroo"
python3 "$ROOT/tools/build.py" "$SLUG" >/dev/null || exit 1
cd "$P" || exit 1
mkdir -p out
if [[ "$STEP" == voice || "$STEP" == all ]]; then
  $X voice . 2>&1 | grep -E "^(hook|[a-z]+ +[0-9.]+ s of|total|WARN)|rror" | tee out/voice.log
fi
if [[ "$STEP" == render || "$STEP" == all ]]; then
  $X check . > out/check.log 2>&1
  grep -E "^(ERROR|WARN|HINT)" out/check.log | grep -v "low contrast\|closer than 38px\|caption band (y 13" ; tail -1 out/check.log
  $X sheet . >/dev/null 2>&1
  $X render . > out/render.log 2>&1 || { tail -5 out/render.log; exit 1; }
  $X verify . > out/verify.log 2>&1
  tail -4 out/verify.log
  cp out/video.mp4 "$ROOT/videos/$SLUG.mp4"
  cp out/video.cover.jpg "$ROOT/videos/$SLUG.cover.jpg"
  cp out/sheet.jpg "$ROOT/videos/$SLUG.sheet.jpg" 2>/dev/null || true
fi
