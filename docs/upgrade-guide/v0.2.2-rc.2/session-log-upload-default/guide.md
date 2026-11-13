---
kind: upgrade-guide
description: Session-log upload to the official DeepSeek API defaults to off.
---

# Session-log upload is off by default

English | [中文](guide.zh.md)

## Change

Session-log upload to the official DeepSeek API previously defaulted to on. Profiles that inherit the default now leave uploads off. Profiles with an explicit choice keep it.

## Migration

1. To continue uploading, turn on **Upload Session Log when using the official model API** in **Settings → General** for the affected profile. For a profile without a settings UI, set `config.enabled: true` on the `session-log-deepseek` row in its `cordis.patch.yml`.
2. Reopen Settings and verify that the switch is on.
