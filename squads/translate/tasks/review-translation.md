# Review Translation

Task para revisao de qualidade de traducoes completadas.

## Task Anatomy

```yaml
task_name: "Review Translation"
status: active
responsible_executor: "juliane-house"
execution_type: Agent
input:
  - name: source_text
    type: string
    required: true
    description: "Texto original"
  - name: translated_text
    type: string
    required: true
    description: "Texto traduzido a ser revisado"
  - name: translation_purpose
    type: string
    required: false
    description: "Proposito original da traducao (skopos)"
output:
  - quality_report: "Relatorio TQA com score e analise dimensional"
  - issues_found: "Lista de problemas categorizados por severidade"
  - revision_suggestions: "Sugestoes especificas de correcao"
action_items:
  - "Classificar traducao como overt ou covert"
  - "Analisar registro (field, tenor, mode)"
  - "Identificar mismatches entre original e traducao"
  - "Calcular score de qualidade 0-10"
  - "Gerar sugestoes de revisao priorizadas"
acceptance_criteria:
  - "Score de qualidade calculado"
  - "Todos os mismatches categorizados"
  - "Sugestoes actionaveis para issues criticos"
```

## Workflow

1. Juliane House classifica a traducao (overt vs covert).
2. Analisa registro linguistico: field (assunto), tenor (relacao), mode (canal).
3. Compara original e traducao para identificar mismatches.
4. Calcula score de qualidade com base no modelo TQA.
5. Gera relatorio com sugestoes priorizadas.

## Quality Score Rubric

| Score | Nivel | Descricao |
|-------|-------|-----------|
| 9-10 | Excelente | Pronta para publicacao |
| 7-8 | Boa | Ajustes menores necessarios |
| 5-6 | Adequada | Revisao moderada necessaria |
| 3-4 | Fraca | Retrabalho significativo |
| 1-2 | Insuficiente | Retraduzir |

---

*Task Version: 1.0.0*
