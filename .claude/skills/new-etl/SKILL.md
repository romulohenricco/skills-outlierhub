---
name: new-etl
description: "Skill que detecta processos ETL ad-hoc em conversas e orquestra avaliação multi-agente"
---
# New ETL Service Creator

> Os programas de `infrastructure/services/etl/` citados abaixo são da engine de origem e **não acompanham este
> repositório**. Use a skill como roteiro de avaliação e aponte os caminhos para o serviço de ETL do seu projeto.

Skill que transforma processos ETL ad-hoc em serviços permanentes através de avaliação multi-agente.

## Quando Ativar

Esta skill deve ser invocada quando:

1. **ETL Manual Detectado**: Conversa onde um processo de extração/transformação foi executado manualmente
2. **Padrão Repetitivo**: Usuário menciona que faz o mesmo processo frequentemente
3. **Invocação Direta**: Usuário chama `/new-etl` explicitamente
4. **Palavras-chave**: "converter para", "extrair de", "transformar", "pipeline", "automatizar extração"

## Workflow de Orquestração

```
┌─────────────────────────────────────────────────────────────────────┐
│  FASE 0: DETECÇÃO                                                   │
│  Identificar processo ETL na conversa atual                         │
│  Output: etl_context                                                │
├─────────────────────────────────────────────────────────────────────┤
│  [Phase 0.5/4] CONTEXT LOADING                                      │
│  - Scan infrastructure/services/etl/collectors/*.js                 │
│  - Scan infrastructure/services/etl/bin/*.js                        │
│  - Load infrastructure/services/etl/config/download-rules.yaml      │
│  Output: existing_context                                           │
├─────────────────────────────────────────────────────────────────────┤
│  [Phase 0.7/4] IDS CHECK                                            │
│  - Comparar etl_context vs existing_collectors                      │
│  - Se similaridade >= 70%: EXTEND / CREATE / ABORT                  │
│  - CREATE requer justificativa                                      │
│  Output: ids_decision                                               │
│  ⚠️ Se ABORT → FIM                                                  │
├─────────────────────────────────────────────────────────────────────┤
│  [Phase 1/4] ARCHITECT ANALYSIS                                     │
│  - Recebe: etl_context + existing_context + ids_decision            │
│  - Viabilidade técnica                                              │
│  - Fit com infraestrutura existente                                 │
│  - Dependências e riscos                                            │
│  Output: architect_assessment (YAML estruturado)                    │
├─────────────────────────────────────────────────────────────────────┤
│  [Phase 2/4] DB SAGE ANALYSIS                                       │
│  - Recebe: etl_context + existing_context + ids_decision            │
│  - Formato de entrada/saída                                         │
│  - Volume e frequência esperados                                    │
│  - Padrões de uso                                                   │
│  Output: dbsage_assessment (YAML estruturado)                       │
├─────────────────────────────────────────────────────────────────────┤
│  [Phase 3/4] GATE DECISION                                          │
│  - Visual voting panel (Architect + DB Sage)                        │
│  - Se AMBOS GO → FASE 4                                             │
│  - Se QUALQUER NOGO → PARAR com justificativa                       │
│  Output: gate_decision (YAML estruturado)                           │
├─────────────────────────────────────────────────────────────────────┤
│  [Phase 4/4] IMPLEMENTATION (Dev)                                   │
│  - Recebe: all context + ids_decision (EXTEND vs CREATE)            │
│  - Se EXTEND: modificar collector existente                         │
│  - Se CREATE: criar novo collector                                  │
│  - Criar CLI em bin/                                                │
│  - Criar story em docs/projects/infrastructure/                     │
│  Output: Serviço funcional + story criada                           │
└─────────────────────────────────────────────────────────────────────┘
```

## Fase 0: Detecção

Ao ser ativada, extrair da conversa:

```yaml
etl_context:
  input_format: "[formato de entrada detectado]"
  output_format: "[formato de saída detectado]"
  transformation: "[descrição da transformação]"
  tools_used: "[ferramentas mencionadas: calibre, pandoc, ffmpeg, etc]"
  manual_steps: "[passos que o usuário executou manualmente]"
  frequency_hint: "[pistas sobre frequência de uso]"
```

## Fase 0.5: Context Loading

**Progress Indicator:** `[Phase 0.5/4] Loading existing ETL context...`

Antes de qualquer análise, carregar o contexto completo da infraestrutura ETL existente.

### Scan de Collectors

Usar Glob para escanear `infrastructure/services/etl/collectors/*.js`:

