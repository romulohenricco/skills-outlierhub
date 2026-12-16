# Task: Deep Component-by-Component Comparison (Autonomous)

## Task Anatomy

| Field | Value |
|-------|-------|
| **Task ID** | `bench-deep-compare` |
| **Version** | `1.0.0` |
| **Status** | `pending` |
| **Responsible Executor** | `bench-analyst` |
| **Execution Type** | `Agent` |
| **Model** | `claude-sonnet-5-5` |
| **Haiku Eligible** | `false` |
| **Estimated Duration** | `25-40min` |

## Metadata
```yaml
id: bench-deep-compare
name: "Deep Component-by-Component Comparison"
category: benchmark
agent: bench-analyst
elicit: false
autonomous: true
estimated_duration: "25-40min"
description: "Side-by-side deep analysis of every structural dimension between Mega Brain and competitor with actual code/config blocks"
```

## Purpose

Produce an exhaustive, component-by-component deep comparison between Mega Brain and a
competitor framework. Unlike the quick comparison (matrices and counts), this task
extracts **actual code blocks, YAML configs, and output templates** from both frameworks
and places them side-by-side for direct analysis.

This is the task that produced the PAI 779-line deep analysis document.

## Input

| Input | Type | Required | Source |
|-------|------|----------|--------|
| `competitor_name` | string | YES | Elicited or pipeline param |
| `competitor_source_path` | string | YES | Local clone path or docs URL |
| `megabrain_root` | string | YES | Auto-detected (`mega-brain-core/`) |
| `comparison_data` | object | NO | Output from `bench-quick-compare` (matrices) |
| `agent_command_inventory` | JSON | NO | `docs/bench/{competitor}/appendix-megabrain-agent-command-inventory.json` |

## Output

| Output | Format | Destination |
|--------|--------|-------------|
| Deep comparison report | Markdown | `docs/bench/{competitor}/{competitor}-vs-megabrain-comparacao-profunda.md` |
| Agent personas comparison | Markdown | `docs/bench/{competitor}/{competitor}-vs-megabrain-agent-personas-comparacao.md` |

## Prerequisites

- [ ] Competitor repo cloned locally at `.bench-repos/{competitor}/`
- [ ] Mega Brain agent definitions accessible at `mega-brain-core/development/agents/`
- [ ] At least a quick comparison exists (recommended but not blocking)

## Reference

See `docs/bench/pai/pai-vs-megabrain-comparacao-profunda.md` for the canonical output format (779 lines).

---

## CRITICAL: Local Clone Rule

**Every benchmark MUST work from a locally cloned repository.**

```
IF .bench-repos/{competitor}/ does NOT exist AND repo_url is available:
  ACTION: Bash("git clone --depth 1 {repo_url} .bench-repos/{competitor}")

IF .bench-repos/{competitor}/ exists:
  ACTION: Bash("ls .bench-repos/{competitor}/") to verify
  STORE: competitor_root = .bench-repos/{competitor}/

ELSE:
  HALT: "Cannot run deep comparison without local clone."

All subsequent steps use Glob/Read on competitor_root (.bench-repos/{competitor}/).
NEVER use WebFetch for competitor structural data.
NEVER estimate. NEVER invent file contents.
```

---

## Veto Conditions

The task MUST NOT execute (or must HALT immediately) if:

1. **No competitor source available** -- Cannot produce side-by-side code blocks without actual competitor source files. A docs-only summary is NOT a deep comparison.
2. **Competitor has fewer than 2 agent definitions** -- If the framework is too minimal to warrant deep analysis, use `bench-quick-compare` instead.
3. **Mega Brain agent files not found** -- If `mega-brain-core/development/agents/` is empty or missing, the Mega Brain side of the comparison cannot be populated. Run `bench-inventory` first.
4. **Output file already exists and is less than 48h old** -- Do not overwrite a recent deep analysis unless explicitly requested with `--force`.

---

## Autonomous Execution Protocol

This task runs WITHOUT user interaction. Execute all steps sequentially,
extract real code/config from both frameworks, generate side-by-side analysis,
and write output files. Report completion with summary statistics.

**CRITICAL RULES:**
- Every claim MUST be backed by actual code/config extracted from source files
- NO invented examples -- if a feature does not exist, state "Not implemented"
- Winner analysis per aspect must cite the specific advantage
- All YAML/code blocks must be verbatim extracts, not paraphrased
- PT-BR for analysis text, English for code/config blocks (matching source language)

---

## Step 1: Load Mega Brain Agent Definitions

```
ACTION: Glob("mega-brain-core/development/agents/*.md")
STORE: megabrain_agent_files[]

For EACH megabrain_agent_file:
  ACTION: Read(file_path)
  EXTRACT:
    - agent.id, agent.name, agent.title
    - persona_profile (archetype, communication style, vocabulary)
    - commands[] (full list with descriptions)
    - whenToUse / tier
    - output format requirements (if any)
    - core principles / methodology
  STORE: megabrain_agents[agent.id] = extracted_data
```

