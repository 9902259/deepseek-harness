---
kind: upgrade-guide
description: 向 DeepSeek 官方 API 上传会话日志的默认设置改为关闭。
---

# 默认关闭会话日志上传

[English](guide.md) | 中文

## 变更

向 DeepSeek 官方 API 上传会话日志原本默认开启。沿用默认值的 profile 现在默认关闭上传。明确配置过此选项的 profile 保留原设置。

## 迁移

1. 如需继续上传，请在相应 profile 的**设置 → 通用**中开启**在使用官方模型 API 时上传 Session Log**。如果 profile 没有设置界面，请在其 `cordis.patch.yml` 中为 `session-log-deepseek` 行设置 `config.enabled: true`。
2. 重新打开设置，确认开关已开启。