```bash
# Comando conceitual
glob infrastructure/services/etl/collectors/*.js
```

**Output esperado:**
```yaml
existing_collectors:
  - name: "pdf-collector.js"
    capabilities: ["PDF extraction", "OCR", "table conversion"]
  - name: "ebook-collector.js"
    capabilities: ["EPUB/MOBI/AZW3 conversion", "metadata extraction"]
  - name: "web-collector.js"
    capabilities: ["Web scraping", "article extraction", "platform detection"]
```

### Scan de CLIs

Usar Glob para escanear `infrastructure/services/etl/bin/*.js`:

```bash
# Comando conceitual
glob infrastructure/services/etl/bin/*.js
```

**Output esperado:**
```yaml
existing_clis:
  - name: "fetch-page.js"
    purpose: "Fetch web pages as markdown"
  - name: "youtube-transcript.js"
    purpose: "Extract YouTube transcripts"
  - name: "youtube-channel.js"
    purpose: "Process YouTube channels"
  - name: "youtube-clean-transcript.js"
    purpose: "Clean transcript formatting"
  - name: "youtube-metadata.js"
    purpose: "Extract video metadata"
  - name: "youtube-pipeline.js"
    purpose: "Full YouTube processing pipeline"
  - name: "ebook-to-markdown.js"
    purpose: "Convert ebooks to markdown"
```

### Load Download Rules

Ler `infrastructure/services/etl/config/download-rules.yaml`:

```yaml
download_rules_summary:
  version: "1.0.0"
  sections:
    - global (output format, timeouts, user agent)
    - youtube (audio download, transcription, metadata)
    - podcasts (transcription, speaker diarization)
    - blogs (extraction methods, element removal)
    - pdf (OCR, chapter detection)
    - social (Twitter, LinkedIn, Reddit via Apify)
    - books (Z-Library integration)
    - platforms (WordPress, Medium, Substack, Ghost)
    - quality (thresholds, validation)
    - rate_limits (per-source limits)
  total_rules: "268 lines covering all source types"
```

### Output Format

O resultado da Fase 0.5 é injetado como `existing_context` nas fases seguintes:

```yaml
existing_context:
  collectors:
    - pdf-collector.js
    - ebook-collector.js
    - web-collector.js
  clis:
    - fetch-page.js
    - youtube-transcript.js
    - youtube-channel.js
    - youtube-clean-transcript.js
    - youtube-metadata.js
    - youtube-pipeline.js
    - ebook-to-markdown.js
  download_rules:
    version: "1.0.0"
    source_types: ["youtube", "podcasts", "blogs", "pdf", "social", "books"]
    total_lines: 268
  loaded_at: "[timestamp]"
```

## Fase 0.7: IDS Check (Intelligent Duplication Scanner)

**Progress Indicator:** `[Phase 0.7/4] Running IDS duplication check...`

Verificar se o processo ETL solicitado é similar a um collector existente.

### Similarity Analysis

Comparar o `etl_context` extraído na Fase 0 com os collectors existentes usando:

| Atributo | Peso | Descrição |
|----------|------|-----------|
| `input_format` | 40% | Formato de entrada (PDF, EPUB, URL, etc) |
| `output_format` | 30% | Formato de saída (markdown, JSON, etc) |
| `source_type` | 30% | Tipo de fonte (web, file, stream) |

**Threshold de Similaridade:** 70%

### Processo de Comparação

```yaml
ids_comparison:
  for_each_collector:
    - collector: "pdf-collector.js"
      input_match: "PDF → PDF" # 100% se igual
      output_match: "markdown → markdown" # 100% se igual
      source_match: "file → file" # 100% se igual
      weighted_score: "(0.4 * input) + (0.3 * output) + (0.3 * source)"

  threshold: 0.7  # 70%

  result:
    if_score_above_threshold: "SIMILAR_FOUND"
    if_score_below_threshold: "UNIQUE"
```

### Opções Quando Similar Existe

Se similaridade >= 70%, apresentar 3 opções ao usuário:

