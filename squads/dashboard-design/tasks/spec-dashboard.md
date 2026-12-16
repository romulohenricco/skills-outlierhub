# spec-dashboard

> Step 1 do workflow de construcao

## Input
- Metricas disponiveis (01-data-inventory.yaml)
- Personas (02-personas.yaml ou contexto do buyer)
- Constraints (stack, timeline, budget)

## Procedure
Usar template **3 Core Inputs** (do v0):

```
Product Surface: [tipo de dashboard, dominio, metricas-chave]
Context: [quem usa, quando, por que, com que frequencia]
Constraints: [stack, performance targets, responsive, dark/light]
```

## Output
- Dashboard spec com 3 Core Inputs formatados
- Lista de widgets planejados com metrica + chart type
- Prioridade: above-the-fold vs scroll vs drill-down

## Agents
- `question-definer` (perguntas de negocio)
- `kpi-architect` (hierarquia de metricas)
- `ia-designer` (information architecture)

## Quality Gate
GATE-01: Temos 5+ metricas de valor de negocio?
