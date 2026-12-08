#!/usr/bin/env bash
# Usage: scripts/gen-image.sh <out.jpg> <aspect_ratio> <area> "<prompt>"
# Uses the latest MiniMax image model (MiniMax-H3-Image). Key read from .env.local.
set -euo pipefail
cd "$(dirname "$0")/.."
set -a; . ./.env.local; set +a
OUT="$1"; AR="$2"; AREA="$3"; PROMPT="$4"
REQ=$(python -c 'import json,sys; print(json.dumps({"model":"MiniMax-H3-Image","prompt":sys.argv[1],"aspect_ratio":sys.argv[2],"area":sys.argv[3],"n":1,"output_format":"jpeg","response_format":"url"}))' "$PROMPT" "$AR" "$AREA")
RESP=$(curl -sS -m 600 -X POST "$MINIMAX_API_BASE/v1/images/generations" -H "Authorization: Bearer $MINIMAX_API_KEY" -H "Content-Type: application/json" --data "$REQ")
URL=$(python -c 'import json,sys; d=json.loads(sys.argv[1]); x=(d.get("data") or [{}])[0]; print(x.get("url") or ""); sys.exit(0 if x.get("url") else 1)' "$RESP") || { echo "FAILED: $RESP" | head -c 600; exit 1; }
mkdir -p "$(dirname "$OUT")"; curl -sS -m 180 -L "$URL" -o "$OUT"; echo "saved $OUT"
