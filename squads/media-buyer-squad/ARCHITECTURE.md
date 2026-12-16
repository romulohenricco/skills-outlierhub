# @megabrain/media-buyer-squad - Architecture

## Overview

The Media Buyer Squad is a multi-agent system designed for AI-driven paid traffic operations. It follows a hierarchical structure with one Lead agent orchestrating three Specialist agents, backed by 18 executable skills derived from 47 expert frameworks.

```
┌─────────────────────────────────────────────────────────────────┐
│                    MEDIA BUYER SQUAD                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│                      ┌─────────────┐                            │
│                      │  🎯 MIDAS   │                            │
│                      │    LEAD     │                            │
│                      └──────┬──────┘                            │
│                             │                                    │
│            ┌────────────────┼────────────────┐                  │
│            │                │                │                  │
│     ┌──────▼─────┐   ┌─────▼──────┐   ┌─────▼─────┐           │
│     │ 📊 DASH    │   │ 🎨 NOVA    │   │ 📍 TRACK  │           │
│     │  Analyst   │   │  Creative  │   │  Pixel    │           │
│     └────────────┘   └────────────┘   └───────────┘           │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

## Module Structure

```
squads/media-buyer-squad/
├── package.json           # Dependências da biblioteca e do MCP do pixel
├── README.md              # User documentation
├── ARCHITECTURE.md        # This file
│
├── lib/                   # Main library code
│   ├── index.js           # Main entry point
│   └── index.d.ts         # TypeScript definitions
│
├── mcp/                   # MCP server configurations
│   └── index.js           # MCP config generators
│
├── agents/                # Agent definitions (4 agents)
│   ├── ad-midas.md        # Lead agent
│   ├── performance-analyst.md
│   ├── creative-analyst.md
│   └── pixel-specialist.md
│
├── skills/                # Skill definitions (18 skills)
│   ├── diagnostic/        # 5 skills
│   │   ├── metric-diagnosis/
│   │   ├── tracking-audit/
│   │   ├── creative-fatigue-detector/
│   │   ├── funnel-analysis/
│   │   └── attribution-analysis/
│   ├── generative/        # 5 skills
│   │   ├── hook-generator/
│   │   ├── copy-generator/
│   │   ├── creative-brief/
│   │   ├── angle-generator/
│   │   └── dsl-structure/
│   ├── optimization/      # 3 skills
│   │   ├── kill-scale-rules/
│   │   ├── budget-allocation/
│   │   └── audience-expansion/
│   ├── strategic/         # 4 skills
│   │   ├── funnel-selection/
│   │   ├── unit-economics/
│   │   ├── scale-readiness-check/
│   │   └── campaign-structure/
│   └── automation/        # 1 skill
│       └── campaign-monitor/
│
├── config/                # Configuration files
│   ├── squad.yaml         # Squad manifest
│   ├── registry.yaml      # Skills registry
│   └── router.yaml        # Skill router
│
├── data/                  # Data files
│   ├── benchmarks-brasil.yaml
│   └── platform-adapters.yaml
│
├── tasks/                 # Task definitions
├── templates/             # Output templates
├── checklists/            # Validation checklists
└── scripts/               # Utility scripts
```

## Core Components

### 1. Agent System

Each agent is defined in a Markdown file with YAML frontmatter containing:

```yaml
---
id: agent-id
name: Display Name
icon: 🎯
archetype: "The Commander"
role: Lead | Specialist
activation: "@agent-id"
squad: media-buyer-squad
commands:
  - name: "*command"
    description: "What it does"
    skill: "skill-id"
expert_sources:
  - name: "Expert Name"
    frameworks: 10
    weight: 0.95
---
```

#### Agent Hierarchy

| Agent | Role | Primary Responsibility |
|-------|------|------------------------|
| @ad-midas | Lead | Strategy, Scaling, Orchestration |
| @performance-analyst | Specialist | Metrics, Kill/Scale, Budgets |
| @creative-analyst | Specialist | Hooks, Copy, DSL |
| @pixel-specialist | Specialist | Tracking, CAPI, Attribution |

### 2. Skill System

Skills are the executable capabilities of the squad. Each skill follows this structure:

```
skills/{category}/{skill-id}/
├── SKILL.md        # Skill definition
├── CLAUDE.md       # Claude-specific instructions
└── {templates}/    # Output templates (optional)
```

#### Skill Categories

| Category | Purpose | Count |
|----------|---------|-------|
| diagnostic | Analysis and problem detection | 5 |
| generative | Content and creative generation | 5 |
| optimization | Performance improvement | 3 |
| strategic | Planning and decision-making | 4 |
| automation | Metric evaluation with recommendations | 1 |

### 3. Router System

The skill router provides two types of routing:

#### Semantic Routing

Pattern-based matching of user intent to skills:

```yaml
semantic_triggers:
  diagnostic:
    - id: "diagnose_metrics"
      patterns:
        - "meu CPA está alto"
        - "ROAS baixo"
        - "conversões caíram"
      skill: "metric-diagnosis"
      agent: "@performance-analyst"
      confidence: 0.95