```
┌─────────────────────────────────────────────────────────────────────┐
│  IDS CHECK: Collector similar encontrado!                           │
│                                                                     │
│  Seu pedido: Converter {input_format} para {output_format}          │
│  Similar a: {similar_collector} (similaridade: {score}%)            │
│                                                                     │
│  Opções:                                                            │
│                                                                     │
│  1. EXTEND (Recomendado)                                            │
│     Modificar {similar_collector} para suportar o novo caso.        │
│     - Menos código duplicado                                        │
│     - Mantém consistência                                           │
│     - Aproveita testes existentes                                   │
│                                                                     │
│  2. CREATE                                                          │
│     Criar novo collector separado.                                  │
│     ⚠️ Requer justificativa técnica válida.                        │
│                                                                     │
│  3. ABORT                                                           │
│     Cancelar e usar o collector existente diretamente.              │
│                                                                     │
│  Escolha [1/2/3]: _                                                 │
└─────────────────────────────────────────────────────────────────────┘
```

### Default: EXTEND

Se o usuário não especificar ou pressionar Enter, usar EXTEND.

### CREATE Requer Justificativa

Se o usuário escolher CREATE:

```
┌─────────────────────────────────────────────────────────────────────┐
│  CREATE: Justificativa Necessária                                   │
│                                                                     │
│  Para criar um novo collector quando similar existe, forneça:       │
│                                                                     │
│  1. Por que EXTEND não funciona?                                    │
│  2. Qual a diferença fundamental que impede reutilização?           │
│                                                                     │
│  Justificativa: _                                                   │
└─────────────────────────────────────────────────────────────────────┘
```

A justificativa é salva no artefato de decisão.

### Registro da Decisão

Salvar em `outputs/etl/ids-checks/{timestamp}-{service-name}.md`:

```markdown
# IDS Check: {service-name}

**Data:** {timestamp}
**Similaridade:** {score}% com {similar_collector}

## Contexto
- Input: {input_format}
- Output: {output_format}
- Transformação: {transformation}

## Decisão
- **Opção escolhida:** {EXTEND|CREATE|ABORT}
- **Justificativa:** {user_justification or "EXTEND é o default - reutilização priorizada"}

## Impacto
- Collector afetado: {collector_name}
- Arquivos a modificar: {file_list}
```

### Fluxo Completo

```
┌─────────────────────────────────────────────────────────────────────┐
│  FASE 0.5: Context Loading                                          │
│  ├─ Scan collectors/*.js                                            │
│  ├─ Scan bin/*.js                                                   │
│  └─ Load download-rules.yaml                                        │
├─────────────────────────────────────────────────────────────────────┤
│  FASE 0.7: IDS Check                                                │
│  ├─ Comparar etl_context vs existing_collectors                     │
│  ├─ Calcular similaridade (input 40% + output 30% + source 30%)     │
│  │                                                                   │
│  └─ SE similaridade >= 70%:                                         │
│      ├─ Apresentar 3 opções (EXTEND/CREATE/ABORT)                   │
│      ├─ EXTEND = default (Enter)                                    │
│      ├─ CREATE = requer justificativa                               │
│      └─ ABORT = encerrar gracefully                                 │
│                                                                     │
│  Output: ids_decision object                                        │
└─────────────────────────────────────────────────────────────────────┘
```

### Output da Fase 0.7

O resultado é injetado nas fases seguintes como `ids_decision`:

```yaml
ids_decision:
  similar_found: true|false
  similar_collector: "web-collector.js"  # ou null
  similarity_score: 0.85  # 85%
  user_choice: "EXTEND"|"CREATE"|"ABORT"
  justification: "..."  # se CREATE
  timestamp: "[ISO timestamp]"
  artifact_path: "outputs/etl/ids-checks/{file}.md"
```

### Modificação do Fluxo Baseado na Decisão

| Decisão | Próxima Fase | Comportamento |
|---------|--------------|---------------|
| EXTEND | Fase 1 (modificada) | Architect analisa como estender collector existente |
| CREATE | Fase 1 (padrão) | Fluxo normal de criação |
| ABORT | FIM | Mensagem de encerramento, sugere uso do collector existente |

### Mensagem de ABORT

```
┌─────────────────────────────────────────────────────────────────────┐
│  ✅ Processo encerrado - usando collector existente                 │
│                                                                     │
│  O collector {similar_collector} já suporta:                        │
│  - Input: {formats}                                                 │
│  - Output: markdown                                                 │
│                                                                     │
│  Para usar:                                                         │
│  $ node infrastructure/services/etl/bin/{cli}.js --help             │
│                                                                     │
│  Documentação: infrastructure/services/etl/docs/etl-kb.md           │
└─────────────────────────────────────────────────────────────────────┘
```

## Fase 1: Análise Arquitetural

**Progress Indicator:** `[Phase 1/4] Architect analyzing technical viability...`

