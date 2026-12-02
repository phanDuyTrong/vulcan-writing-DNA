#!/usr/bin/env bash
# Serve this folder over http and open the gallery (needed for "Export all images").
cd "$(dirname "$0")" || exit 1
PORT=8765
URL="http://localhost:$PORT"
( sleep 1.5; if command -v open >/dev/null 2>&1; then open "$URL"; elif command -v xdg-open >/dev/null 2>&1; then xdg-open "$URL"; fi ) &
echo "Serving $(pwd) at $URL  (Ctrl+C to stop)"
if command -v python3 >/dev/null 2>&1; then
  python3 -m http.server "$PORT"
else
  npx --yes serve -l "$PORT" .
fi
