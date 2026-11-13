#!/usr/bin/env bash
# Run from a clean checkout of the synced source.
set -euo pipefail

patch=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)/remove-account-login.patch

# An exact reverse match means the checkout already contains the removals.
if git apply --reverse --check "$patch" 2>/dev/null; then
  echo 'Account and telemetry removals are already present.'
else
  git apply --3way --index "$patch"
fi