**Input:** `etl_context` + `existing_context` + `ids_decision`

Invocar o Architect agent com o seguinte prompt estruturado:

```
============================================
[Phase 1/4] ARCHITECT ANALYSIS
============================================

## Existing Context (from Phase 0.5)

### Existing Collectors
{existing_context.collectors.map(c => `- ${c}`).join('\n')}

### Existing CLIs
{existing_context.clis.map(c => `- ${c}`).join('\n')}

### Download Rules Summary
- Version: {existing_context.download_rules.version}
- Source Types: {existing_context.download_rules.source_types.join(', ')}
- Total Lines: {existing_context.download_rules.total_lines}

## IDS Decision (from Phase 0.7)

- **Decision:** {ids_decision.user_choice}
- **Similar Collector:** {ids_decision.similar_collector || 'None (unique request)'}
- **Similarity Score:** {ids_decision.similarity_score ? (ids_decision.similarity_score * 100).toFixed(0) + '%' : 'N/A'}
{ids_decision.justification ? `- **CREATE Justification:** ${ids_decision.justification}` : ''}

## ETL Request Context

- **Input Format:** {etl_context.input_format}
- **Output Format:** {etl_context.output_format}
- **Transformation:** {etl_context.transformation}
- **Tools Required:** {etl_context.tools_used}
- **Manual Steps Identified:** {etl_context.manual_steps}

## Your Task

Analyze technical viability of {ids_decision.user_choice === 'EXTEND' ? 'EXTENDING existing collector' : 'CREATING new service'}.

Consider:
1. Are required dependencies available?
2. Does this fit infrastructure/services/etl/ patterns?
3. Implementation complexity (1-10 scale)
4. Risks and mitigations
5. {ids_decision.user_choice === 'EXTEND' ? 'Impact on existing collector' : 'Reuse potential'}

## Required Output Format (YAML)

Respond ONLY with this YAML structure:

```yaml
architect_assessment:
  decision: "GO"  # or "NOGO"
  confidence: "HIGH"  # HIGH | MEDIUM | LOW
  reasoning: "Brief 2-3 sentence justification"
  complexity_score: 5  # 1-10
  dependencies:
    - "dependency-1"
    - "dependency-2"
  risks:
    - severity: "MEDIUM"
      description: "Risk description"
      mitigation: "How to mitigate"
  recommendations:
    - "Recommendation 1"
    - "Recommendation 2"
  extend_strategy: "How to extend existing collector"  # if EXTEND mode
```
```

## Fase 2: Análise de Dados

**Progress Indicator:** `[Phase 2/4] DB Sage analyzing data patterns...`

**Input:** `etl_context` + `existing_context` + `ids_decision`

Invocar o DB Sage agent com o seguinte prompt estruturado:

```
============================================
[Phase 2/4] DB SAGE ANALYSIS
============================================

## Existing Context (from Phase 0.5)

### Download Rules Coverage
- **Version:** {existing_context.download_rules.version}
- **Source Types Covered:** {existing_context.download_rules.source_types.join(', ')}
- **Total Rules:** {existing_context.download_rules.total_lines} lines

### Existing Collectors (data handlers)
{existing_context.collectors.map(c => `- ${c}`).join('\n')}

## IDS Decision (from Phase 0.7)

- **Decision:** {ids_decision.user_choice}
- **Similar Collector:** {ids_decision.similar_collector || 'None (unique request)'}
- **Similarity Score:** {ids_decision.similarity_score ? (ids_decision.similarity_score * 100).toFixed(0) + '%' : 'N/A'}

## ETL Request Context

- **Input Format:** {etl_context.input_format}
- **Output Format:** {etl_context.output_format}
- **Transformation:** {etl_context.transformation}
- **Frequency Hint:** {etl_context.frequency_hint}

## Your Task

Analyze data characteristics for {ids_decision.user_choice === 'EXTEND' ? 'EXTENDING existing collector' : 'CREATING new service'}.

Consider:
1. Input data structure/schema
2. Output data structure/schema
3. Required transformations
4. Expected volume (estimate)
5. Quality patterns needed
6. {ids_decision.user_choice === 'EXTEND' ? 'Compatibility with existing data structures' : 'New structures required'}

## Required Output Format (YAML)

Respond ONLY with this YAML structure:

```yaml
dbsage_assessment:
  decision: "GO"  # or "NOGO"
  confidence: "HIGH"  # HIGH | MEDIUM | LOW
  reasoning: "Brief 2-3 sentence justification"
  input_spec:
    format: "Format description"
    schema: "Expected structure"
    validation: "Input validation rules"
  output_spec:
    format: "Format description"
    schema: "Expected structure"
    validation: "Output validation rules"
  quality_checks:
    - "Quality check 1"
    - "Quality check 2"
  download_rules_impact:
    needs_update: true  # or false
    sections_affected:
      - "section name"
    new_rules_needed:
      - "rule description"
  recommendations:
    - "Recommendation 1"
    - "Recommendation 2"
