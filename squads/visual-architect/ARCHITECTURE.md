# Visual Architect Squad - Architecture

**Version:** 1.0.0
**Last Updated:** 2026-03-28

---

## Overview

The visual-architect squad follows a hub-and-spoke architecture where the visual-chief (T0) acts as the routing hub, and four specialist agents (T1) handle specific diagram types.

---

## Agent Topology

```
                         User Request
                              |
                              v
                    +-------------------+
                    |   visual-chief    |
                    |   (T0 Router)     |
                    +-------------------+
                     /    |    |     \
                    /     |    |      \
                   v      v    v       v
          +--------+ +--------+ +--------+ +--------+
          | funnel | |journey | |system  | |excali  |
          | mapper | |designer| |visual  | |draw    |
          |  (T1)  | |  (T1)  | |  (T1)  | |eng(T1) |
          +--------+ +--------+ +--------+ +--------+
               |          |          |          ^
               |          |          |          |
               +----------+----------+----------+
                          |
                    (layout spec handoff)
```

---

## Routing Heuristics

The visual-chief selects the specialist and output format using these rules:

| ID | Rule | Result |
|----|------|--------|
| VA-H-001 | Sales funnel WITH metrics AND copy | funnel-mapper + Excalidraw |
| VA-H-002 | System architecture WITH > 10 components | system-visualizer + Mermaid |
| VA-H-003 | User explicitly requests format | Use requested format |
| VA-H-004 | Diagram needs interactivity | SVG/HTML output |
| VA-H-005 | Diagram for documentation/README | Mermaid or ASCII |
| VA-H-006 | User says "quick" or "simple" | Mermaid (fastest) |
| VA-H-007 | Customer journey WITH emotional states | journey-designer + Excalidraw |

---

## Data Flow

### Funnel Request

```
User -> visual-chief -> funnel-mapper -> excalidraw-engineer -> visual-chief -> User
                         (layout)         (JSON)               (validation)
```

### Journey Request

```
User -> visual-chief -> journey-designer -> excalidraw-engineer -> visual-chief -> User
                         (layout)            (JSON)               (validation)
```

### System Architecture Request

```
User -> visual-chief -> system-visualizer -> User (Mermaid)
                              or
                         system-visualizer -> excalidraw-engineer -> visual-chief -> User
```

### Quick Mermaid Request

```
User -> visual-chief -> system-visualizer -> User (Mermaid direct)
```

---

## File Dependencies

```
config.yaml
    |
    +-- agents/visual-chief.md
    |       |-- tasks/draw-funnel.md
    |       |-- tasks/draw-journey.md
    |       |-- tasks/draw-system.md
    |       |-- tasks/draw-excalidraw.md
    |       |-- tasks/draw-mermaid.md
    |       +-- tasks/convert-format.md
    |
    +-- agents/funnel-mapper.md
    |       |-- tasks/draw-funnel.md
    |       |-- knowledge/funnel-templates.md
    |       +-- checklists/funnel-completeness.md
    |
    +-- agents/journey-designer.md
    |       |-- tasks/draw-journey.md
    |       +-- knowledge/journey-templates.md
    |
    +-- agents/excalidraw-engineer.md
    |       |-- tasks/draw-excalidraw.md
    |       |-- knowledge/excalidraw-spec.md
    |       +-- checklists/excalidraw-quality.md
    |
    +-- agents/system-visualizer.md
            |-- tasks/draw-system.md
            +-- tasks/draw-mermaid.md

Shared knowledge:
    +-- knowledge/color-palette.md (used by all agents)
    +-- knowledge/excalidraw-spec.md (used by excalidraw-engineer, visual-chief)
```

---

## Quality Gates

| Gate | ID | Placement | Type | Used By |
|------|-----|-----------|------|---------|
| Excalidraw JSON Validation | VA-QG-001 | Exit | Automated | excalidraw-engineer |
| Funnel Completeness | VA-QG-002 | Exit | Automated | funnel-mapper |

### VA-QG-001 Scoring

| Category | Weight |
|----------|--------|
| JSON Structure | 30 |
| Element IDs | 20 |
| Arrow Bindings | 25 |
| Label Pattern | 15 |
| Design System | 5 |
| Layout Quality | 3 |
| Completeness | 2 |

Pass: 100 | Review: 90 | Fail: < 90

---

## Design System

4 accent colors maximum per diagram:

| Color | Hex | Role |
|-------|-----|------|
| Blue | #4a9eed | Primary stages, touchpoints |
| Amber | #f59e0b | Decision points, neutral emotion |
| Green | #22c55e | Positive paths, success |
| Red | #ef4444 | Negative paths, drop-off |

---

## Output Formats

| Format | Extension | Best For | Generator |
|--------|-----------|----------|-----------|
| Excalidraw | .excalidraw | Rich diagrams, presentations | excalidraw-engineer |
| Mermaid | .md (code block) | Documentation, inline rendering | system-visualizer |
| SVG | .svg | Web embedding, interactive | excalidraw-engineer |
| ASCII | text | Terminal output, comments | system-visualizer |
