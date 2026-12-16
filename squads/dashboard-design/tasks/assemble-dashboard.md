# assemble-dashboard

> Step 5 do workflow de construcao

## Input
- Components implementados (output de component-architecture)
- Data layer conectado (output de data-layer)

## Procedure
Aplicar **Incremental Build** (do Claude):
1. Dashboard skeleton primeiro
2. KPI cards
3. Charts
4. Interatividade (filter, drill-down, hover)
5. Dark/light mode

Aplicar **Generative UI Loop** (do Claude):
- Prompt → render → interact → refine → repeat
- Cada widget passa pelo loop ate aprovacao visual

Aplicar **AutoFix Pipeline** (do v0):
1. AST Analysis — parse componentes usados
2. Import Resolution — mapear imports corretos
3. Validation — garantir zero erros de import/tipo

## Output
- Dashboard funcional com dados reais
- Todos widgets conectados e interativos
- Dark/light mode funcionando
- Responsive (desktop + tablet)

## Agents
- `frontend-builder` (implementacao)
- `ui-craftsman` (validacao visual)
- `accessibility-auditor` (WCAG check)

## Quality Gate
GATE-04 + GATE-05