---

## Step 2: Load Competitor Agent Definitions

```
NOTE: competitor_root = .bench-repos/{competitor}/ (from clone rule above)

ACTION: Glob(".bench-repos/{competitor}/**/agents/**") OR
        Glob(".bench-repos/{competitor}/**/personas/**") OR
        Glob(".bench-repos/{competitor}/**/roles/**")
STORE: comp_agent_files[]

For EACH comp_agent_file:
  ACTION: Read(file_path)
  EXTRACT:
    - Agent name, role, title
    - Persona definition (backstory, voice settings, personality)
    - Commands or capabilities
    - Output format requirements
    - Methodology or principles
    - Any unique features (voice, micro-cycles, etc.)
  STORE: comp_agents[agent_id] = extracted_data

IF comp_agent_files.length == 0:
  TRY: Grep(".bench-repos/{competitor}/", "agent|persona|role", type="md,yaml,json")
  EXTRACT: Agent-like definitions from whatever structure exists
```

---

## Step 3: Agent Persona Deep Comparison

For EACH agent pair (competitor agent mapped to Mega Brain equivalent):

```
WRITE section:
  ## {N}. AGENT: {comp_agent_name} ({competitor}) vs {megabrain_agent_name} (Mega Brain)

  ### {N}.1 Definicao de Persona

  **{competitor} {comp_agent_name}:**
  ```yaml
  {verbatim YAML extract from competitor agent definition}
  ```

  **Mega Brain {megabrain_agent_name}:**
  ```yaml
  {verbatim YAML extract from Mega Brain agent definition}
  ```

  **Analise:**
  | Aspecto | {competitor} | Mega Brain | Vencedor |
  |---------|--------------|------|----------|
  | {aspect_1} | {detail} | {detail} | {winner} |
  | {aspect_2} | {detail} | {detail} | {winner} |
  ...

REPEAT for every mappable agent pair.
For agents without equivalent, create a section noting:
  "Sem equivalente direto em {other_framework}"
```

---

## Step 4: Output Format Comparison

For EACH agent pair:

```
WRITE section:
  ### {N}.2 Output Format Obrigatorio

  **{competitor} {agent_name} (TODA resposta):**
  ```markdown
  {verbatim output template from competitor}
  ```

  **Mega Brain {agent_name}:**
  {describe Mega Brain output format or show template}

  **Analise:**
  | Aspecto | {competitor} | Mega Brain | Vencedor |
  |---------|--------------|------|----------|
  | Consistencia de output | {assessment} | {assessment} | {winner} |
  | Overhead cognitivo | {assessment} | {assessment} | {winner} |
  | Parseability | {assessment} | {assessment} | {winner} |
  | Flexibilidade | {assessment} | {assessment} | {winner} |
```

---

## Step 5: Development Methodology Comparison

```
ACTION: Extract core development methodology from competitor:
  Grep("{competitor_source_path}", "article|principle|rule|methodology|philosophy", type="md")
  Read relevant files

ACTION: Extract Mega Brain development methodology:
  Read(".claude/rules/workflow-execution.md")
  Read(".claude/rules/story-lifecycle.md")
  Read Mega Brain dev agent definition

WRITE section:
  ### {N}.3 Metodologia de Desenvolvimento

  **{competitor} - {methodology_name}:**
  ```markdown
  {verbatim principles/articles from competitor}
  ```

  **Mega Brain dev - Core Principles:**
  ```markdown
  {verbatim principles from Mega Brain}
  ```

  **Analise:**
  | Aspecto | {competitor} | Mega Brain | Vencedor |
  |---------|--------------|------|----------|
  | Filosofia de arquitetura | {detail} | {detail} | {winner} |
  | TDD enforcement | {detail} | {detail} | {winner} |
  | Scope discipline | {detail} | {detail} | {winner} |
  | Code review | {detail} | {detail} | {winner} |
  | Pragmatismo | {detail} | {detail} | {winner} |
```

---

## Step 6: Command Surface Comparison

For EACH agent pair with commands:

```
WRITE section:
  ### {N}.4 Superficie de Comandos

  **{competitor} {agent_name} commands:**
  | Comando | Descricao | Equivalente Mega Brain |
  |---------|-----------|------------------|
  {for each competitor command}

  **Mega Brain {agent_name} commands:**
  | Comando | Descricao | Equivalente {competitor} |
  |---------|-----------|--------------------------|
  {for each Mega Brain command}

  **Delta:**
  - Comandos exclusivos {competitor}: {count} ({list})
  - Comandos exclusivos Mega Brain: {count} ({list})
  - Cobertura mutua: {percentage}%
```

---

