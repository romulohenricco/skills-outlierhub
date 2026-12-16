# Ads Audit Squad (v1.0.0)

Multi-platform paid advertising audit and optimization. 225+ weighted checks across 7 ad platforms with parallel agents, industry templates, and prioritized action plans.

**Origin:** Absorbed from [AgriciDaniel/claude-ads](https://github.com/AgriciDaniel/claude-ads) v1.2.0 (MIT License)

## What It Does

- **Full Multi-Platform Audit** — 6 agents run in parallel for comprehensive analysis
- **Single-Platform Deep Analysis** — Google (74 checks), Meta (46), LinkedIn (25), TikTok (25), Microsoft (20), Apple (35), YouTube
- **Cross-Platform Creative Audit** — Format diversity, fatigue detection, platform-native compliance
- **Landing Page Assessment** — Message match, page speed, mobile experience, form optimization
- **Budget & Bidding Review** — Allocation strategy, bidding decision trees, kill/scale lists
- **Competitor Intelligence** — Ad copy analysis, creative strategy, keyword gaps
- **Strategic Planning** — Industry-specific templates for 11 business types

## How It Works

```
User provides data (exports, screenshots, metrics)
          │
    ┌─────▼─────┐
    │ ads-chief  │ ← Context intake (industry, spend, goal, platforms)
    │ orchestrator│
    └─────┬─────┘
          │ Full audit? Spawn 6 parallel agents
    ┌─────┼─────┬─────┬─────┬─────┐
    ▼     ▼     ▼     ▼     ▼     ▼
  Google Meta Creative Track Budget Compliance
  (74)   (46)  (21)    (7)  (24)  (18)
    └─────┼─────┴─────┴─────┴─────┘
          │
    ┌─────▼─────┐
    │ Aggregate  │ ← Ads Health Score (0-100) + Grade
    │ + Report   │
    └────────────┘
```

## Agents

| Agent | Role | Checks |
|-------|------|--------|
| ads-chief | Orchestrator, routing, scoring | — |
| audit-google | Google Ads specialist | G01-G74 |
| audit-meta | Meta/Facebook/Instagram specialist | M01-M46 |
| audit-creative | Creative quality (LinkedIn, TikTok, Microsoft) | 21 checks |
| audit-tracking | Conversion tracking health | 7 checks |
| audit-budget | Budget/bidding (LinkedIn, TikTok, Microsoft) | 24 checks |
| audit-compliance | Compliance + performance benchmarks | 18 checks |

## Commands

| # | Command | Description |
|---|---------|-------------|
| 1 | `*full-audit` | Full multi-platform audit with 6 parallel agents |
| 2 | `*google` | Google Ads deep analysis (74 checks) |
| 3 | `*meta` | Meta/Facebook/Instagram Ads (46 checks) |
| 4 | `*youtube` | YouTube Ads analysis |
| 5 | `*linkedin` | LinkedIn Ads B2B analysis (25 checks) |
| 6 | `*tiktok` | TikTok Ads analysis (25 checks) |
| 7 | `*microsoft` | Microsoft/Bing Ads (20 checks) |
| 8 | `*apple` | Apple Search Ads analysis (35 checks) |
| 9 | `*creative` | Cross-platform creative audit |
| 10 | `*landing` | Landing page quality assessment |
| 11 | `*budget` | Budget allocation and bidding review |
| 12 | `*competitor` | Competitor ad intelligence |
| 13 | `*plan <type>` | Strategic ad plan (saas, ecommerce, b2b, etc.) |

## Industry Templates

SaaS, E-commerce, Local Service, B2B Enterprise, Info Products, Mobile App, Real Estate, Healthcare, Finance, Agency, Generic

## Data Sources

Does NOT connect to ad platform APIs. Works with:
- CSV/XLSX exports from ad platforms
- Screenshots of dashboards
- Manually entered metrics
- Optional: Google Ads MCP for live API access

## Scoring

Weighted algorithm: `S = sum(C_pass x W_severity x W_category) / sum(C_total x W_severity x W_category) x 100`

Severity multipliers: Critical (5.0x), High (3.0x), Medium (1.5x), Low (0.5x)

Grades: A (90-100), B (75-89), C (60-74), D (40-59), F (<40)

## Folder Structure

```
squads/ads-audit/
├── config.yaml          # Squad manifest
├── README.md            # This file
├── agents/              # 7 agent definitions
├── tasks/               # 13 task definitions
├── templates/           # 11 industry templates
├── checklists/          # Quality gates + scoring validation
├── data/                # 12 reference files (RAG on-demand)
├── scripts/             # 3 Python scripts (landing page analysis)
└── workflows/           # Full audit workflow (parallel agents)
```

## Optional Scripts

Python scripts for landing page analysis (requires `pip install playwright requests && playwright install chromium`):
- `scripts/analyze_landing.py` — Core Web Vitals + landing page quality
- `scripts/capture_screenshot.py` — Multi-viewport screenshots
- `scripts/fetch_page.py` — HTTP page fetcher
