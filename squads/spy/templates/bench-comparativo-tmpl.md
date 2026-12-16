> **DEPRECATED:** This template has been renamed to `bench-codebase-comparativo-tmpl.md` (codebase-specific). Use the universal templates for non-codebase comparisons.

# {COMPETITOR} vs Mega Brain {MEGABRAIN_VERSION} - Comparativo Profundo (Privado)

Data: {DATE}
Escopo: comparacao tecnica profunda de agentes, workflows e capacidades operacionais
Status: documento privado local (nao comitar)

## Fontes (oficiais)

- {COMPETITOR} repo: {REPO_URL}
- {COMPETITOR} docs: {DOCS_URL}
- Mega Brain local:
  - `mega-brain-core/development/agents/`
  - `mega-brain-core/development/workflows/`
  - `mega-brain-core/development/tasks/`

## Metodo de comparacao

1. {COMPETITOR}: {SOURCE_METHOD}
2. Mega Brain: extraido diretamente dos YAML embutidos nos agentes e YAML de workflows locais
3. Mapeamento feito em 3 niveis:
   - Equivalente forte
   - Equivalente parcial
   - Sem equivalente direto

## Inventario real atual

### {COMPETITOR}

| Componente | Quantidade |
|------------|------------|
| Agents | {COMP_AGENTS} |
| Workflows | {COMP_WORKFLOWS} |
| Tasks/Commands | {COMP_TASKS} |
| Templates | {COMP_TEMPLATES} |

**Agentes:**
{COMP_AGENT_LIST}

**Workflows:**
{COMP_WORKFLOW_LIST}

### Mega Brain {MEGABRAIN_VERSION}

| Componente | Quantidade |
|------------|------------|
| Agents | {MEGABRAIN_AGENTS} |
| Workflows | {MEGABRAIN_WORKFLOWS} |
| Tasks | {MEGABRAIN_TASKS} |
| Commands | {MEGABRAIN_COMMANDS} |
| Templates | {MEGABRAIN_TEMPLATES} |

**Agentes locais:**
{MEGABRAIN_AGENT_LIST}

**Workflows locais:**
{MEGABRAIN_WORKFLOW_LIST}

## Matriz 1:1 - Agentes

| {COMPETITOR} agent | Mega Brain equivalente | Nivel | Diferencas principais |
| --- | --- | --- | --- |
{AGENT_MATRIX_ROWS}

## Matriz 1:1 - Workflows

| {COMPETITOR} workflow | Mega Brain equivalente | Nivel | Diferencas principais |
| --- | --- | --- | --- |
{WORKFLOW_MATRIX_ROWS}

## Gaps Mega Brain (sem equivalente em {COMPETITOR})

{MEGABRAIN_DIFFERENTIALS}

## Gaps {COMPETITOR} (sem equivalente em Mega Brain)

{COMPETITOR_DIFFERENTIALS}

## Leitura objetiva

{OBJECTIVE_READING}

## Recomendacoes

{RECOMMENDATIONS}
