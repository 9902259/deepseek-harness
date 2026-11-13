---
kind: upgrade-guide
description: Experimental bundles require a separate installation.
---

# Install experimental bundles on demand

English | [中文](guide.zh.md)

## Change

New CLI and Desktop installations fetch experimental bundles only when a user installs them into a profile. An existing profile that selected a previously bundled plugin can report it missing after an upgrade.

## Migration

1. Open Settings → Plugins and install the missing bundle for the affected profile. For a CLI profile, run `dsh plugin --profile <name> add <package>@<dsh-version>` using the installed Harness version.
2. Check that the bundle is enabled in the profile. If it reports a restart requirement, restart that profile.
