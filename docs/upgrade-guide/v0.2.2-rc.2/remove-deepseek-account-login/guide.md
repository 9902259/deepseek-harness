---
kind: upgrade-guide
description: Shipped profiles no longer offer DeepSeek account sign-in or an account-backed model route.
---

# DeepSeek account sign-in

English | [中文](guide.zh.md)

## Change

Shipped profiles no longer mount the DeepSeek account service or the `deepseek-account` model provider. Web removes the Account settings and sign-in controls. Desktop Welcome offers API-key setup, and Desktop no longer embeds account usage and top-up pages. Existing account grants do not authenticate model requests in a shipped profile.

## Migration

1. Configure a provider API key in Settings → Models, or set `DEEPSEEK_API_KEY` in the environment used to start Harness.
2. Select a model from the API-key provider. For an SDK or overlay that explicitly selects provider `deepseek-account`, use `deepseek-official` and a model listed by that provider.
3. Remove custom patch entries that only modify the former built-in rows `deepseek-account`, `llm-deepseek-account`, `ui-settings-account`, or `ui-account-notifications`.
4. Start a session and send a message to confirm the selected provider accepts the key.