## Step 7: Quality Gates Comparison

```
ACTION: Extract quality gate definitions from competitor:
  Grep("{competitor_source_path}", "quality|gate|check|validation|review", type="md,yaml")
  Read relevant files

ACTION: Extract Mega Brain quality gates:
  Read(".claude/rules/story-lifecycle.md") → 7 quality checks
  Read(".claude/rules/coderabbit-integration.md") → self-healing config
  Read QA agent definition

WRITE section:
  ## {N+1}. QUALITY GATES: {competitor} vs Mega Brain

  **{competitor} Quality System:**
  ```yaml
  {verbatim quality gate config from competitor}
  ```

  **Mega Brain Quality System:**
  ```yaml
  {verbatim quality gate config from Mega Brain}
  ```

  **Analise:**
  | Aspecto | {competitor} | Mega Brain | Vencedor |
  |---------|--------------|------|----------|
  | Automated checks | {detail} | {detail} | {winner} |
  | Self-healing | {detail} | {detail} | {winner} |
  | Gate severity levels | {detail} | {detail} | {winner} |
  | Review iterations | {detail} | {detail} | {winner} |
  | Blocking vs advisory | {detail} | {detail} | {winner} |
```

---

## Step 8: Constitutional/Governance Comparison

```
ACTION: Extract governance model from competitor:
  Grep("{competitor_source_path}", "constitution|governance|article|law|rule|policy", type="md")
  Read relevant files

ACTION: Extract Mega Brain governance:
  Read(".claude/rules/agent-authority.md")
  Read(".claude/rules/ids-principles.md")
  Read relevant governance files

WRITE section:
  ## {N+2}. GOVERNANCE: {competitor} vs Mega Brain

  **{competitor} Governance:**
  ```markdown
  {verbatim governance rules from competitor}
  ```

  **Mega Brain Governance:**
  ```markdown
  {verbatim governance rules from Mega Brain}
  ```

  **Analise:**
  | Aspecto | {competitor} | Mega Brain | Vencedor |
  |---------|--------------|------|----------|
  | Agent authority model | {detail} | {detail} | {winner} |
  | Decision hierarchy | {detail} | {detail} | {winner} |
  | Override mechanisms | {detail} | {detail} | {winner} |
  | Constitutional depth | {detail} | {detail} | {winner} |
  | Enforcement rigor | {detail} | {detail} | {winner} |
```

---

## Step 9: Workflow Execution Comparison

```
ACTION: Extract workflow execution model from competitor:
  Grep("{competitor_source_path}", "workflow|pipeline|phase|step|stage", type="md,yaml")
  Read relevant files

ACTION: Extract Mega Brain workflow model:
  Read(".claude/rules/workflow-execution.md")
  Scan "mega-brain-core/development/workflows/"

WRITE section:
  ## {N+3}. WORKFLOW EXECUTION: {competitor} vs Mega Brain

  **{competitor} Workflow Model:**
  ```
  {verbatim workflow phases/stages from competitor}
  ```

  **Mega Brain Workflow Model:**
  ```
  {verbatim 4 primary workflows from Mega Brain}
  ```

  **Analise:**
  | Aspecto | {competitor} | Mega Brain | Vencedor |
  |---------|--------------|------|----------|
  | Number of workflows | {count} | {count} | {winner} |
  | Phase granularity | {detail} | {detail} | {winner} |
  | Agent handoff model | {detail} | {detail} | {winner} |
  | Decision points | {detail} | {detail} | {winner} |
  | Rollback capability | {detail} | {detail} | {winner} |
```

---

## Step 10: Unique/Exclusive Features Comparison

```
ACTION: Identify features that exist in ONLY one framework:

COMPETITOR-ONLY features:
  - Scan for patterns not present in Mega Brain (voice, micro-cycles, specific tooling, etc.)
  - For each, extract verbatim implementation

Mega Brain-ONLY features:
  - Scan for patterns not present in competitor (squads, IDS, task anatomy, etc.)
  - For each, extract verbatim implementation

WRITE section:
  ## {N+4}. FEATURES EXCLUSIVAS

  ### Features exclusivas de {competitor}
  | Feature | Descricao | Impacto | Mega Brain deveria absorver? |
  |---------|-----------|---------|------------------------|
  {for each exclusive feature}

  ### Features exclusivas de Mega Brain
  | Feature | Descricao | Impacto | Diferencial competitivo? |
  |---------|-----------|---------|--------------------------|
  {for each exclusive feature}
```

---

## Step 11: Winner Summary & Scorecard

