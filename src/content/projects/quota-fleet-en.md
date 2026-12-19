---
title: Quota Fleet
lang: en
role: Creator / Maintainer
period: "2026.12 - present"
stack: [TypeScript, Python, Orca Plugin, Multi-Agent Workflows]
summary: "An open-source Orca plugin and cross-agent skill for zero-token live subscription quota monitoring, model and reasoning-effort discovery, and watermark-based multi-agent routing."
order: 5
currentEmployer: false
featured: true
status: active
url: https://github.com/joanna910225/quota-fleet
---
## What I built and maintain

- Zero-token local telemetry across Codex, Antigravity (dual Gemini and Claude/3P sub-pools), and OpenCode 2, surfaced in an Orca status-bar pill and compact sidebar panel.
- Live model catalog and per-model reasoning-effort discovery so prompts and orchestrators never rely on hardcoded, stale model IDs.
- Shared `probe-fleet.py` engine and `quota-aware-orchestrator` skill with capacity tiers (`abundant`, `standard`, `scarce`), near-reset window harvesting, reserve floors, and 429 cooldown circuit breakers.
- Out-of-repo local state and official CLI probes that inspect remaining windows without reading or storing API keys.

The goal is to keep multi-agent coding sessions predictable: spend expiring headroom deliberately, protect scarce interactive quota, and adapt routing between waves automatically.
