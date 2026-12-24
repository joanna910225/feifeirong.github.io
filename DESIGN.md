# DESIGN.md — feifeirong.com

Locked visual and copywriting contract for Feifei Rong's personal website.

## Aesthetic

**Swiss Architectural Grid** — a Müller-Brockmann style exposed `1px` structural frame: masthead cells, ruled ledger rows, a `5:7` hero split and a `7:5` notes/news split. High-contrast typographic hierarchy, rational alignment, generous whitespace and zero drop-shadow card walls. Every surface is bounded by `1px` rules, never floating cards.

- Mechanism: Helvetica Neue / Inter with PingFang SC for CJK; SFMono / Menlo only as the label and data face.
- Motion: colour and transform only, short durations, with a `prefers-reduced-motion` fallback. Never `transition: all`.
- Themes: Light is the default ("Warm Draft Paper + Carbon Ink + Signal Vermilion"). Dark ("Carbon Ink + Warm Paper Ink + Luminous Vermilion") follows the OS preference or an explicit toggle, resolved before first paint.

## Dual-Theme Token Contract

All colour and font tokens live in `src/styles/global.css` inside `:root` (light default) and `:root[data-theme='dark']` (dark). No literal `#hex` or `rgb()` values are allowed outside those token blocks.

| Token | Light (`:root`) | Dark (`:root[data-theme='dark']`) |
| --- | --- | --- |
| `--bg` | `#FAF9F5` | `#101114` |
| `--surface` | `#FFFFFF` | `#16181D` |
| `--surface-soft` | `#F2F0E9` | `#1D2026` |
| `--line` | `#D8D5CC` | `#2A2E37` |
| `--line-strong` | `#141517` | `#E6E4DD` |
| `--text` | `#141517` | `#F0EEE8` |
| `--text-muted` | `#4E5157` | `#A4A9B4` |
| `--text-faint` | `#666A70` | `#878D99` |
| `--accent` | `#D9381E` | `#EE563B` |
| `--accent-strong` | `#B52B14` | `#FF7259` |
| `--warm` | `#8A5A1E` | `#D8A657` |
| `--on-accent` | `#FFFFFF` | `#101114` |
| `--chip-bg` | `#EFECE4` | `#1E2129` |
| `--chip-text` | `#3E4147` | `#B4B9C4` |
| `--pill-bg` | `#FBEAE6` | `#291816` |
| `--pill-border` | `#E6B5AA` | `#5E2B23` |
| `--prose-text` | `#24262A` | `#D5D8E0` |
| `--code-bg` | `#F3F1EB` | `#0C0D10` |
| `--code-inline-bg` | `#EAE7DF` | `#1F232B` |

## Hard Rules

1. **Full-color human photography, always.** Every portrait of Feifei (`src/assets/portrait.jpg`, rendered through Astro `<Picture>`) stays in natural full color. `--portrait-filter` is locked to `none`; `grayscale()` and desaturation filters are forbidden.
2. **Plain, natural copywriting (`taste-copywriting`).** Crisp everyday labels in Chinese and English. No industrial roleplay jargon (`工程规格总表`, `查看工程规格`, `检视系统`, `SPEC-01`, `SHEET 01`, `REV. 2026`, `Engineering specification ledger`).
3. **Positioning wording boundary.** Never write `AI Agents`, `RAG`, or `Agent Framework` in positioning copy, project frontmatter, i18n JSON, or `resume.ts`. Use `Agent Workflows` / `Agent 工作流` and `Retrieval` / `向量检索`.
4. **Hallmark CSS floor.**
   - Zero literal colours or fonts outside the token block.
   - Never `transition: all`.
   - `overflow-x: clip` on both `html` and `body`.
   - `:lang(zh)` carries zero negative letter-spacing.
   - `12px` (`0.75rem`) is the minimum type size.
   - Every interactive element has a visible instant `:focus-visible` state.
   - Every animation respects `prefers-reduced-motion: reduce`.
   - Image-bearing grid tracks use `minmax(0, 1fr)`; display headings use `overflow-wrap: break-word`.
5. **Production routes stay intact.** `site: 'https://feifeirong.com'` (`public/CNAME`), `withBase()`, `localePath()`, canonical / hreflang / OpenGraph meta tags, `/news-fragments/[locale]/[slug].json.ts` lazy loading, `/blog` category filters, reading time and prev/next navigation remain unchanged in behaviour.

## Page Composition

- **Masthead:** `FEIFEI RONG / 戎菲菲` brand cell with `SHANGHAI · AI ENGINEER` sub-line; navigation `Home · Projects · Notes · News · About` (`首页 · 项目 · 札记 · 新闻 · 关于`) with a `2px` vermilion active rule; tools cell with language switcher, theme toggle and `GitHub ↗`.
- **Homepage:** `5:7` hero (headline, factual scope, full-color framed portrait identity, vermilion primary CTA, `<SystemDiagrams />`) → `Selected projects` expandable ledger → `7:5` split of `Latest notes` rows and the `AI news desk` build-time summary.
- **Inner pages:** bounded `1px` frames and ruled sections; blog and news keep their interactive filters, lazy-loading briefings and adaptive tables; About keeps a sticky full-color portrait rail beside ruled Summary, Skills, Experience and Education sections.
- **Footer:** colophon bar with `© {year} Feifei Rong`, email, `GitHub ↗`, `LinkedIn ↗` and the build line.
