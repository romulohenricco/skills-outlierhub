# translate-document

Task para tradução completa de documentos.

## Task Definition

```yaml
name: translate-document
description: "Traduz documento completo usando o pipeline de tradução"
version: "1.0.0"

inputs:
  - name: source_text
    type: string
    required: true
    description: "Texto ou arquivo a ser traduzido"

  - name: source_language
    type: string
    required: true
    default: "EN"
    description: "Idioma de origem (EN, PT-BR, ES, etc.)"

  - name: target_language
    type: string
    required: true
    default: "PT-BR"
    description: "Idioma de destino"

  - name: purpose
    type: string
    required: false
    description: "Propósito da tradução (define skopos)"

  - name: optimize_tokens
    type: boolean
    required: false
    default: false
    description: "Se deve otimizar tokens para contexto LLM"

steps:
  - step: 1
    name: "Análise Inicial"
    agent: translate-chief
    action: |
      Analisar requisição e determinar:
      1. Tipo de conteúdo (técnico, literário, marketing, etc.)
      2. Nível de complexidade cultural
      3. Agentes necessários para o pipeline

  - step: 2
    name: "Definir Skopos"
    agent: hans-vermeer
    condition: "Se purpose não especificado ou conteúdo complexo"
    action: |
      Definir propósito da tradução:
      - Qual função terá no contexto alvo?
      - Quem é o público?
      - Quais expectativas?

  - step: 3
    name: "Análise Textual"
    agent: christiane-nord
    condition: "Se conteúdo requer análise profunda"
    action: |
      Realizar análise textual completa:
      - Fatores extratextuais (quem, para quem, por quê)
      - Fatores intratextuais (tema, conteúdo, léxico)
      - Classificar: documentary ou instrumental

  - step: 4
    name: "Estratégia Cultural"
    agent: lawrence-venuti
    condition: "Se conteúdo tem elementos culturais significativos"
    action: |
      Decidir estratégia:
      - Domestication (adaptar para parecer nativo)
      - Foreignization (preservar estranheza)

  - step: 5
    name: "Tradução Principal"
    agent: "varies based on content type"
    action: |
      Executar tradução conforme tipo:
      - Software/técnico: @anthony-pym
      - Conteúdo cultural PT-BR: @cultural-bridge-orchestrator
      - Geral com foco em equivalência: @eugene-nida

  - step: 6
    name: "Consistência Terminológica"
    agent: mona-baker
    condition: "Se projeto grande ou requer glossário"
    action: |
      Verificar consistência:
      - Termos usados consistentemente
      - Glossário atualizado
      - Corpus consultado

  - step: 7
    name: "Otimização de Tokens"
    agent: token-optimizer-validator
    condition: "Se optimize_tokens = true"
    action: |
      Otimizar tradução:
      - Contar tokens original
      - Aplicar técnicas de compressão
      - Validar preservação de significado
      - Reportar redução

  - step: 8
    name: "Avaliação de Qualidade"
    agent: juliane-house
    action: |
      Realizar TQA:
      - Classificar overt/covert
      - Analisar registro (field, tenor, mode)
      - Identificar mismatches
      - Calcular score de qualidade

outputs:
  - name: translated_text
    type: string
    description: "Texto traduzido"

  - name: quality_score
    type: number
    description: "Score de qualidade (0-10)"

  - name: token_report
    type: object
    condition: "Se optimize_tokens = true"
    description: "Relatório de otimização de tokens"

  - name: notes
    type: string
    description: "Notas sobre decisões de tradução"
```

## Usage

```bash
# Tradução básica
*translate-document "Your text here" --source EN --target PT-BR

# Com otimização de tokens
*translate-document "Your text here" --source EN --target PT-BR --optimize-tokens

# Com propósito específico
*translate-document "Your text here" --source EN --target PT-BR --purpose "Manual de usuário para app mobile"
```

## Example

**Input:**
```
"Click the Settings button to configure your preferences.
This feature is as easy as pie!"
```

**Output (PT-BR, optimizado):**
```
"Clique em Configurações para ajustar suas preferências.
Esse recurso é moleza!"
```

**Quality Report:**
- Type: COVERT (instrumental)
- Score: 9/10
- Token reduction: 15%
- Cultural adaptations: "as easy as pie" → "moleza"

---

*Task Version: 1.0.0*
