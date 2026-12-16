# Widget Prompting Template

> Técnica inspirada em v0 e Claude.

## Quando usar
Para CADA widget do dashboard, antes de implementar.

## Template

```
Build [widget name] showing:
- [metric 1 with data format]
- [metric 2 with data format]
- [interaction: filter/sort/click/hover]

Used by [persona],
in [context: device, moment, frequency],
to [decision they need to make].

Constraints:
- [responsive rule]
- [color coding rule]
- [layout rule]
- [data source: Supabase table/view or API endpoint]

Tech:
- React + TypeScript
- shadcn/ui ChartContainer
- Recharts v3
- Tailwind CSS v4
- CSS variables for theming
```

## Exemplo aplicado (empresa de exemplo)

```
Build HealthScoreGauge showing:
- Health Score 0-100 (composite from 5 metrics)
- 5 mini-pills with individual metric status
- interaction: click opens breakdown modal

Used by the CEO,
in context: desktop, Monday morning before weekly, 3 seconds max,
to decide: "Is the business healthy or do I need to intervene?"

Constraints:
- Must be readable in 3 seconds (3-second rule)
- Green(60-100) / Yellow(30-60) / Red(0-30)
- Center of above-the-fold, max 280px
- Data source: /api/business-kpis + /api/operations + /api/automation-status

Tech:
- React + TypeScript
- SVG radial gauge (custom, not Recharts)
- Tailwind CSS v4
- CSS variables: --app-health-healthy, --app-health-degraded, --app-health-critical
```

## Regras
1. NUNCA implementar widget sem preencher o template primeiro
2. O campo "decision they need to make" e OBRIGATORIO — sem decisao, sem widget
3. O campo "context" define responsividade e performance target
4. Usado por: `ui-craftsman`, `frontend-builder`, `output-visionary`
