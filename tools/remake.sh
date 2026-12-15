#!/usr/bin/env bash
# Remake (PLAN.md): build, voice, check, render and verify one video,
# then copy it into final-videos/.
# Usage: tools/remake.sh <slug> [voice|check|render|all]   (default: all)
set -uo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SLUG="$1"; STEP="${2:-all}"
P="$ROOT/videos/$SLUG"
X="npx --yes explainroo"
python3 "$ROOT/tools/build.py" "$SLUG" >/dev/null || exit 1
cd "$P" || exit 1
mkdir -p out
if [[ "$STEP" == voice || "$STEP" == all ]]; then
  $X voice . > out/voice.log 2>&1 || { tail -20 out/voice.log; exit 1; }
  grep -vE "^\s*$" out/voice.log | tail -12
fi
if [[ "$STEP" == check || "$STEP" == render || "$STEP" == all ]]; then
  $X check . > out/check.log 2>&1
  grep -E "^(ERROR|WARN)" out/check.log; tail -2 out/check.log
  $X sheet . > out/sheet.log 2>&1 || tail -3 out/sheet.log
fi
if [[ "$STEP" == render || "$STEP" == all ]]; then
  $X render . > out/render.log 2>&1 || { tail -8 out/render.log; exit 1; }
  $X verify . > out/verify.log 2>&1
  tail -5 out/verify.log
  python3 "$ROOT/tools/finalcollect.py" "$SLUG"
fi
