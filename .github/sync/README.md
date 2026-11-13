# Apply removals after feature sync

**Sync upstream features** merges DeepSeek's upstream `master` into the fork's `master` daily at 03:23 UTC and on manual dispatch. The merge keeps the fork's workflow definitions. A conflict in the source merge or the fork patch stops the run before it pushes.

The sync dispatches **Apply removals after feature sync** after the merge. That workflow also runs on ordinary pushes to `master`, supports manual dispatch there, and can be called by other workflows with `contents: write`. It applies the account and telemetry changes, moves experimental bundles to on-demand installation, and defaults session-log upload to off.

Use `master-no-account` for the validated result. Each publication preserves the previous published commit and records the synced `master` commit in its history. A patch conflict or failed check leaves the published branch at its last successful commit. A successful run for the same source is safe to repeat.

The patch captures the removal across manifests, profiles, Desktop and Web code, documentation, and tests. When upstream changes overlap it, resolve the patch against the synced source and rerun the workflow. Keep the workflow and patch on the fork’s `master` when syncing.

## DeepSeek Official plugin index

After `master-no-account` is published, enable **Custom plugin indexes** under **Plugins → Experimental plugins** and add the [DeepSeek Official index](https://raw.githubusercontent.com/9902259/deepseek-harness/master-no-account/website/public/plugin-index/index.json) in **Discover → Index sources**. The index lists public DeepSeek Harness bundles published on npm.

From the repository root, run `pnpm exec tsx scripts/official-plugin-market.ts` to refresh the index. Include the generated files under `website/public/plugin-index/` in the fork patch. The sync workflow checks the published index against the synced bundle manifests.
