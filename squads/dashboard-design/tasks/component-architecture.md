# component-architecture

> Step 3 do workflow de construcao

## Input
- Prototipo aprovado (output de prototype-layout)

## Procedure
Aplicar **ChartConfig Pattern** (do shadcn/ui v3):

```typescript
const chartConfig = {
  metric_name: {
    label: "Human Readable",
    color: "var(--chart-1)",
    theme: { light: "oklch(...)", dark: "oklch(...)" }
  }
} satisfies ChartConfig
```

Aplicar **Registry Pattern** (do v0):
- Criar registry com todos componentes do dashboard
- Cada componente declarado com props, states, tokens

Aplicar **Cross-Artifact Pattern** (do Claude):
- Cada widget = 1 componente isolado
- Comunicacao via props ou events, nunca acoplamento direto

## Output
- Component tree completo
- ChartConfig objects para cada metrica
- CSS tokens (3-layer: semantic → component → chart)
- Registry de componentes

## Agents
- `component-specifier` (specs de cada componente)
- `color-semanticist` (tokens CSS)
- `chart-selector` (validacao de chart types)

## Quality Gate
GATE-03: Cada numero tem nome, formula e threshold?
