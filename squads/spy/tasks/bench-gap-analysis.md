# Task: Gap Analysis & Feature Absorption

## Metadata
```yaml
id: bench-gap-analysis
name: "Gap Analysis & Feature Absorption"
category: benchmark
agent: bench-analyst
elicit: true
estimated_duration: "15-20min"
description: "Identify competitor features to absorb and generate prioritized roadmap"
```

## Purpose

Analyze an existing benchmark comparison to identify features Mega Brain should absorb
from a competitor. Produces feature list, prioritized roadmap, and executable backlog.

## Prerequisites

- [ ] At least a `{competitor}-vs-megabrain-comparativo-completo.md` exists in `docs/bench/{competitor}/`
- [ ] Or competitor source available for direct analysis

## Inputs

```yaml
inputs:
  competitor_name:
    type: string
    required: true
    elicit: true
    prompt: "Which competitor to analyze gaps for?"

  focus_areas:
    type: array
    required: false
    default: ["agents", "workflows", "tasks", "tooling", "governance", "hooks", "skills"]
    elicit: true
    prompt: "Which areas to focus on? (all by default)"
```

## Steps

### Step 1: Load Existing Comparison (2min)

1. Check `docs/bench/{competitor}/` for existing artifacts
2. Load comparativo-completo and matrices if available
3. If not available, run `bench-quick-compare` first

### Step 2: Identify Gaps (5min)

For each focus area, identify:

1. **Competitor features without Mega Brain equivalent:**
   - Feature name and description
   - Category (agent/workflow/task/tooling/governance/hooks/skills)
   - Where it exists in competitor (file/module reference)

2. **Competitor features partially covered by Mega Brain:**
   - What Mega Brain has vs what competitor adds
   - Gap description (what's missing)

3. **Mega Brain differentials (reverse gaps):**
   - Features Mega Brain has that competitor lacks
   - Important for competitive positioning

### Step 3: Feature Analysis (5min)

For each identified gap, analyze:

```markdown
## Feature: {name}

**O que e:**
{Technical description of what the feature does}

**Codigo/config de referencia:** `{file path in competitor}`

**Valor para Mega Brain:**
- {Benefit 1}
- {Benefit 2}

**Complexidade:** {Baixa | Media | Alta}
- {Implementation notes}

**Prioridade:** {ALTA | MEDIA | BAIXA}
- {Justification}
```

**Output:** `docs/bench/{competitor}/{competitor}-features-para-megabrain.md`

### Step 4: Prioritized Roadmap (3min)

Organize features into implementation phases:

```markdown
## Fase 1: Quick Wins (Baixa complexidade, Alto valor)
- Feature A
- Feature B

## Fase 2: Core Improvements (Media complexidade, Alto valor)
- Feature C
- Feature D

## Fase 3: Advanced Capabilities (Alta complexidade)
- Feature E
- Feature F

## Fase 4: Nice-to-have (Baixa prioridade)
- Feature G
```

**Output:** `docs/bench/{competitor}/roadmap-{competitor}-features-para-megabrain.md`

### Step 5: Executable Backlog (3min)

Generate structured backlog:

```json
{
  "generatedAt": "ISO-8601",
  "competitor": "{competitor}",
  "items": [
    {
      "id": "GAP-001",
      "title": "Implement {feature}",
      "description": "...",
      "category": "agent|workflow|task|tooling|governance",
      "priority": "P0|P1|P2|P3",
      "complexity": "LOW|MEDIUM|HIGH",
      "source_reference": "{competitor file/module}",
      "megabrain_target": "{where to implement in Mega Brain}",
      "status": "backlog"
    }
  ]
}
```

**Output:**
- `docs/bench/{competitor}/megabrain-gap-closure-backlog-executable.json`
- `docs/bench/{competitor}/megabrain-gap-closure-backlog-executable.md`

## Output

| File | Description |
|------|-------------|
| `{competitor}-features-para-megabrain.md` | Detailed feature analysis |
| `roadmap-{competitor}-features-para-megabrain.md` | Prioritized absorption roadmap |
| `megabrain-gap-closure-backlog-executable.json` | Machine-readable backlog |
| `megabrain-gap-closure-backlog-executable.md` | Human-readable backlog |