```
WRITE section:
  ## SCORECARD FINAL

  | Dimensao | {competitor} | Mega Brain | Vencedor |
  |----------|--------------|------|----------|
  | Agent Personas | {score}/10 | {score}/10 | {winner} |
  | Output Format | {score}/10 | {score}/10 | {winner} |
  | Metodologia | {score}/10 | {score}/10 | {winner} |
  | Comandos | {score}/10 | {score}/10 | {winner} |
  | Quality Gates | {score}/10 | {score}/10 | {winner} |
  | Governance | {score}/10 | {score}/10 | {winner} |
  | Workflows | {score}/10 | {score}/10 | {winner} |
  | Features Exclusivas | {score}/10 | {score}/10 | {winner} |
  | **TOTAL** | **{total}/80** | **{total}/80** | **{overall_winner}** |

  ### Interpretacao
  {2-3 paragraph summary of overall findings, key strengths of each framework,
   and areas where each should learn from the other}
```

---

## Step 12: Generate Agent Personas Comparison Document

```
ACTION: Extract the agent persona sections from Step 3 into a separate dedicated file.

For EACH agent pair:
  WRITE to separate file:
    ## {comp_agent} ({competitor}) vs {megabrain_agent} (Mega Brain)

    ### Persona Definition Side-by-Side
    {full YAML blocks from both}

    ### Communication Style
    {tone, vocabulary, greeting patterns}

    ### Capabilities Overlap
    {Venn diagram in text: shared, competitor-only, Mega Brain-only}

    ### Recommendation
    {What Mega Brain should absorb from this competitor agent persona}

OUTPUT: docs/bench/{competitor}/{competitor}-vs-megabrain-agent-personas-comparacao.md
```

---

## Step 13: Write Output Files

```
ACTION: Assemble all sections from Steps 3-11 into main document
OUTPUT: docs/bench/{competitor}/{competitor}-vs-megabrain-comparacao-profunda.md

HEADER of main document:
  # {competitor} vs Mega Brain - Comparacao Profunda Componente a Componente

  Data: {YYYY-MM-DD}
  Objetivo: Analise tecnica exaustiva com codigo, exemplos e diferencas operacionais
  Status: documento privado local (nao comitar)

ACTION: Assemble Step 12 into separate file
OUTPUT: docs/bench/{competitor}/{competitor}-vs-megabrain-agent-personas-comparacao.md

REPORT completion:
  - Main document: {line_count} lines
  - Agent personas document: {line_count} lines
  - Agents compared: {count}
  - Dimensions analyzed: {count}
  - Tables generated: {count}
  - Code blocks extracted: {count}
```

---

## Acceptance Criteria

The task is complete when ALL of the following are met:

- [ ] **AC-1:** Main output file exists at `docs/bench/{competitor}/{competitor}-vs-megabrain-comparacao-profunda.md`
- [ ] **AC-2:** Agent personas file exists at `docs/bench/{competitor}/{competitor}-vs-megabrain-agent-personas-comparacao.md`
- [ ] **AC-3:** Main document has 400+ lines (deep analysis must be thorough)
- [ ] **AC-4:** Every comparison dimension includes actual code/YAML blocks from BOTH frameworks (no placeholders)
- [ ] **AC-5:** Every dimension has an "Analise" table with per-aspect winner assessment
- [ ] **AC-6:** Scorecard Final section exists with numeric scores per dimension
- [ ] **AC-7:** No invented examples -- all code blocks are verbatim extracts from source files
- [ ] **AC-8:** All competitor agents with a Mega Brain equivalent are covered
- [ ] **AC-9:** Exclusive features section documents features unique to each framework
- [ ] **AC-10:** Document follows the format pattern of `docs/bench/pai/pai-vs-megabrain-comparacao-profunda.md`

## Quality Validation

After generation, validate against `bench-quality-checklist.md` (if available):

- [ ] All markdown headings follow consistent hierarchy
- [ ] All tables are valid markdown tables
- [ ] All code blocks specify language for syntax highlighting
- [ ] No broken references or placeholder text remaining
- [ ] PT-BR used consistently for analysis text
- [ ] Scoring method and confidence level disclosed

---

## Error Handling

| Error | Detection | Recovery |
|-------|-----------|----------|
| Competitor source not accessible | `Glob` returns empty | HALT with clear error message |
| Mega Brain agents directory empty | No `.md` files in agents dir | Run `bench-inventory` first |
| Agent mapping ambiguous | Multiple possible matches | Map to closest equivalent, note uncertainty |
| Code block extraction fails | File unreadable or binary | Skip block, note "Could not extract" |
| Output path not writable | Write fails | Report path issue, suggest alternative |

## Integration

| Task | Relationship |
|------|-------------|
| `bench-inventory` | Upstream -- provides Mega Brain baseline data |
| `bench-quick-compare` | Upstream (optional) -- provides matrices for context |
| `bench-absorb` | Downstream -- uses exclusive features for absorption roadmap |
| `bench-framework` | Parent orchestrator -- calls this task in Phase 6 |

---

_Task Version: 1.0.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
_Created: 2026-02-17_
_Compliant: Yes_
