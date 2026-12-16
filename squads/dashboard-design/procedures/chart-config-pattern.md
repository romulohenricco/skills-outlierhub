# ChartConfig Pattern (shadcn/ui v3)

> Técnica inspirada em v0 e Claude.
> Aplicavel a: frontend-builder, component-specifier

## Pattern

Config desacoplada de dados. 1 chartConfig por metrica, reusavel entre views.

```typescript
import { type ChartConfig } from "@/components/ui/chart"

const chartConfig = {
  coverage: {
    label: "Cobertura IA",
    color: "var(--chart-1)",
    theme: {
      light: "oklch(0.646 0.222 41.116)",
      dark: "oklch(0.268 0.058 322.723)"
    }
  },
  automation: {
    label: "Automacao",
    color: "var(--chart-2)",
  },
  manual: {
    label: "Manual",
    color: "var(--chart-3)",
  }
} satisfies ChartConfig
```

## CSS Variables (3-Layer)

```css
/* Layer 1: Semantic tokens */
:root {
  --chart-1: oklch(0.646 0.222 41.116);
  --chart-2: oklch(0.6 0.2 250);
  --chart-3: oklch(0.5 0.1 200);
}

.dark {
  --chart-1: oklch(0.268 0.058 322.723);
  --chart-2: oklch(0.3 0.1 250);
  --chart-3: oklch(0.4 0.05 200);
}
```

## Uso no componente

```tsx
<ChartContainer config={chartConfig}>
  <BarChart data={data} accessibilityLayer>
    <Bar dataKey="value" fill="var(--color-coverage)" />
    <ChartTooltip content={<ChartTooltipContent />} />
  </BarChart>
</ChartContainer>
```

## Regras
1. NUNCA hardcodar cores em componentes — sempre via chartConfig
2. SEMPRE incluir `accessibilityLayer` em charts
3. SEMPRE incluir `theme` com light + dark variants
4. 1 chartConfig por metrica, NAO por componente
5. Usado por: `frontend-builder` (implementacao), `component-specifier` (spec)

## Beneficios
- Dark/light mode automatico
- Consistencia de cores entre views
- Tooltips automaticos com labels corretos
- Acessibilidade built-in
