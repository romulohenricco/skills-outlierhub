# @megabrain/media-buyer-squad

> Os 47 frameworks são sínteses próprias, escritas a partir do estudo de aulas e materiais dos profissionais citados. Não são material oficial deles, e os nomes indicam a inspiração, não vínculo nem endosso.
>
> Versão compacta (Meta Ads, 4 agentes). Para Google, YouTube, compliance e operação no Brasil, use `squads/megabrain-ads`.

Multi-Agent Paid Traffic System for AI-Driven Media Buying Operations.

```
4 Agents | 18 Skills | 47 Frameworks | 5 Experts
```

## Overview

The Media Buyer Squad is a complete AI agent system for managing paid traffic campaigns. It includes specialized agents for campaign strategy, performance analysis, creative development, and tracking/attribution.

### The Squad

| Agent | Name | Icon | Archetype | Role | Activation |
|-------|------|------|-----------|------|------------|
| Midas | Ad Midas | 🎯 | The Commander | Lead | `@ad-midas` |
| Dash | Performance Analyst | 📊 | The Analyzer | Specialist | `@performance-analyst` |
| Nova | Creative Analyst | 🎨 | The Creator | Specialist | `@creative-analyst` |
| Track | Pixel Specialist | 📍 | The Tracker | Specialist | `@pixel-specialist` |

### Expert Sources

| Expert | Frameworks | Weight | Primary Expertise |
|--------|------------|--------|-------------------|
| Jeremy Haynes | 28 | 0.95 | DSL Revolution, Kill/Scale Rules, CBO vs ABO |
| Brian Moncada | 10 | 0.90 | YouTube Ads, Andromeda Method, Hook Testing |
| Alex Hormozi | 5 | 0.92 | Unit Economics, LTV/CAC |
| Brandon Carter | 3 | 0.88 | Constants vs Variables, Scientific Testing |
| Jordan Stupar | 1 | 0.85 | Creative Strategy |

## Installation

O squad roda de dentro deste repositório; o pacote não está publicado no npm.

```bash
node squads/media-buyer-squad/bin/cli.js info
```

Para usar a biblioteca ou o MCP do pixel, instale antes as dependências:

```bash
cd squads/media-buyer-squad && npm install
```

## Quick Start

### 1. Load the Squad

```javascript
const { squad, agents, registry, router } = require('./squads/media-buyer-squad');

// Access squad configuration
console.log(squad.squad.lead); // 'ad-midas'
console.log(squad.squad.agents.length); // 4

// Load an agent's full definition
const midas = agents['ad-midas'].load();
console.log(midas); // Full markdown agent definition
```

### 2. Load a Skill

```javascript
const { loadSkill, getSkillsByCategory } = require('./squads/media-buyer-squad');

// Load specific skill
const hookGenerator = loadSkill('hook-generator');
console.log(hookGenerator.content); // Full skill markdown

// Get all skills in a category
const diagnosticSkills = getSkillsByCategory('diagnostic');
// Returns: ['metric-diagnosis', 'tracking-audit', 'creative-fatigue-detector', ...]
```

### 3. Route Intent to Skill

```javascript
const { routeIntent } = require('./squads/media-buyer-squad');

// Semantic routing
const route = routeIntent('meu CPA está alto demais');
console.log(route);
// {
//   skill: 'metric-diagnosis',
//   agent: '@performance-analyst',
//   confidence: 0.95,
//   priority: 1
// }

const route2 = routeIntent('preciso de novos hooks para meus criativos');
console.log(route2);
// {
//   skill: 'hook-generator',
//   agent: '@creative-analyst',
//   confidence: 0.92,
//   priority: 2
// }
```

### 4. Configure MCP Servers

```javascript
const { generateMcpConfig, getAvailableTools } = require('./squads/media-buyer-squad/mcp');

// Generate .mcp.json configuration
// As chaves saem como ${VARIAVEL} e são lidas do ambiente; não grave o valor no arquivo
const config = generateMcpConfig({ squadDir: 'squads/media-buyer-squad' });

// Write to .mcp.json
fs.writeFileSync('.mcp.json', JSON.stringify(config, null, 2));

// See available tools per server
const tools = getAvailableTools();
console.log(tools.exa.tools);
// [{ name: 'web_search_exa', use: 'General web search' }, ...]
```

## Skills Reference

### Diagnostic Skills (5)

| Skill | Agent | Description |
|-------|-------|-------------|
| `metric-diagnosis` | @performance-analyst | Diagnose campaign performance issues |
| `tracking-audit` | @pixel-specialist | Audit pixel/CAPI implementation |
| `creative-fatigue-detector` | @creative-analyst | Detect creative fatigue |
| `funnel-analysis` | @ad-midas | Analyze funnel performance |
| `attribution-analysis` | @pixel-specialist | Attribution model analysis |

### Generative Skills (5)

| Skill | Agent | Description |
|-------|-------|-------------|
| `hook-generator` | @creative-analyst | Generate 12 hook variations |
| `copy-generator` | @creative-analyst | Generate ad copy |
| `creative-brief` | @creative-analyst | Create creative briefs |
| `angle-generator` | @creative-analyst | Generate creative angles |
| `dsl-structure` | @creative-analyst | DSL Revolution slide structure |

### Optimization Skills (3)

