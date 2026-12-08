#!/usr/bin/env bash
# Uploads this home page to the Homedroid phone (~/www/index.html).
set -euo pipefail
HOST=192.168.1.41
PORT=8022
KEY=~/.ssh/homedroid_deploy
SSH="ssh -i $KEY -p $PORT -o BatchMode=yes"

cd "$(dirname "$0")"
# Keep a one-time backup of whatever was there before the first deploy.
$SSH $HOST 'cd ~/www && [ -e index.html.original ] || { [ -e index.html ] && cp index.html index.html.original; } || true'
scp -i $KEY -P $PORT -o BatchMode=yes index.html $HOST:www/index.html
echo "Deployed: https://wedev.dpdns.org/"