```

#### Metric Routing

Automatic triggering based on performance metrics:

```yaml
metric_triggers:
  critical:
    - id: "cpa_critical"
      condition:
        metric: "cpa"
        operator: ">="
        value: "target * 2"
      triggers:
        - skill: "kill-scale-rules"
          action: "recommend_pause"
```

### 4. Skill Chains

Multi-skill workflows for complex operations:

```yaml
skill_chains:
  new_campaign_launch:
    steps:
      - skill: funnel-selection
      - skill: campaign-structure
      - skill: tracking-audit
      - skill: creative-brief
      - skill: hook-generator
```

## Expert Framework Attribution

All skills are attributed to industry experts with weighted influence:

```
┌─────────────────────────────────────────────────────────────────┐
│                    EXPERT SOURCES                                │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Jeremy Haynes    ████████████████████████████ 28  (0.95)       │
│  Brian Moncada    ██████████ 10  (0.90)                         │
│  Alex Hormozi     █████ 5  (0.92)                               │
│  Brandon Carter   ███ 3  (0.88)                                 │
│  Jordan Stupar    █ 1  (0.85)                                   │
│                                                                  │
│  TOTAL: 47 frameworks                                           │
└─────────────────────────────────────────────────────────────────┘
```

### Framework Distribution by Skill Category

| Category | Jeremy | Brian | Alex | Brandon | Jordan |
|----------|--------|-------|------|---------|--------|
| Diagnostic | 8 | 2 | - | 1 | - |
| Generative | 6 | 5 | - | 2 | 1 |
| Optimization | 8 | 2 | - | - | - |
| Strategic | 4 | 1 | 5 | - | - |
| Automation | 2 | - | - | - | - |

## MCP Integration

### Architecture

```
┌───────────────────────────────────────────────────────────────┐
│                    MCP LAYER                                   │
├───────────────────────────────────────────────────────────────┤
│                                                                │
│  REQUIRED                    OPTIONAL                         │
│  ┌─────────┐ ┌─────────┐    ┌────────────┐ ┌────────────┐   │
│  │   EXA   │ │Context7 │    │ Playwright │ │ Meta Pixel │   │
│  │ search  │ │  docs   │    │  browser   │ │   CAPI     │   │
│  └────┬────┘ └────┬────┘    └─────┬──────┘ └─────┬──────┘   │
│       │           │               │               │          │
│       └─────┬─────┘               └───────┬───────┘          │
│             │                             │                   │
│      ┌──────▼──────┐              ┌───────▼───────┐          │
│      │ @ad-midas   │              │ @pixel-       │          │
│      │ @perf-      │              │  specialist   │          │
│      │ @creative-  │              │               │          │
│      └─────────────┘              └───────────────┘          │
│                                                                │
│  BUNDLED                                                       │
│  ┌─────────────┐                                              │
│  │  Meta Ads   │  mcp/meta-ads-mcp (this folder)             │
│  │    API      │                                              │
│  └─────────────┘                                              │
│                                                                │
└───────────────────────────────────────────────────────────────┘
```

### MCP Tools by Agent

| Agent | MCP Server | Tools Used |
|-------|------------|------------|
| @ad-midas | exa, context7, playwright | web_search, query-docs, browser_* |
| @performance-analyst | exa, context7 | company_research, query-docs |
| @creative-analyst | exa, context7, playwright | competitor_finder, browser_snapshot |
| @pixel-specialist | meta-pixel | get_pixel_info, send_event, get_emq_score |

## Collaboration Flow

### Handoff Protocol

```
┌──────────────────────────────────────────────────────────────────┐
│                    COLLABORATION FLOW                             │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│    @ad-midas                                                      │
│        │                                                          │
│        │ "Campaign approved"                                      │
│        ▼                                                          │
│    @performance-analyst                                           │
│        │                                                          │
│        │ "Creative fatigue detected"                             │
│        ▼                                                          │
│    @creative-analyst                                              │
│        │                                                          │
│        │ "New creatives ready"                                   │
│        ▼                                                          │
│    @pixel-specialist ◄───────── "Tracking verification needed"   │
│        │                                                          │
│        │ "Tracking verified"                                      │
│        ▼                                                          │
│    @performance-analyst                                           │
│        │                                                          │
│        │ "Scale ready"                                            │
│        ▼                                                          │
│    @ad-midas                                                      │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