```
```

## Fase 3: Gate de Decisão

**Progress Indicator:** `[Phase 3/4] Evaluating gate decision...`

### Visual Gate Display

Após receber os assessments de ambos os agents, exibir o gate decision visualmente:

```
============================================
[Phase 3/4] GATE DECISION
============================================

┌─────────────────────────────────────────────────────────────┐
│                    AGENT VOTING PANEL                        │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ARCHITECT                          DB SAGE                  │
│  ──────────                         ────────                 │
│  Decision: {GO|NOGO}                Decision: {GO|NOGO}      │
│  Confidence: {HIGH|MED|LOW}         Confidence: {HIGH|MED|LOW}│
│                                                              │
│  Reasoning:                         Reasoning:               │
│  {architect_reasoning}              {dbsage_reasoning}       │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ████████████████████████████████████████████████████████   │
│                                                              │
│                    FINAL DECISION                            │
│                    ══════════════                            │
│                                                              │
│     {GO → PROCEED TO IMPLEMENTATION | NOGO → STOP}          │
│                                                              │
│  Reason: {both_approved | architect_rejected | sage_rejected │
│           | both_rejected}                                   │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### Gate Logic

```javascript
// Parse YAML responses from agents
const architectDecision = architect_assessment.decision;  // "GO" or "NOGO"
const dbsageDecision = dbsage_assessment.decision;  // "GO" or "NOGO"

// Determine final decision
let finalDecision, finalReason;

if (architectDecision === 'GO' && dbsageDecision === 'GO') {
  finalDecision = 'PROCEED';
  finalReason = 'Both agents approved - proceeding to implementation';
} else if (architectDecision === 'NOGO' && dbsageDecision === 'NOGO') {
  finalDecision = 'STOP';
  finalReason = 'Both agents rejected the proposal';
} else if (architectDecision === 'NOGO') {
  finalDecision = 'STOP';
  finalReason = `Architect rejected: ${architect_assessment.reasoning}`;
} else {
  finalDecision = 'STOP';
  finalReason = `DB Sage rejected: ${dbsage_assessment.reasoning}`;
}

// Display visual gate
displayGateDecision({
  architect: architect_assessment,
  dbsage: dbsage_assessment,
  final: finalDecision,
  reason: finalReason
});

// Route based on decision
if (finalDecision === 'PROCEED') {
  proceedToImplementation();
} else {
  reportRejection(finalReason);
}
```

### Gate Decision Output Format

O resultado do gate é estruturado como:

```yaml
gate_decision:
  architect:
    vote: "GO"  # or "NOGO"
    confidence: "HIGH"
    reasoning: "Technical viability confirmed..."
  dbsage:
    vote: "GO"  # or "NOGO"
    confidence: "HIGH"
    reasoning: "Data patterns are compatible..."
  final:
    decision: "PROCEED"  # or "STOP"
    reason: "Both agents approved - proceeding to implementation"
  timestamp: "[ISO timestamp]"
```

## Fase 4: Implementação

**Progress Indicator:** `[Phase 4/4] Dev implementing ETL service...`

**Input:** all context + `ids_decision` + `gate_decision`

Invocar o Dev agent com contexto completo:

```
{ids_decision.user_choice === 'EXTEND' ? 'Estender' : 'Criar'} serviço ETL:

**Especificações aprovadas:**
- Architect assessment: {architect_output}
- DB Sage assessment: {dbSage_output}

**Decisão IDS (Phase 0.7):**
- Ação: {ids_decision.user_choice}
- Collector alvo: {ids_decision.similar_collector || 'NOVO'}
{ids_decision.justification ? `- Justificativa para CREATE: ${ids_decision.justification}` : ''}

**Infraestrutura Existente (Phase 0.5):**
- Collectors: {existing_context.collectors.join(', ')}
- CLIs: {existing_context.clis.join(', ')}

---

