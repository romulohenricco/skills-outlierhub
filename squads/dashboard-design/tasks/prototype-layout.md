# prototype-layout

> Step 2 do workflow de construcao

## Input
- Dashboard spec (output de spec-dashboard)

## Procedure
Aplicar principio **Static-First** (do v0):
1. Gerar UI estatico com dados MOCK primeiro
2. Nao conectar dados reais nesta fase
3. Focar em layout, hierarquia visual, flow de leitura

Usar template **Widget Prompting** (procedure widget-prompting-template) para cada widget.

## Output
- Layout estatico com dados mock
- Cada widget renderizado com placeholder data
- Validacao visual: F-pattern, 3-second rule, density check

## Agents
- `ui-craftsman` (wireframes + prototype)
- `output-visionary` (validacao do visual)

## Quality Gate
GATE-02: Sabemos o que o usuario precisa decidir?
