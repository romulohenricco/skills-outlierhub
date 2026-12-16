# Optimize Tokens

Task para otimizacao de tokens em traducoes destinadas a contextos LLM/AI.

## Task Anatomy

```yaml
task_name: "Optimize Tokens"
status: active
responsible_executor: "token-optimizer-validator"
execution_type: Agent
input:
  - name: translated_text
    type: string
    required: true
    description: "Texto traduzido a ser otimizado"
  - name: target_context
    type: enum
    options: ["agent_instruction", "system_prompt", "user_facing", "documentation", "training_data"]
    required: true
    description: "Contexto de uso do texto otimizado"
  - name: compression_level
    type: enum
    options: ["light", "moderate", "aggressive"]
    required: false
    default: "moderate"
    description: "Nivel de compressao desejado"
output:
  - optimized_text: "Texto otimizado para tokens"
  - token_report: "Comparativo de tokens antes/depois"
  - preservation_score: "Score de preservacao semantica 0-10"
action_items:
  - "Contar tokens do texto original"
  - "Aplicar tecnicas de compressao por contexto"
  - "Validar preservacao de significado"
  - "Reportar reducao e tradeoffs"
acceptance_criteria:
  - "Reducao de tokens documentada"
  - "Preservacao semantica >= 8/10"
  - "Texto funcional no contexto alvo"
```

## Workflow

1. Contar tokens do texto traduzido usando tokenizer compativel.
2. Analisar contexto de uso para determinar tecnicas aplicaveis.
3. Aplicar compressao:
   - Light: remover redundancias, simplificar estrutura
   - Moderate: reescrever para concisao, comprimir instrucoes
   - Aggressive: minimizar ao essencial, usar abreviacoes do dominio
4. Validar que significado e funcionalidade foram preservados.
5. Gerar relatorio comparativo.

## Compression Techniques

| Tecnica | Aplicavel a | Reducao Tipica |
|---------|------------|----------------|
| Deduplicacao | Instrucoes repetitivas | 10-20% |
| Simplificacao sintatica | Frases complexas | 5-15% |
| Abreviacao de dominio | Termos tecnicos | 5-10% |
| Reestruturacao | Paragrafos longos | 15-25% |
| Compressao semantica | Contexto AI/prompt | 20-40% |

---

*Task Version: 1.0.0*