{ids_decision.user_choice === 'EXTEND' ? `
## MODO EXTEND

Modificar o collector existente {ids_decision.similar_collector}:

1. **Analisar** o collector atual:
   - Ler infrastructure/services/etl/collectors/{ids_decision.similar_collector}
   - Identificar pontos de extensão

2. **Estender** funcionalidade:
   - Adicionar suporte ao novo formato de entrada
   - Manter compatibilidade com casos existentes
   - Reutilizar métodos existentes onde possível

3. **Atualizar** CLI se necessário:
   - Adicionar novos flags/opções
   - Atualizar --help

4. **Criar story** de extensão:
   - docs/projects/infrastructure/epics/etl-services/story-{n}-extend-{name}.md

` : `
## MODO CREATE

**Estrutura a criar:**

1. **Collector** em \`infrastructure/services/etl/collectors/{name}-collector.js\`:
   - Classe {Name}Collector seguindo padrão existente
   - Método init() para verificar dependências
   - Método collect(inputPath, outputDir, options)
   - Método collectBatch(paths, outputDir, options)
   - Método getStats()

2. **CLI** em \`infrastructure/services/etl/bin/{name}.js\`:
   - Shebang #!/usr/bin/env node
   - Parsing de argumentos (--help, --output, etc)
   - Exit codes padronizados (0=success, 1-5=errors)
   - Mensagens em stderr, output em stdout

3. **Story** em \`docs/projects/infrastructure/epics/etl-services/\`:
   - story-{number}-{name}.md
   - Seguir template Mega Brain
   - Acceptance criteria
   - Definition of Done
`}

**Referência de padrões:** Ver `references/etl-patterns.md`
```

## Checklist de Avaliação (Usado pelos Agents)

Para um processo ETL virar serviço, deve atender PELO MENOS 3 de 5:

- [ ] **Repetibilidade**: Será usado mais de 3x por mês?
- [ ] **Complexidade**: Tem mais de 2 passos manuais?
- [ ] **Dependências**: Usa ferramentas externas (calibre, pandoc, ffmpeg)?
- [ ] **Padrão Existente**: Similar a collectors já existentes?
- [ ] **Valor de Automação**: Economiza mais de 5min por execução?

## Exemplo de Uso

**Cenário**: Usuário converteu ebook AZW3 para Markdown manualmente na conversa.

**Fase 0 - Detecção**:
```yaml
etl_context:
  input_format: "AZW3 (Kindle ebook)"
  output_format: "Markdown"
  transformation: "Extrair texto, preservar formatação, limpar artefatos"
  tools_used: "Calibre (ebook-convert), Pandoc"
  manual_steps: "1. Converter AZW3→EPUB 2. Converter EPUB→MD 3. Limpar artefatos"
  frequency_hint: "Mencionou que tem vários ebooks para processar"
```

**Fase 1 - Architect**: ✅ PROCEED
- Calibre e Pandoc disponíveis via brew
- Fit perfeito com pdf-collector.js existente
- Complexidade: 4/10

**Fase 2 - DB Sage**: ✅ PROCEED
- Input bem definido (formatos ebook)
- Output limpo (markdown)
- Quality checks: tamanho mínimo, limpeza de artefatos

**Fase 3 - Gate**: ✅ AMBOS APROVARAM

**Fase 4 - Dev**: Criar ebook-collector.js + ebook-to-markdown.js + story

## Estrutura do Serviço ETL

```
infrastructure/services/etl/
├── collectors/           # Classes que fazem o trabalho pesado
│   ├── pdf-collector.js
│   ├── web-collector.js
│   └── {new}-collector.js
├── bin/                  # CLIs que usam os collectors
│   ├── fetch-page.js
│   ├── youtube-*.js
│   └── {new}.js
└── package.json
```

## Agents Utilizados

| Agent | Papel | Quando |
|-------|-------|--------|
| `architect` | Análise de viabilidade técnica | Fase 1 |
| `db-sage` | Análise de estrutura de dados | Fase 2 |
| `dev` | Implementação do serviço | Fase 4 |

## Output Final

Ao completar com sucesso, a skill produz:

1. **Collector**: `infrastructure/services/etl/collectors/{name}-collector.js`
2. **CLI**: `infrastructure/services/etl/bin/{name}.js`
3. **Story**: `docs/projects/infrastructure/epics/etl-services/story-{n}-{name}.md`
4. **Sumário**: Relatório do processo de decisão

## Referências

- [ETL Patterns](references/etl-patterns.md) - Padrões de código e estrutura
- Collectors existentes em `infrastructure/services/etl/collectors/`