### Handoff Rules (config/squad.yaml)

```yaml
collaboration:
  handoff_rules:
    - from: "@ad-midas"
      to: "@performance-analyst"
      trigger: "campaign_approved"

    - from: "@performance-analyst"
      to: "@creative-analyst"
      trigger: "creative_fatigue_detected"

    - from: "@pixel-specialist"
      to: "@performance-analyst"
      trigger: "tracking_verified"

    - from: "@creative-analyst"
      to: "@ad-midas"
      trigger: "scale_ready_creatives"
```

## Programmatic API

### Loading and Using the Squad

```javascript
const squad = require('./squads/media-buyer-squad');

// Access configuration
squad.squad           // Squad manifest
squad.registry        // Skills registry
squad.router          // Skill router

// Access agents
squad.agents['ad-midas'].load()  // Full agent definition

// Load skills
squad.loadSkill('hook-generator')  // Full skill with content

// Route intents
squad.routeIntent('meu CPA está alto')
// Returns: { skill, agent, confidence, priority }

// Get MCP configuration
squad.getMcpConfig()
// Returns: { required, optional, local }

// Copiar para outro projeto (para se o destino existir)
squad.install('/path/to/project')
```

### TypeScript Types

```typescript
interface Agent {
  id: string;
  name: string;
  icon: string;
  archetype: string;
  role: 'Lead' | 'Specialist';
  activation: string;
  load: () => string;
}

interface Skill {
  id: string;
  name: string;
  category: 'diagnostic' | 'generative' | 'optimization' | 'strategic' | 'automation';
  location: string;
  description: string;
  version: string;
  activation_command: string;
  frameworks: Framework[];
  agents: {
    primary: string[];
    consumers: string[];
  };
  triggers: {
    semantic: string[];
    metric?: string[];
  };
  token_estimate: string;
}

interface RouteResult {
  skill: string | null;
  agent: string;
  confidence: number;
  priority?: number;
  fallback?: boolean;
}
```

## Token Estimation

| Component | Estimated Tokens |
|-----------|------------------|
| Agent definition (avg) | ~3,000-4,000 |
| Skill content (avg) | ~1,500-2,500 |
| Router config | ~2,000 |
| Registry config | ~1,500 |
| **Total squad load** | ~25,000-35,000 |

## Extensibility

### Adding New Skills

1. Create skill directory: `skills/{category}/{skill-id}/`
2. Create `SKILL.md` with frontmatter
3. Add to `config/registry.yaml`
4. Add triggers to `config/router.yaml`
5. Assign to agent in `config/squad.yaml`

### Adding New Experts

1. Update `config/squad.yaml` expert_sources
2. Update `config/registry.yaml` framework attributions
3. Update skill definitions with new framework references

### Creating Custom Agents

1. Create agent markdown in `agents/`
2. Define commands and skills
3. Update `config/squad.yaml` with new agent
4. Add handoff rules if needed

## Integration with Mega Brain

When installed via `squad.install()`, the squad integrates with the Mega Brain framework:

```
project/
├── mega-brain-core/
│   └── development/
│       ├── agents/
│       │   ├── ad-midas.md          ← Installed
│       │   ├── performance-analyst.md
│       │   ├── creative-analyst.md
│       │   └── pixel-specialist.md
│       └── skills/
│           └── media-buyer/          ← Installed
│               ├── squad.yaml
│               ├── registry.yaml
│               ├── router.yaml
│               └── {all skills}
└── .claude/
    └── commands/
        └── Mega Brain/
            └── agents/
                └── media-buyer-squad.md  ← Activation rules
```

---

**Version:** 2.0.0
**Author:** Thiago Finch (BILHON / SynkraAI)
**License:** MIT
