# Chart Selection Tree

> Técnica inspirada em v0 e Claude.
> Validado contra: chart-selector.md (Preattentive Processing NN/g)

## Decision Tree

```
Metrica temporal (trend)?
  └─ Cumulativo? → Area Chart
  └─ Comparativo? → Line Chart
  └─ Real-time? → Line Chart (isAnimationActive=false)

Metrica categorica?
  └─ Poucos items (<7)? → Bar Chart
  └─ Muitos items (>7)? → Horizontal Bar
  └─ Ranking? → Bar Chart (sorted)

Proporcao/distribuicao?
  └─ 2-5 segments? → Donut Chart
  └─ >5 segments? → Treemap

Correlacao?
  └─ 2 variaveis? → Scatter Plot
  └─ 3+ variaveis? → Bubble Chart

Status/saude?
  └─ Binary (ok/not ok)? → Semaforo/Badge
  └─ Escala (0-100)? → Progress Ring/Gauge (max 1 por tela)
  └─ Multi-dimensional? → Radar Chart
```

## Preattentive Hierarchy (NN/g)

| Rank | Atributo | Eficacia | Usar para |
|------|----------|----------|-----------|
| 1 | Length | MAIS eficaz | Bar charts (qualquer comparacao) |
| 2 | 2D Position | Segundo | Line, Scatter (trends, correlacoes) |
| 3 | Area | Impreciso | Treemap, Bubble (com cautela) |
| 4 | Angle | Impreciso | Pie/Donut, Gauge (EVITAR quando possivel) |
| 5 | Color | So categorias | Grouping (NUNCA quantitativo) |

## Minimum Viable Chart Set

"Line + Big Number + Table cobre ~90% dos use cases."

## Regras
1. Max 2-3 chart types por pagina (consistencia)
2. Sparkline inline e o pattern mais subutilizado e eficiente
3. Radial gauge: max 1 por tela, sempre com Big Number texto
4. Nunca pie chart com >4 categorias
5. Nunca 3D, nunca dual Y-axis sem justificativa
6. Usado por: `chart-selector` (validacao), `output-visionary` (proposta)
