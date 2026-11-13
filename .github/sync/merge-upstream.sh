#!/usr/bin/env bash
# Merge upstream source into a clean checkout of the fork's master.
set -euo pipefail

sync_dir=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)
git fetch --no-tags "${1:?Expected upstream repository URL}" refs/heads/master
if git merge-base --is-ancestor FETCH_HEAD HEAD; then
  echo 'Fork master already contains upstream master.'
  exit 0
fi

git -c user.name='github-actions[bot]' \
  -c user.email='41898282+github-actions[bot]@users.noreply.github.com' \
  merge --no-ff --no-commit FETCH_HEAD
# The fork maintains its workflow files, which need workflow-write access to change.
git restore --source=HEAD --staged --worktree -- .github/workflows
git diff --cached --check
git -c user.name='github-actions[bot]' \
  -c user.email='41898282+github-actions[bot]@users.noreply.github.com' \
  commit -m 'Sync upstream DeepSeek Harness features'
if ! bash "$sync_dir/apply-removals.sh"; then
  git diff --name-only --diff-filter=U >&2
  exit 1
fi
git diff --cached --check
git restore --source=HEAD --staged --worktree -- .
git push origin HEAD:refs/heads/master
