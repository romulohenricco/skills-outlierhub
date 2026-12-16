# Data Abstraction Layer — Framework

> Source: Dashboard Design Playbook v1.0, Secao 01 + 04
> "Uma dashboard comercial NUNCA expoe dados crus. Ela expoe interpretacoes comprimidas de dados."

## O Principio

Antes dos profissionais, antes do design, existe um principio raiz que separa **produto** de **ferramenta**:

O dado tecnico existe no backend; a dashboard mostra o **significado** desse dado.

**Exemplo MegaBrain:** Nao "5 camadas de DNA + 23 heuristicas" — e sim **Mental Clone Score: 94%** com um radial gauge verde.

## The 3-Second Rule

O usuario precisa saber o "estado geral do sistema" em 3 segundos olhando o topo da dashboard.

Se precisar rolar a pagina, calcular, ou ler um paragrafo para entender — voce falhou na hierarquia visual.

A percepcao do valor acontece nos primeiros 3 segundos ou nao acontece.

## Regra de Ouro

O usuario nunca deve precisar calcular nada. Cada numero exibido deve ser a resposta a uma pergunta de negocio especifica. **Defina a pergunta antes de definir o numero.**

## Abstraction Table — Template

O exercicio mais concreto do processo: pegar cada dado bruto do repositorio e definir como ele aparece na tela.

| Dado tecnico bruto (backend) | → | Output visual na dashboard |
|------------------------------|---|---------------------------|
| `heuristics[]: 23 itens` · `dna_layers: 5` · `memory_chunks: 847` · `embedding_coverage: 0.94` | → | **Mental Clone Score: 94%** — Radial gauge verde · atualizado 3h atras · clique para breakdown |
| `token_count: 284k` · `chunk_overlap: 0.12` · `embedding_dim: 1536` · `cosine_similarity_avg: 0.847` | → | **Knowledge Density** — Progress bar 84.7% · Alta coerencia semantica · 847 chunks ativos |
| `persona_list: [Munger, Thiel, Naval, Dalio, Hormozi]` · `active: 3` · `last_invocation: "2h ago"` · `invocations_7d: 47` | → | **Advisory Board** — Persona dots ativo/inativo · 3 de 5 ativas · 47 invocacoes esta semana |
| `pipeline_stages: [INBOX→CANONICAL→CHUNKS→INSIGHTS→DNA]` · `pending: 47` · `bottleneck: "CHUNKS"` · `throughput_24h: 312` | → | **Processing Pipeline** — Chips com semaforo (done/warn/idle) · Gargalo em CHUNKS · 312 processados hoje |
| `last_sync: "3h ago"` · `sources_connected: 4` · `sources_failing: 1` · `drift_score: 0.08` | → | **Knowledge Freshness: 92%** — Pill azul · 4 fontes · 1 alerta · Drift baixo |

## Para Cada Transformacao, Definir

1. **Pergunta de negocio** que esse dado responde
2. **Label** em linguagem de negocio (nao tecnica)
3. **Componente visual** (gauge, progress, pills, chips, sparkline, etc.)
4. **Cor semantica** (green/amber/red/blue/gray)
5. **Sub-texto** com contexto (ultima atualizacao, tendencia, detalhe)
6. **Interacao** (hover tooltip, click drill-down, CTA se critico)
7. **Posicao na hierarquia** (North Star / Supporting / Diagnostic)

## Agentes Envolvidos

| Agente | Papel na Abstracao |
|--------|-------------------|
| @repo-scanner | Cataloga os dados brutos (coluna esquerda) |
| @domain-translator | Traduz para linguagem de negocio |
| @question-definer | Define a pergunta que o dado responde |
| @output-visionary | Enxerga o output visual (coluna direita) — THE KEY AGENT |
| @kpi-architect | Formaliza formulas e thresholds |
| @chart-selector | Valida o tipo de chart escolhido |
| @component-specifier | Detalha a spec do componente |
