#!/usr/bin/env bash
# Builds the site and uploads it to the Homedroid phone (~/www).
# Only the files this site owns are replaced; other projects' folders
# (e.g. ~/www/swaar) are left alone.
set -euo pipefail
HOST=192.168.1.41
PORT=8022
KEY=~/.ssh/homedroid_deploy
SSH="ssh -i $KEY -p $PORT -o BatchMode=yes"

cd "$(dirname "$0")"
npm run build

# One-time backup of whatever index.html was there before this site.
$SSH $HOST 'cd ~/www && [ -e index.html.original ] || { [ -e index.html ] && cp index.html index.html.original; } || true'

# Remove this site's previous output (hashed assets would pile up otherwise).
$SSH $HOST 'cd ~/www && rm -rf _next blog projects index.html index.txt 404 404.html _not-found __next.*.txt logo.png og-logo.png icon.png apple-icon.png'

scp -i $KEY -P $PORT -o BatchMode=yes -r out/. $HOST:www/
echo "Deployed: https://wedev.dpdns.org/"