| Skill | Agent | Description |
|-------|-------|-------------|
| `kill-scale-rules` | @performance-analyst | Kill/Scale decision framework |
| `budget-allocation` | @performance-analyst | Optimize budget allocation |
| `audience-expansion` | @performance-analyst | Expand winning audiences |

### Strategic Skills (4)

| Skill | Agent | Description |
|-------|-------|-------------|
| `funnel-selection` | @ad-midas | Select optimal funnel type |
| `unit-economics` | @ad-midas | Calculate unit economics |
| `scale-readiness-check` | @ad-midas | Assess scaling readiness |
| `campaign-structure` | @ad-midas | Define campaign structure |

### Automation Skills (1)

| Skill | Agent | Description |
|-------|-------|-------------|
| `campaign-monitor` | @ad-midas | Evaluate metrics against rules and recommend actions |

## Agent Commands

### @ad-midas (Squad Lead)

```
*campaign-structure  - Define campaign structure (CBO/ABO)
*funnel-selection    - Select optimal funnel type
*scale-readiness     - Check scale readiness
*unit-economics      - Calculate unit economics
*monitor-campaigns   - Start campaign monitoring
*help               - Show all commands
```

### @performance-analyst

```
*diagnose      - Diagnose campaign metrics
*kill-scale    - Kill/Scale decision
*budget        - Budget allocation analysis
*expand        - Audience expansion
*cpa-check     - Quick CPA analysis
*roas-check    - Quick ROAS analysis
*help          - Show all commands
```

### @creative-analyst

```
*hooks    - Generate 12 hook variations
*brief    - Create creative brief
*copy     - Generate ad copy
*angles   - Generate creative angles
*dsl      - Create DSL structure
*fatigue  - Detect creative fatigue
*refresh  - Plan creative refresh
*help     - Show all commands
```

### @pixel-specialist

```
*audit         - Full tracking audit
*events        - Check event hierarchy
*capi-status   - CAPI configuration status
*match-rate    - Event Match Quality check
*setup-pixel   - Pixel setup guide
*setup-capi    - CAPI setup guide
*help          - Show all commands
```

## MCP Requirements

### Required Servers

| Server | Purpose | Setup |
|--------|---------|-------|
| `exa` | Web search, competitor research | `EXA_API_KEY` required |
| `context7` | Framework documentation | No setup needed |

### Optional Servers

| Server | Purpose | Setup |
|--------|---------|-------|
| `meta-ads-mcp` | Campanhas, conjuntos, anúncios e métricas da Meta | `META_ACCESS_TOKEN`, `META_AD_ACCOUNT_ID`; `META_PAGE_ID` para criar anúncios |
| `meta-pixel` | Pixel audit, CAPI events | `META_ACCESS_TOKEN`, `META_PIXEL_ID` |
| `playwright` | Conferência visual no navegador | `npx playwright install` |

O `meta-ads-mcp` daqui roda na sua máquina, com o seu token. Para login no navegador, sem token em arquivo, veja
`squads/megabrain-ads/mcp/setup-guide.md`.

## Uso em outro projeto

```bash
node squads/media-buyer-squad/bin/cli.js install /caminho/do/projeto
```

O comando copia a pasta do squad e para se o destino já existir. Copie também `.claude/skills/media-buyer-squad` para ter a porta `/media-buyer-squad`.

## Collaboration Workflow

The squad follows a defined collaboration pattern:

```
1. @ad-midas → Campaign Strategy → funnel-selection
2. @performance-analyst → Initial Metrics → metric-diagnosis
3. @creative-analyst → Creative Development → hook-generator, dsl-structure
4. @pixel-specialist → Tracking Setup → tracking-audit
5. @performance-analyst → Optimization → kill-scale-rules
6. @ad-midas → Scaling → scale-readiness-check
```

### Handoff Rules

| From | To | Trigger |
|------|-----|---------|
| @ad-midas | @performance-analyst | Campaign approved |
| @performance-analyst | @creative-analyst | Creative fatigue |
| @pixel-specialist | @performance-analyst | Tracking verified |
| @creative-analyst | @ad-midas | Scale-ready creatives |

## Skill Chains

The router supports automatic skill chains:

### new_campaign_launch
```
funnel-selection → campaign-structure → tracking-audit → creative-brief → hook-generator
```

### campaign_optimization
```
metric-diagnosis → kill-scale-rules → budget-allocation
```

### scale_campaign
```
scale-readiness-check → unit-economics → audience-expansion → budget-allocation
```

### creative_refresh_batch
```
creative-fatigue-detector → angle-generator → hook-generator → copy-generator
```

## Environment Variables

```bash
# Pesquisa na web
EXA_API_KEY=your_exa_api_key

# MCP da Meta
META_ACCESS_TOKEN=your_meta_access_token
META_AD_ACCOUNT_ID=act_your_account_id
META_PAGE_ID=your_page_id        # criar anúncios
META_PIXEL_ID=your_pixel_id      # @pixel-specialist
```

## TypeScript Support

Full TypeScript definitions are included:

```typescript
import {
  Agent,
  Skill,
  RouteResult,
  loadSkill,
  routeIntent
} from './squads/media-buyer-squad';

const skill: Skill = loadSkill('hook-generator');
const route: RouteResult = routeIntent('preciso de hooks');
```

## License

MIT

## Author

Thiago Finch (BILHON / SynkraAI)

---

**Part of the Mega Brain Framework** - AI-Orchestrated Systems for Full Stack Development
