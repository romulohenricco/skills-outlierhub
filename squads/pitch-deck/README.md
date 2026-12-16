# Pitch Deck Squad

## Overview

Squad de especialistas em criacao de pitch decks para startups, empresas e ideias. Combina frameworks publicados de estrutura de decks, narrativa estrategica, design visual e delivery coaching.

## Purpose

Transformar ideias de negocios em pitch decks estruturados, combinando frameworks publicados de 8 especialistas em um pipeline task-first com coordenacao multi-squad (storytelling, copy, design).

## When to Use This Squad

Use `pitch-deck` quando voce quer:

- Criar um pitch deck para investidores (pre-seed a growth)
- Estruturar uma apresentacao para demo day ou competicao
- Criar um sales deck para vendas B2B enterprise
- Preparar um board deck para reuniao de conselho
- Criar um one-pager ou executive summary
- Diagnosticar e melhorar um deck existente
- Receber coaching de delivery para apresentacao
- Validar seu business model antes de pitchar

## What's Included

### Agents

| Agent | Based On | Tier | Focus |
|-------|----------|------|-------|
| `pitch-chief` | Orchestrator | 0 | Routing, diagnostico, coordenacao |
| `osterwalder` | Alexander Osterwalder | 0 (Diag) | BMC/VPC, pre-pitch strategy |
| `kawasaki` | Guy Kawasaki | 1 | 10/20/30 Rule, deck structure |
| `raskin` | Andy Raskin | 1 | Strategic Narrative, 5-Element |
| `cooley` | Tim Cooley | 2 | Seed-stage, investor perspective |
| `gallo` | Carmine Gallo | 2 | TED delivery, Message Map |
| `reynolds` | Garr Reynolds | 3 | Presentation Zen, visual design |
| `sequoia-deck` | Sequoia Capital | Tool | 10-slide template engine |

### Cross-Squad Handoffs

| Squad | Agents Used | Purpose |
|-------|------------|---------|
| `storytelling` | Oren Klaff, Nancy Duarte, Donald Miller | Deep narrative work (STRONG, Sparkline, StoryBrand) |
| `copy` | copy-chief | Persuasive copy, headlines, CTAs |
| `design` | design-chief, page-composer | Visual templates, slide layouts |
| `brand` | brand-chief | Brand consistency, positioning |

## Quick Start

```
# Activate the squad
@pitch-deck

# Create a pitch deck
*create-deck

# Diagnose existing deck
*diagnose

# Score a deck
*score-deck

# Get delivery coaching
*coaching
```

## Pitch Type Router

The orchestrator (`pitch-chief`) routes based on pitch type:

| Pitch Type | Primary Agents | Handoffs |
|-----------|---------------|----------|
| Investor Pitch | kawasaki + raskin + cooley | storytelling/klaff |
| Sales Deck | raskin | storytelling/klaff, copy |
| Demo Day | gallo + kawasaki + reynolds | design |
| Board Deck | osterwalder + raskin | - |
| One-Pager | kawasaki + osterwalder | copy |

## Squad Structure

```
squads/pitch-deck/
├── agents/
│   ├── pitch-chief.md          # Orchestrator
│   ├── osterwalder.md          # Tier 0: Business Model Diagnosis
│   ├── kawasaki.md             # Tier 1: Deck Structure
│   ├── raskin.md               # Tier 1: Strategic Narrative
│   ├── cooley.md               # Tier 2: Seed-Stage / Investor POV
│   ├── gallo.md                # Tier 2: Delivery Coaching
│   ├── reynolds.md             # Tier 3: Visual Design
│   └── sequoia-deck.md         # Tool: Template Engine
├── tasks/
│   ├── create-deck.md
│   ├── diagnose-deck.md
│   ├── score-deck.md
│   ├── update-deck.md
│   ├── delete-deck.md
│   └── ... specialist task set
├── checklists/
├── data/
├── docs/
├── templates/
├── workflows/
├── config.yaml
├── README.md
├── CHANGELOG.md
└── ARCHITECTURE.md
```

## Key Features

1. **Multi-Framework Coverage** — 8 complementary specialists covering structure, narrative, visuals, delivery, investor psychology, and template validation
2. **Pitch Type Routing** — Automatic agent selection based on pitch type and funding stage
3. **Cross-Squad Coordination** — Seamless handoffs to storytelling, copy, and design squads
4. **Investor Perspective** — The `cooley` agent, inspired by Tim Cooley's book, provides the view from the OTHER side of the table
5. **Pre-Pitch Diagnosis** — Osterwalder's BMC ensures business model clarity before any deck
6. **Compatibility Layer** — Canonical tasks stay primary while legacy short references remain resolvable during transition

## Workspace Integration Governance

- **Integration level:** `read_only`
- **Rationale:** Reads business context, brand, and product info from workspace for deck creation
- **Read paths:** `workspace/businesses/`, `workspace/domains/brand/`, `workspace/_templates/product-narrative/`
- **Write paths:** None (output goes to `outputs/pitch-deck/{business}/`)
- **Template namespace:** pitch-deck
- **Owner:** c-level/coo

## Dependencies

- Core Mega Brain framework
- `storytelling` squad (for deep narrative work)
- `copy` squad (for persuasive text)
- `design` squad (for visual components)
- `brand` squad (for brand consistency)

## Version History

- **v1.1.0** — Brownfield upgrade with restored loader artifacts, docs projection, and runtime-safe topology
- **v1.0.0** — Initial creation with 8 agents, cross-squad handoffs

---

_Version: 1.1.0_
_Compatible with: Mega Brain v4+_
