---
title: Quota Fleet
lang: en
role: Creator / Maintainer
period: "2026.12 - present"
stack: [TypeScript, Python, Orca Plugin, Multi-Agent Workflows]
summary: "An open-source Orca plugin and cross-agent skill for zero-token live subscription quota monitoring, model and reasoning-effort discovery, burn-pace sensing, and fold-first multi-agent routing."
order: 5
currentEmployer: false
featured: true
status: active
url: https://github.com/joanna910225/quota-fleet
---
## What I built and maintain

- Zero-token local telemetry across Codex, Antigravity (independent Gemini and Claude/3P sub-pools), and OpenCode 2, surfaced in an Orca status-bar pill and a bar-free `⌘⇧Y` panel whose clickable `[Abundant/Standard/Scarce]` tiers act as the single source of truth.
- Live model catalog and per-model reasoning-effort (`efforts`) discovery, plus time-elapsed burn pacing (`Pace = remaining quota share / remaining time share`) that flags `HAMMER ≥2.0×` surplus harvesting and `CONSERVE <0.85×` early 5h rate-limit braking.
- Fold-first single-loop triage in the `quota-aware-orchestrator` skill: shared hot-context work stays in one main loop (stepping down effort before spawning workers), crossing the fold gate only for 4 exceptions — cross-pool offload, context isolation, true parallelism, and ≤2-round cross-family review — backed by `routing-cases.json` golden regression evals.
- Official local CLI state reuse with zero API-key reading or storage, and out-of-repo configuration and cache isolation under `~/.config/quota-fleet` and `~/.cache/quota-fleet`.

The goal is to keep multi-agent workflows predictable: fold shared context into one loop first, harvest expiring HAMMER headroom, protect scarce pools for ≤2-round tie-breakers, and adapt effort or routing between waves by watermark and burn pace.
