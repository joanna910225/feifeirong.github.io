---
title: Quota Fleet
lang: zh
role: 创建者 / 维护者
period: "2026.12 - 至今"
stack: [TypeScript, Python, Orca Plugin, Multi-Agent Workflow]
summary: "一个开源的 Orca 插件与跨工具编排 Skill：零 Token 实时监控多渠道订阅额度与时间流速比，自动发现可用模型与推理强度，并在多智能体工作流中按折叠优先与跨池卸载动态路由任务。"
order: 5
currentEmployer: false
featured: true
status: active
url: https://github.com/joanna910225/quota-fleet
---
## 我做了什么

- 零 Token 本地采集 Codex、Antigravity（Gemini 与 Claude/3P 双独立子池）和 OpenCode 2 的实时剩余额度与重置时间，在 Orca 状态栏胶囊与无进度条极简面板（`⌘⇧Y`）中展示，并将可点击的 `[主力/标准/惜用]` 容量档位作为全链路单一事实源。
- 实时扫描各渠道可用模型目录及单模型支持的推理强度（efforts），并按时间流速比（`Pace = 剩余额度占比 / 剩余时间占比`）识别 `HAMMER ≥2.0× 猛用` 与 `CONSERVE <0.85× 省用`，提前在 5h 窗口降档刹车。
- 以单循环折叠优先的 `quota-aware-orchestrator` Skill 复用 `probe-fleet.py`：共享热上下文默认留在单一主循环（先降 effort 再考虑派活），仅对跨池卸载、上下文隔离、真正并行与 ≤2 轮跨族终审 4 类例外越过折叠门控，并以 `routing-cases.json` 黄金回归评测兜底。
- 完全复用官方本地 CLI 状态，不读取或落盘任何 API Key，配置与缓存均隔离在仓库外的 `~/.config/quota-fleet` 与 `~/.cache/quota-fleet`。

目标是让多智能体工作流可预期、不盲烧额度：单循环优先折叠，临期 HAMMER 余量优先抢收，稀缺渠道严守保底线并仅用于 ≤2 轮终审，在波次之间按水位线与流速动态降档或改道。
