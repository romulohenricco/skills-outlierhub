# Diagnose Translation Strategy

Task para diagnosticar qual estrategia de traducao usar para um conteudo.

## Task Anatomy

```yaml
task_name: "Diagnose Translation Strategy"
status: active
responsible_executor: "translate-chief -> eugene-nida, hans-vermeer"
execution_type: Agent
input:
  - name: source_content
    type: string
    required: true
    description: "Conteudo a ser traduzido ou descricao do projeto"
  - name: source_language
    type: string
    required: true
    description: "Idioma de origem"
  - name: target_language
    type: string
    required: true
    description: "Idioma de destino"
  - name: content_type
    type: enum
    options: ["technical", "literary", "marketing", "legal", "software", "educational"]
    required: true
    description: "Tipo de conteudo"
output:
  - strategy_report: "Recomendacao de estrategia com justificativa"
  - agent_routing: "Quais agentes devem executar e em qual ordem"
  - risk_assessment: "Riscos culturais e linguisticos identificados"
action_items:
  - "Analisar tipo de conteudo e complexidade cultural"
  - "Determinar equivalencia formal vs dinamica (Nida)"
  - "Definir skopos da traducao (Vermeer)"
  - "Recomendar pipeline de agentes"
acceptance_criteria:
  - "Estrategia justificada com base teorica"
  - "Pipeline de agentes definido"
  - "Riscos culturais explicitados"
```

## Workflow

1. Translate-chief faz triage inicial do conteudo.
2. Eugene Nida avalia se a traducao deve priorizar forma ou significado.
3. Hans Vermeer define o skopos (proposito funcional da traducao no contexto alvo).
4. Translate-chief consolida diagnostico e define pipeline de execucao.

## When To Use

- Antes de traduzir conteudo extenso ou complexo
- Quando ha duvida entre domesticacao e estrangeirizacao
- Para projetos com multiplos tipos de conteudo
- Quando o publico-alvo tem expectativas culturais especificas

---

*Task Version: 1.0.0*
