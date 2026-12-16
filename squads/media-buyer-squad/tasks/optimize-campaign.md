---
task: Optimize Campaign
responsavel: '@performance-analyst'
responsavel_type: agent
atomic_layer: task
status: active
squad: media-buyer-squad
version: 1.0.0
Entrada: |
  - campaign_data: Métricas atuais da campanha
  - goals: Metas (ROAS, CPA target)
  - period: Período de análise
Saida: |
  - optimization_report: Relatório de otimização
  - recommendations: Ações específicas
  - decision_request: Solicitação de decisão para @ad-midas
Checklist:
  - '[ ] Analisar métricas principais'
  - '[ ] Comparar com benchmarks'
  - '[ ] Identificar winners e losers'
  - '[ ] Gerar recomendações'
  - '[ ] Reportar para Lead'
---

# Optimize Campaign Task

## Objetivo

Analisar performance e gerar recomendações de otimização baseadas em dados.

## Processo

### Step 1: Coletar Métricas

Solicitar ao usuário ou extrair do Ads Manager:

| Métrica    | Valor | Benchmark   | Status |
| ---------- | ----- | ----------- | ------ |
| ROAS       |       | 2-3x        |        |
| CPA        |       | <30% ticket |        |
| CTR        |       | 1-3%        |        |
| CPM        |       | R$20-50     |        |
| Frequência |       | <3          |        |

### Step 2: Diagnóstico

Aplicar árvore de diagnóstico:

```
IF CTR < 1%:
  → Problema de criativo/hook
  → Recomendar: @creative-analyst *fatigue e *hooks

IF CPA > meta * 2:
  → Problema de conversão
  → Verificar: PV conversion rate, oferta

IF CPM > R$50:
  → Audiência saturada ou qualidade baixa
  → Recomendar: expandir audiência, novo criativo

IF Frequência > 3:
  → Fadiga de audiência
  → Recomendar: expandir ou pausar
```

### Step 3: Identificar Performers

**Winners (manter/escalar):**

- ROAS acima da meta
- CPA estável ou diminuindo
- Volume consistente

**Losers (pausar/otimizar):**

- CPA 2x acima da meta após 1000 impressões
- CTR < 0.5% após 500 impressões
- Sem conversões com frequência > 3

### Step 4: Gerar Recomendações

Formato:

```markdown
## Otimização Recomendada

### Ações Imediatas

1. [PAUSAR] Adset "X" - CPA 3x acima da meta
2. [AUMENTAR] Adset "Y" - ROAS 4.2x consistente

### Ações para Teste

1. [TESTAR] Novo hook - CTR baixo no criativo principal
2. [EXPANDIR] LAL 3% - Audiência 1% saturando

### Decisões Necessárias (@ad-midas)

1. Escalar budget de R$X para R$Y?
2. Pausar campanha Z completamente?
```

### Step 5: Reportar para Lead

→ **@ad-midas** revisa e leva as ações à aprovação da pessoa

---

_Task: Optimize Campaign | @performance-analyst_
