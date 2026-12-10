#!/usr/bin/env bash
# Render pre-deploy: apply pending migrations, then stop the deploy if any are still pending.
set -euo pipefail
cd "$(dirname "$0")/.."

# The production DB carries a "dev" row (batch -1) from a June 2026 dev push. Payload then asks
# "run migrations anyway?" and, with nobody to answer, skips every migration. Answer yes.
printf 'y\n' | bun run migrate

status="$(bun run payload migrate:status 2>&1)"
printf '%s\n' "$status"
if printf '%s\n' "$status" | LC_ALL=C grep -aEq '[0-9]{8}_[0-9]{6}_[a-z0-9_]+.*[^A-Za-z]No([^A-Za-z]|$)'; then
  printf 'migrate-deploy: migrations are still pending, stopping the deploy\n' >&2
  exit 1
fi
