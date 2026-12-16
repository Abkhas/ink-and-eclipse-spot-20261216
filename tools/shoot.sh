#!/usr/bin/env bash
# Render the four dossier screenshots from the game's own code in headless Chrome.
set -euo pipefail
cd "$(dirname "$0")/.."
CHROME="$HOME/.cache/ms-playwright/chromium-1148/chrome-linux/chrome"
mkdir -p screenshots
python3 -m http.server 8931 --directory game >/dev/null 2>&1 &
SERVER=$!
trap 'kill $SERVER' EXIT
sleep 1
shoot() {
  "$CHROME" --headless=new --no-sandbox --disable-gpu --hide-scrollbars \
    --window-size=1024,728 --virtual-time-budget=4000 \
    --screenshot="screenshots/$1" "http://127.0.0.1:8931/index.html?shot=$2" 2>/dev/null
  echo "$1 $(stat -c%s "screenshots/$1") bytes"
}
shoot 1-cover.png cover
shoot 2-codex.png codex
shoot 3-archive.png archive
shoot 4-second-hunt.png second
# crop the headless window padding and store as JPEG under the 256 KiB cap
python3 - <<'PY'
from PIL import Image
import os
for name in ['1-cover', '2-codex', '3-archive', '4-second-hunt']:
    im = Image.open(f'screenshots/{name}.png').convert('RGB').crop((0, 0, 1024, 640))
    im.save(f'screenshots/{name}.jpg', quality=88)
    os.remove(f'screenshots/{name}.png')
    print(name + '.jpg', os.path.getsize(f'screenshots/{name}.jpg'), 'bytes')
PY
