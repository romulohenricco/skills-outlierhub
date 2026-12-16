# Visual Architect Color Palette

**Knowledge ID:** `color-palette`
**Version:** 1.0.0
**Last Updated:** 2026-03-28
**Used By:** All visual-architect agents

---

## Design System Rule

**Maximum 4 accent colors per diagram.** Use fills for backgrounds, accents for borders/strokes. Neutrals do not count toward the 4-color limit.

---

## Accent Colors (Stroke/Border)

| Name | Hex | Usage |
|------|-----|-------|
| Blue | `#4a9eed` | Primary stages, touchpoints, default |
| Amber | `#f59e0b` | Decision points, warnings, neutral emotion |
| Green | `#22c55e` | Positive paths, success, positive emotion |
| Red | `#ef4444` | Drop-off, errors, negative paths, negative emotion |

---

## Fill Colors (Background)

| Name | Hex | Pairs With | Usage |
|------|-----|------------|-------|
| Light Blue | `#a5d8ff` | Blue stroke | Standard stage background |
| Light Green | `#b2f2bb` | Green stroke | Positive/success background |
| Light Orange | `#ffd8a8` | Amber stroke | Decision/warning background |
| Light Red | `#ffc9c9` | Red stroke | Negative/error background |

---

## Neutrals

| Name | Hex | Usage |
|------|-----|-------|
| Stroke Default | `#1e1e1e` | Default text and border color |
| Text Default | `#1e1e1e` | All text elements |
| Background | `#ffffff` | Canvas and element background |
| Muted | `#868e96` | Secondary text, infrastructure layer, annotations |

---

## Application Per Diagram Type

### Sales Funnels

| Element | Stroke | Fill |
|---------|--------|------|
| Funnel stages | `#4a9eed` | `#a5d8ff` |
| Decision points | `#f59e0b` | `#ffd8a8` |
| Positive path (close, upsell) | `#22c55e` | `#b2f2bb` |
| Negative path (drop-off, churn) | `#ef4444` | `#ffc9c9` |
| Stage labels | `#1e1e1e` | transparent |
| Metric labels | `#868e96` | transparent |

### Customer Journeys

| Element | Stroke | Fill |
|---------|--------|------|
| Phase headers | `#4a9eed` | `#a5d8ff` |
| Touchpoints | `#4a9eed` | transparent |
| Positive emotion | `#22c55e` | `#b2f2bb` |
| Negative emotion | `#ef4444` | `#ffc9c9` |
| Neutral emotion | `#f59e0b` | `#ffd8a8` |
| Pain points | `#ef4444` | transparent |
| Opportunities | `#22c55e` | transparent |

### System Architecture

| Element | Stroke | Fill |
|---------|--------|------|
| Services (application layer) | `#22c55e` | `#b2f2bb` |
| Databases (data layer) | `#f59e0b` | `#ffd8a8` |
| User interfaces (presentation) | `#4a9eed` | `#a5d8ff` |
| Infrastructure | `#868e96` | transparent |
| External services | `#ef4444` | `#ffc9c9` |
| Arrows/connections | `#1e1e1e` | transparent |

---

## Excalidraw Styling Defaults

```json
{
  "strokeColor": "#1e1e1e",
  "backgroundColor": "transparent",
  "fillStyle": "solid",
  "strokeWidth": 2,
  "strokeStyle": "solid",
  "roughness": 1,
  "opacity": 100
}
```

### Roughness Settings

| Value | Name | When to Use |
|-------|------|-------------|
| 0 | Precise | Technical architecture diagrams |
| 1 | Slight Sketch | Business diagrams (default) |
| 2 | Sketchy | Never for business diagrams |

### Fill Style Settings

| Value | When to Use |
|-------|-------------|
| solid | Business diagrams (default, recommended) |
| hachure | Informal/creative diagrams |
| cross-hatch | Emphasis or special elements |
