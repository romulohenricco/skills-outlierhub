# data-layer

> Step 4 do workflow de construcao

## Input
- Component tree (output de component-architecture)
- Supabase schema (infrastructure/migrations/)
- Existing server.js (dashboard/server.js)

## Procedure
Aplicar **Specification-Driven** (do Claude):
- Incluir API specs/schemas como contexto
- Cada endpoint declarado com request/response types

Aplicar **Real Data First** (do Claude):
- Usar datasets reais exportados como JSON fixtures
- Nunca prototipar com dados fake quando reais existem

Aplicar **Three-Layer Transformation** (Eleken):
1. Raw Data → API/DB (backend)
2. Business Metrics → formulas, scores (transformation)
3. Actionable Insights → visual + context + CTA (dashboard)

## Output
- Hooks (padrão `useApi`) para cada endpoint
- API routes novas ou modificadas
- Real-time subscriptions (SSE/WebSocket) onde necessario
- Semantic layer: business definition + formula + source para cada metrica

## Agents
- `data-pipeline-eng` (API + backend)
- `semantic-layer-architect` (semantic definitions)
- `kpi-architect` (formula validation)
