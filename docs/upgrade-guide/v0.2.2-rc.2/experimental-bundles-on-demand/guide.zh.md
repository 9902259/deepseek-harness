---
kind: upgrade-guide
description: 实验性组合包需要单独安装。
---

# 按需安装实验性组合包

[English](guide.md) | 中文

## 变更

新安装的 CLI 和 Desktop 仅在用户向 profile 安装实验性组合包时下载它们。如果现有 profile 选中了此前随附的插件，升级后可能会报告该插件缺失。

## 迁移

1. 打开“设置 → 插件”，为受影响的 profile 安装缺失的组合包。对于 CLI profile，使用已安装的 Harness 版本运行 `dsh plugin --profile <name> add <package>@<dsh-version>`。
2. 检查组合包是否已在 profile 中启用。如果提示需要重启，请重启该 profile。
