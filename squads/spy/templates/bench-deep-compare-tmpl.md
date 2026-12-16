# {COMPETITOR} vs Mega Brain {MEGABRAIN_VERSION} - Comparacao Profunda Componente a Componente

Data: {DATE}
Objetivo: Analise tecnica exaustiva com codigo, exemplos e diferencas operacionais
Status: documento privado local (nao comitar)

---

## Metodo de comparacao

1. {COMPETITOR}: {SOURCE_METHOD}
2. Mega Brain: extraido diretamente dos YAML embutidos nos agentes e YAML de workflows locais
3. Mapeamento feito em 3 niveis:
   - Equivalente forte
   - Equivalente parcial
   - Sem equivalente direto

---

## Inventario real atual

### {COMPETITOR}

| Componente | Quantidade |
|------------|------------|
| Agents | {COMP_AGENTS} |
| Workflows | {COMP_WORKFLOWS} |
| Tasks/Commands | {COMP_TASKS} |
| Templates | {COMP_TEMPLATES} |

### Mega Brain {MEGABRAIN_VERSION}

| Componente | Quantidade |
|------------|------------|
| Agents | {MEGABRAIN_AGENTS} |
| Workflows | {MEGABRAIN_WORKFLOWS} |
| Tasks | {MEGABRAIN_TASKS} |
| Commands | {MEGABRAIN_COMMANDS} |
| Templates | {MEGABRAIN_TEMPLATES} |

---

<!-- Repetir a secao abaixo para CADA componente comparado -->
<!-- Numerar sequencialmente: 1, 2, 3... -->

## {N}. COMPONENT: {COMP_NAME} ({COMPETITOR}) vs {MEGABRAIN_NAME} (Mega Brain)

### {N}.1 Definicao / Configuracao

**{COMPETITOR} {COMP_NAME}:**
```yaml
{COMPETITOR_CONFIG_BLOCK}
```

**Mega Brain {MEGABRAIN_NAME}:**
```yaml
{MEGABRAIN_CONFIG_BLOCK}
```

### {N}.2 Analise

| Aspecto | {COMPETITOR} | Mega Brain | Vencedor |
|---------|-------------|------|----------|
| {ASPECTO_1} | {COMP_VAL_1} | {MEGABRAIN_VAL_1} | {WINNER_1} |
| {ASPECTO_2} | {COMP_VAL_2} | {MEGABRAIN_VAL_2} | {WINNER_2} |
| {ASPECTO_3} | {COMP_VAL_3} | {MEGABRAIN_VAL_3} | {WINNER_3} |
| {ASPECTO_4} | {COMP_VAL_4} | {MEGABRAIN_VAL_4} | {WINNER_4} |
| {ASPECTO_5} | {COMP_VAL_5} | {MEGABRAIN_VAL_5} | {WINNER_5} |

### {N}.3 Delta Summary

- **{COMPETITOR} vantagens:** {COMP_ADVANTAGES}
- **Mega Brain vantagens:** {MEGABRAIN_ADVANTAGES}
- **Recomendacao de absorcao:** {ABSORPTION_RECOMMENDATION}

---

<!-- FIM do bloco repetido por componente -->

## Matriz 1:1 - Agentes (consolidada)

| {COMPETITOR} agent | Mega Brain equivalente | Nivel | Diferencas principais |
| --- | --- | --- | --- |
{AGENT_MATRIX_ROWS}

## Matriz 1:1 - Workflows (consolidada)

| {COMPETITOR} workflow | Mega Brain equivalente | Nivel | Diferencas principais |
| --- | --- | --- | --- |
{WORKFLOW_MATRIX_ROWS}

## Gaps Mega Brain (sem equivalente em {COMPETITOR})

{MEGABRAIN_DIFFERENTIALS}

## Gaps {COMPETITOR} (sem equivalente em Mega Brain)

{COMPETITOR_DIFFERENTIALS}

## Score final

| Dimensao | {COMPETITOR} | Mega Brain | Peso |
|----------|-------------|------|------|
| Agentes | {SCORE_AGENTS_COMP}/10 | {SCORE_AGENTS_MEGABRAIN}/10 | 25% |
| Workflows | {SCORE_WF_COMP}/10 | {SCORE_WF_MEGABRAIN}/10 | 25% |
| Tasks/Commands | {SCORE_TASKS_COMP}/10 | {SCORE_TASKS_MEGABRAIN}/10 | 20% |
| Automacao/Hooks | {SCORE_AUTO_COMP}/10 | {SCORE_AUTO_MEGABRAIN}/10 | 15% |
| Documentacao/Templates | {SCORE_DOCS_COMP}/10 | {SCORE_DOCS_MEGABRAIN}/10 | 15% |
| **Total ponderado** | **{TOTAL_COMP}** | **{TOTAL_MEGABRAIN}** | 100% |

## Leitura objetiva

{OBJECTIVE_READING}

## Recomendacoes

{RECOMMENDATIONS}
