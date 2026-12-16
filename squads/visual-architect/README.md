# Visual Architect Squad

**Version:** 1.0.0
**Entry Agent:** visual-chief
**Slash Prefix:** visualArchitect
**Tested:** Yes

---

## Purpose

Specialized squad for business process diagramming, sales funnels, customer journeys, and system architecture visualization. Generates native Excalidraw JSON, Mermaid diagrams, SVG/HTML interactive visuals, and advanced ASCII art. Designed for high-ticket B2B operations with conversion metrics, copy per stage, and role assignments baked into every diagram.

---

## When to Use

- Drawing a sales funnel with stages, metrics, copy, and roles
- Mapping a customer journey with touchpoints, emotions, and pain points
- Diagramming system architecture with components, protocols, and data flows
- Generating native .excalidraw JSON for Excalidraw-compatible tools
- Creating quick Mermaid diagrams for documentation and READMEs
- Converting between diagram formats (Excalidraw, Mermaid, SVG, ASCII)

---

## What is Included

### Agents (5)

| Agent | Tier | Role |
|-------|------|------|
| visual-chief | T0 | Orchestrator - routes requests to correct specialist |
| funnel-mapper | T1 | Sales funnel diagramming with metrics and copy |
| journey-designer | T1 | Customer journey mapping with emotional curves |
| excalidraw-engineer | T1 | Native .excalidraw JSON generation |
| system-visualizer | T1 | Architecture and data flow diagrams |

### Tasks (6)

| Task | Executor | Output |
|------|----------|--------|
| draw-funnel | funnel-mapper | Excalidraw JSON or Mermaid |
| draw-journey | journey-designer | Excalidraw JSON or SVG |
| draw-system | system-visualizer | Mermaid or Excalidraw JSON |
| draw-excalidraw | excalidraw-engineer | .excalidraw JSON |
| draw-mermaid | system-visualizer | Mermaid markdown |
| convert-format | varies | Target format |

### Knowledge (4)

| File | Content |
|------|---------|
| excalidraw-spec.md | Complete Excalidraw JSON schema reference |
| color-palette.md | Design system colors (4 accents, 4 fills, neutrals) |
| funnel-templates.md | B2B funnel templates with benchmark metrics |
| journey-templates.md | Journey map templates with emotional curves |

### Checklists (2)

| Checklist | Gate |
|-----------|------|
| excalidraw-quality.md | VA-QG-001 - JSON validation, bindings, design system |
| funnel-completeness.md | VA-QG-002 - Metrics, copy, roles, bifurcations |

---

## Installation

This squad is already installed at `squads/visual-architect/`. No additional setup required.

---

## Usage Examples

### Draw a Sales Funnel

```
Activate: visual-chief
Command: *draw-funnel
Input: "Draw our B2B sales funnel: Ads -> LP -> Application -> SDR Call -> Closer Call -> Close. Ticket R$12K."
Output: Excalidraw JSON with 6 stages, metrics, copy, roles, revenue calculations
```

### Map a Customer Journey

```
Activate: visual-chief
Command: *draw-journey
Input: "Map journey from first ad impression to 90-day renewal for our SaaS prospects."
Output: Excalidraw JSON with swim lane layout, emotional curve, pain points
```

### Diagram System Architecture

```
Activate: visual-chief
Command: *draw-system
Input: "Show how our API gateway connects to auth, payment, and notification services with PostgreSQL."
Output: Mermaid flowchart TD with component types, protocols, and layers
```

### Generate Quick Mermaid

```
Activate: visual-chief
Command: *draw-mermaid
Input: "Quick diagram of our ETL pipeline from Fireflies to knowledge base."
Output: Mermaid LR flowchart embedded in markdown
```

---

## Structure

```
squads/visual-architect/
├── config.yaml
├── README.md
├── CHANGELOG.md
├── ARCHITECTURE.md
├── agents/
│   ├── visual-chief.md         (T0 - Orchestrator)
│   ├── funnel-mapper.md        (T1 - Funnel Specialist)
│   ├── journey-designer.md     (T1 - Journey Specialist)
│   ├── excalidraw-engineer.md  (T1 - Excalidraw JSON Specialist)
│   └── system-visualizer.md    (T1 - Architecture Specialist)
├── tasks/
│   ├── draw-funnel.md
│   ├── draw-journey.md
│   ├── draw-system.md
│   ├── draw-excalidraw.md
│   ├── draw-mermaid.md
│   └── convert-format.md
├── checklists/
│   ├── excalidraw-quality.md
│   └── funnel-completeness.md
├── knowledge/
│   ├── excalidraw-spec.md
│   ├── color-palette.md
│   ├── funnel-templates.md
│   └── journey-templates.md
├── templates/
└── data/
```

---

## Key Features

- **Format Router:** visual-chief selects the best output format based on diagram type, complexity, and user preference
- **4-Color Design System:** Consistent palette across all diagram types (blue, amber, green, red)
- **Excalidraw Native:** Full JSON specification embedded in the excalidraw-engineer agent with bidirectional binding validation
- **Funnel Intelligence:** Stage templates with benchmark metrics, copy requirements, role assignments, and revenue calculations
- **Journey Mapping:** Multi-dimensional swim lane layout with emotional curve, pain points, and moments of truth
- **Quality Gates:** Automated checklists validate JSON integrity, binding correctness, and business completeness

---

## Integration

### Workspace Integration

- **Level:** read_only
- **Read paths:** `workspace/businesses/`, `workspace/comercial/`, `workspace/delivery/`
- **Write paths:** none
- **Rationale:** Reads workspace business context for diagram alignment; no write operations

### Agent Routing

| Request Type | Routed To |
|-------------|-----------|
| Sales funnel | funnel-mapper |
| Customer journey | journey-designer |
| System architecture | system-visualizer |
| Excalidraw JSON (direct) | excalidraw-engineer |
| Quick diagram / documentation | draw-mermaid task |

---

## Getting Started

1. Activate `visual-chief` agent
2. Describe what you need to diagram
3. The chief selects format and routes to the correct specialist
4. Specialist generates the diagram
5. Output passes quality checklist before delivery

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-03-28 | Initial release: 5 agents, 6 tasks, 4 knowledge files, 2 checklists |
