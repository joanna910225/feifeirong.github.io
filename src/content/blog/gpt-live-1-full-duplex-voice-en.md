---
title: "GPT-Live-1: Handling Pauses and Interruptions in Voice Agents"
date: 2026-09-14
lang: en
category: Engineering
tags: [openai, voice-agent, realtime, api, full-duplex]
description: "How GPT-Live-1 handles speech, pauses, and interruptions in one model while delegating complex work to a backend model."
translationKey: gpt-live-1-full-duplex-voice
draft: false
---

[Source: Build more natural voice experiences with GPT‑Live‑1 in the API](https://openai.com/index/introducing-gpt-live-1-in-the-api/)

Voice assistants already sound fairly natural, but many still handle pauses and interruptions poorly. Pause briefly and they may jump in; interrupt them and they may not stop.

GPT-Live-1 is designed to address these problems. It **processes incoming and outgoing audio in one model** and lets developers delegate deeper reasoning and tool calls to a backend model.

## Architecture

A common voice-agent stack has three stages:

<figure class="editorial-diagram">
<svg viewBox="0 0 760 148" role="img" aria-label="Cascaded voice-agent pipeline: speech-to-text feeds a language model, which feeds text-to-speech; two handoffs add latency">
<title>Cascaded voice-agent pipeline</title>
<defs>
<marker id="gl1-en-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto">
<path d="M0 0L8 4L0 8Z" fill="var(--text-muted)"></path>
</marker>
</defs>
<rect x="32" y="24" width="204" height="72" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.2"></rect>
<text x="134" y="58" text-anchor="middle" fill="var(--text)" font-family="var(--font-sans)" font-size="15" font-weight="600">Speech-to-text</text>
<text x="134" y="79" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="13">STT</text>
<rect x="278" y="24" width="204" height="72" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.2"></rect>
<text x="380" y="58" text-anchor="middle" fill="var(--text)" font-family="var(--font-sans)" font-size="15" font-weight="600">Language model</text>
<text x="380" y="79" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="13">LLM</text>
<rect x="524" y="24" width="204" height="72" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.2"></rect>
<text x="626" y="58" text-anchor="middle" fill="var(--text)" font-family="var(--font-sans)" font-size="15" font-weight="600">Text-to-speech</text>
<text x="626" y="79" text-anchor="middle" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="13">TTS</text>
<path d="M236 60H274" fill="none" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#gl1-en-arrow)"></path>
<path d="M482 60H520" fill="none" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#gl1-en-arrow)"></path>
<text x="380" y="128" text-anchor="middle" fill="var(--accent)" font-family="var(--font-mono)" font-size="13">Every handoff adds latency · two handoffs per turn</text>
</svg>
<figcaption>A cascaded stack moves audio through two separate text handoffs before it can reply.</figcaption>
</figure>

Every handoff adds latency. When a user pauses, interrupts, or changes direction, the system must also decide whether the turn is over. That is where the conversation often breaks down.

GPT-Live-1 puts the voice layer into one model:

<figure class="editorial-diagram">
<svg viewBox="0 0 760 248" role="img" aria-label="GPT-Live-1 voice layer listens, speaks and manages turns and interruptions, delegating complex tasks to a backend model for deeper reasoning and tool calls">
<title>GPT-Live-1 with a backend model</title>
<defs>
<marker id="gl2-en-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto">
<path d="M0 0L8 4L0 8Z" fill="var(--text-muted)"></path>
</marker>
</defs>
<rect x="140" y="24" width="480" height="80" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.6"></rect>
<text x="160" y="46" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="13" letter-spacing="0.08em">VOICE LAYER</text>
<text x="160" y="70" fill="var(--text)" font-family="var(--font-sans)" font-size="16" font-weight="700">GPT-Live-1</text>
<text x="160" y="92" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="13">listens · speaks · manages turns and interruptions</text>
<rect x="140" y="144" width="480" height="80" fill="var(--surface)" stroke="var(--line-strong)" stroke-width="1.2"></rect>
<text x="160" y="166" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="13" letter-spacing="0.08em">BACKEND LAYER</text>
<text x="160" y="190" fill="var(--text)" font-family="var(--font-sans)" font-size="16" font-weight="700">Backend model</text>
<text x="160" y="212" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="13">deeper reasoning · tool calls · actions</text>
<path d="M380 106V140" fill="none" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#gl2-en-arrow)"></path>
<text x="392" y="130" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="13">complex tasks</text>
</svg>
<figcaption>One voice model handles listening, speaking, turns and interruptions; a backend model handles reasoning, tools and actions.</figcaption>
</figure>

GPT-Live-1 handles listening, speaking, turns, and interruptions. A backend model handles retrieval, reasoning, coding, or actions in business systems. Complex tasks can go to GPT-6 Astra, another text model, or a third-party model.

This setup lets developers **control voice latency, backend capability, and cost separately**. The voice model does not have to perform every reasoning task itself.

## Pauses, interruptions, and silence

GPT-Live-1 processes incoming and outgoing audio together. Users can pause, interrupt, correct themselves, laugh, or give a short acknowledgment without waiting for the agent to finish. The system can also wait through a short pause instead of jumping in or narrating every background step.

A product can define **when to reply, when to wait, and when to give only a brief acknowledgment**. Language learning, interviews, and medical scheduling all depend on this timing. Natural-sounding audio alone is not enough.

Explicit turn boundaries are still available. GPT-Live-1 supports turn detection, provides ASR transcripts and response text, and supports alphanumeric recognition and keyword biasing.

Developers can use the system prompt to control tone, pace, and conversational style. GPT-Live-1 also adds more voice options across accents, dialects, and languages. Custom voices require contacting OpenAI sales and going through the eligibility and request process.

OpenAI also lists better long-session reliability and telephony support, including reservation, order, and customer-support workflows. These capabilities still need to be tested in real deployment conditions.

## Metrics from the release materials

- According to [OpenAI's evaluations](https://openai.com/index/introducing-gpt-live-1-in-the-api/), GPT-Live-1 improves Full Duplex Bench performance by **30 percentage points** over GPT-Realtime-2.1, mainly in turn-taking latency and interactive behavior.
- Paired with GPT-6 Astra at medium reasoning effort, it **ranks first** on Tau3, an end-to-end voice-agent benchmark.
- In Speak's early evaluations, interruptions during learners' thinking pauses fell by almost **80%** compared with its previous turn-based systems.
- A medical voice-product team said that moving from a cascaded architecture reduced its codebase by about **80%** and removed roughly **23,000 lines of code**.

These numbers come from OpenAI and its customers. I have not independently verified them, so I do not treat them as proven product results.

## Cost

GPT-Live-1 is available in the API. The [front-end voice layer costs](https://openai.com/index/introducing-gpt-live-1-in-the-api/) **$0.05 per minute**, or about **$3 per hour** of continuous use.

A working product still needs a backend model and an agent harness. The backend model and the number of calls add to the bill. Cost estimates should cover a complete task, not just the per-minute voice price.
