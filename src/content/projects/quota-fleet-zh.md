---
title: Quota Fleet
lang: zh
role: 创建者 / 维护者
period: "2026.12 - 至今"
stack: [TypeScript, Python, Orca Plugin, Multi-Agent Workflow]
summary: "一个开源的 Orca 插件与跨工具编排 Skill：零 Token 实时监控多渠道订阅额度、自动发现可用模型与推理强度，并在多智能体协作中按水位线动态路由任务。"
order: 5
currentEmployer: false
featured: true
status: active
url: https://github.com/joanna910225/quota-fleet
---
## 我做了什么

- 零 Token 本地采集 Codex、Antigravity（Gemini 与 Claude/3P 双独立子池）和 OpenCode 2 的实时剩余百分比与重置时间，在 Orca 状态栏胶囊与极简侧边栏中集中展示。
- 自动扫描各渠道可用模型目录及单模型支持的推理强度（efforts），避免在提示词或脚本里硬编码过期的模型名。
- 共用 `probe-fleet.py` 探测引擎与 `quota-aware-orchestrator` Skill，支持容量档位（主力 / 标准 / 惜用）、临期窗口优先消耗、保底留存线与 429 熔断冷却。
- 完全复用官方本地 CLI 状态，不读取或落盘任何 API Key，配置与缓存均隔离在仓库外。

目标是让多智能体并行开发可预期、不盲烧额度：临近重置的余量优先利用，稀缺渠道留给关键裁决与交互对话，并在波次之间动态降级或改道。
