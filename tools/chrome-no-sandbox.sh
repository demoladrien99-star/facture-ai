#!/usr/bin/env bash
# Chrome wrapper for motionmaxxing (and other CDP tools) in containers that run as root:
# Chrome refuses to start as root without --no-sandbox. Point CHROME_PATH at this file.
# Uses $CHROME_REAL, else the first Playwright Chromium under /opt/pw-browsers, else google-chrome/chromium.
set -e
BIN="${CHROME_REAL:-}"
[ -z "$BIN" ] && BIN="$(ls -d /opt/pw-browsers/chromium-*/chrome-linux*/chrome 2>/dev/null | head -1)"
[ -z "$BIN" ] && BIN="$(command -v google-chrome || command -v chromium || true)"
[ -z "$BIN" ] && { echo "chrome-no-sandbox: no Chrome found (set CHROME_REAL)" >&2; exit 1; }
exec "$BIN" --no-sandbox "$@"
