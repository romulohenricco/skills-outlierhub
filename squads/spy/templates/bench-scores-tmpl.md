> **DEPRECATED:** This template has been renamed to `bench-codebase-scores-tmpl.md` (codebase-specific). Use the universal templates for non-codebase comparisons.

# Benchmark Pratico - {COMPETITOR} vs Mega Brain ({SCENARIO_COUNT} Cenarios)

Data: {DATE}

## Metodo

- Benchmark {METHOD_TYPE}: **{METHOD_DESCRIPTION}**.
- Cenarios: {SCENARIOS_LIST}.
- {METHOD_DISCLAIMER}

## Medicoes executadas (Mega Brain)

- validate:parity: {PARITY_RESULT}
- {ACTIVATION_METRICS}

## Resultado por cenario

{FOR_EACH_SCENARIO}
### {SCENARIO_NAME}

| Eixo | Mega Brain | {COMPETITOR} | Delta (MEGABRAIN-{COMPETITOR}) |
| --- | ---: | ---: | ---: |
| Delivery Control | {MEGABRAIN_CONTROL} | {COMP_CONTROL} | {DELTA_CONTROL} |
| QA Strength | {MEGABRAIN_QA} | {COMP_QA} | {DELTA_QA} |
| Automation Index | {MEGABRAIN_AUTO} | {COMP_AUTO} | {DELTA_AUTO} |
| Orchestration Depth | {MEGABRAIN_DEPTH} | {COMP_DEPTH} | {DELTA_DEPTH} |
| Drift Risk (menor melhor) | {MEGABRAIN_DRIFT} | {COMP_DRIFT} | {DELTA_DRIFT} |

Metrica estrutural observada:

- Mega Brain: steps={MEGABRAIN_STEPS}, agents={MEGABRAIN_AGENTS}, outputs={MEGABRAIN_OUTPUTS}, decision_points={MEGABRAIN_DECISIONS}
- {COMPETITOR}: steps={COMP_STEPS}, agents={COMP_AGENTS}, outputs={COMP_OUTPUTS}, decision_points={COMP_DECISIONS}
{END_FOR_EACH}

## Leitura objetiva

{OBJECTIVE_READING}

## Arquivos gerados

{GENERATED_FILES_LIST}
