---
kind: upgrade-guide
description: 随附配置不再提供 DeepSeek 账号登录或基于账号的模型路由。
---

# DeepSeek 账号登录

[English](guide.md) | 中文

## 变更

随附配置不再挂载 DeepSeek 账号服务和 `deepseek-account` 模型提供方。Web 移除了账号设置和登录入口。Desktop 欢迎页提供 API Key 配置入口，Desktop 移除了内嵌的用量与充值页面。随附配置中的模型请求不再使用已保存的账号授权。

## 迁移

1. 在“设置 → 模型”中配置提供方的 API Key，或在启动 Harness 的环境中设置 `DEEPSEEK_API_KEY`。
2. 从使用 API Key 的提供方选择模型。如果 SDK 或覆盖配置显式选择了 `deepseek-account`，改用 `deepseek-official` 并选择该提供方列出的模型。
3. 删除仅用于修改原内置条目 `deepseek-account`、`llm-deepseek-account`、`ui-settings-account` 或 `ui-account-notifications` 的自定义补丁。
4. 启动会话并发送一条消息，确认所选提供方接受该密钥。
