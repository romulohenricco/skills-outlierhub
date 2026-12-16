# Design System Squad - Tech Stack

## Core Stack

| Tool | Purpose | Used By |
|---|---|---|
| Tailwind CSS v4 | token-first styling via `@theme` | @design-chief |
| shadcn/ui Registry | component distribution and bootstrap | @design-chief |
| TypeScript | component and metadata contracts | @design-chief |
| Storybook | component docs and review | @design-chief |
| Chromatic | visual regression checks | @design-chief |
| Style Dictionary / DTCG | token export pipelines | @design-chief |

## Governance & Ops

| Tool | Purpose | Used By |
|---|---|---|
| Vale | copy governance lint | @design-chief |
| GitHub Actions | deterministic CI checks | @design-chief |
| WCAG reference data | accessibility gates and audits | @design-chief |

## AI Readiness

| Tool | Purpose | Used By |
|---|---|---|
| `metadata/components.json` | AI-readable component catalog | @design-chief |
| MCP server skeleton | tool-ready DS artifacts exposure | @design-chief |
| `workspace/ui/registry.json` | registry sync source | @design-chief |

## Output Paths

```yaml
output_paths:
  domains_design_system: workspace/domains/design-system/
  system_foundations: workspace/system/foundations/
  ui_registry: workspace/ui/registry.json
  squad_artifacts: squads/design-ops/
```

## Scope Boundary

Out of scope for this squad:

- logo creation
- brand strategy/pricing
- thumbnails, photography, video editing

These domains are handled in `squads/brand`, `squads/photo-lab`, `squads/face-forge` and `squads/video-loops`.
