#!/usr/bin/env bash
# Build the site and publish dist/ to the Apache VM.
# Needs .env.deploy (git-ignored) with:  DEPLOY_TARGET=deploy@<vm-address>
set -euo pipefail
cd "$(dirname "$0")"
[ -f .env.deploy ] || { echo "Missing .env.deploy (DEPLOY_TARGET=deploy@<vm-address>)" >&2; exit 1; }
# shellcheck disable=SC1091
source .env.deploy
: "${DEPLOY_TARGET:?DEPLOY_TARGET not set in .env.deploy}"

npm run build
echo "CSP script hash for Apache: $(npm run -s csp-hash)"
rsync -rlptvz --delete --chmod=D755,F644 dist/ "${DEPLOY_TARGET}:/var/www/portfolio/"
echo "Deployed to ${DEPLOY_TARGET}"
