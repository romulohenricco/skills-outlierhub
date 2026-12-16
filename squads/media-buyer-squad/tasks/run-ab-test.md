---
task: Run A/B Test
responsavel: '@performance-analyst'
responsavel_type: agent
atomic_layer: task
status: active
squad: media-buyer-squad
version: 1.0.0
execution_type: agent
elicit: true
tools_required:
  - meta-ads-mcp
Entrada: |
  - campaign_id: ID da campanha base
  - test_variable: Variavel a testar (creative|audience|copy|placement)
  - hypothesis: Hipotese do teste
  - budget: Budget alocado para teste
  - duration: Duracao minima (default: 72h)
Saida: |
  - test_id: ID do split test na plataforma
  - variants: Variantes criadas com IDs
  - test_status: Status (running|completed|inconclusive)
  - winner: Variante vencedora (quando concluido)
  - confidence: Nivel de confianca estatistica
  - action_taken: Acao executada (scale_winner|extend_test|kill_all)
Checklist:
  - '[ ] Definir hipotese clara'
  - '[ ] Isolar variavel de teste (uma por vez)'
  - '[ ] Criar variantes via API'
  - '[ ] Configurar split test com distribuicao igual'
  - '[ ] Definir metrica primaria de sucesso'
  - '[ ] Monitorar por duracao minima'
  - '[ ] Calcular significancia estatistica'
  - '[ ] Declarar vencedor ou estender'
  - '[ ] Propor ao usuario a escala do vencedor'
---

# Run A/B Test Task

## Objetivo

Executar testes A/B estruturados via Meta API com isolamento de variaveis, monitoramento automatizado e decisao baseada em dados — nao achismo.

## Elicitacao (obrigatoria)

### Perguntas ao Usuario

1. **O que quer testar?**
   - [ ] Criativo (imagem/video diferente, mesmo copy)
   - [ ] Copy (texto diferente, mesmo criativo)
   - [ ] Audience (publico diferente, mesmo ad)
   - [ ] Placement (posicionamento diferente)
   - [ ] Landing Page (URLs diferentes)

2. **Qual a hipotese?**
   - "Acredito que [variante B] vai ter [metrica] melhor porque [razao]"

3. **Qual a metrica primaria?**
   - [ ] CPA (custo por aquisicao)
   - [ ] ROAS (retorno sobre investimento)
   - [ ] CTR (taxa de clique)
   - [ ] CPL (custo por lead)

4. **Qual o budget para o teste?**
   - R$\_\_\_/dia (recomendado: min R$50/dia por variante)

5. **Duracao do teste?**
   - [ ] 72h (minimo — Brandon Carter framework)
   - [ ] 7 dias (recomendado para volume baixo)
   - [ ] Custom: \_\_\_ dias

## Framework: Constants vs Variables (Brandon Carter)

```yaml
testing_principle:
  rule: "Testar UMA variavel por vez. Todo o resto fica constante."

  constants_vs_variables:
    creative_test:
      variable: creative (imagem/video)
      constants: [copy, audience, placement, budget, schedule]

    copy_test:
      variable: copy (primary text, headline, CTA)
      constants: [creative, audience, placement, budget, schedule]

    audience_test:
      variable: audience (targeting)
      constants: [creative, copy, placement, budget, schedule]

    placement_test:
      variable: placement (feed, stories, reels)
      constants: [creative, copy, audience, budget, schedule]
```

## Execucao

### Step 1: Criar Split Test via API

```yaml
api_call:
  tool: meta-ads-mcp
  action: create_campaign
  params:
    name: "[TEST] [VARIAVEL] - [HIPOTESE CURTA] - [DATA]"
    objective: "{{same_as_original}}"
    status: PAUSED

# O servidor deste squad nao tem create_ad_study. Com ele, a pessoa cria o teste A/B em Experimentos, no Gerenciador de Anuncios, com os valores abaixo.
split_config: # criar so depois da confirmacao do Step 3: divide a entrega do adset original
  tool: meta-ads-mcp
  action: create_ad_study
  params:
    name: "AB Test - {{test_variable}} - {{date}}"
    type: SPLIT_TEST
    start_time: "{{now}}"
    end_time: "{{now + duration}}"
    confidence_level: 95  # nivel de confianca

    cells:
      - name: "Control (A)"
        adsets: ["{{original_adset_id}}"]
        percent: 50

      - name: "Variant (B)"
        adsets: ["{{variant_adset_id}}"]
        percent: 50

    primary_outcome:
      metric: "{{CPA|ROAS|CTR|CPL}}"
      direction: "{{MINIMIZE|MAXIMIZE}}"
```

### Step 2: Criar Variantes

```yaml
# Para CREATIVE TEST:
variant_creation:
  type: creative
  api_calls:
    - tool: meta-ads-mcp
      action: create_ad_creative
      params:
        # Tudo igual ao controle EXCETO o criativo
        name: "Variant B - [descricao do criativo]"
        page_id: "{{same_page_id}}"
        headline: "{{same_headline}}"
        message: "{{same_primary_text}}"
        call_to_action_type: "{{same_cta}}"
        link: "{{same_url}}"
        image_hash: "{{NEW_image_hash}}"  # VARIAVEL
      output: creative_id
    - tool: meta-ads-mcp
      action: create_ad
      params:
        adset_id: "{{variant_adset_id}}"
        name: "Variant B - [descricao do criativo]"
        creative_id: "{{creative_id}}"

# Para COPY TEST:
variant_creation:
  type: copy
  api_calls:
    - tool: meta-ads-mcp
      action: create_ad_creative
      params:
        name: "Variant B - [descricao da copy]"
        page_id: "{{same_page_id}}"
        headline: "{{NEW_headline}}"  # VARIAVEL
        message: "{{NEW_primary_text}}"  # VARIAVEL
        call_to_action_type: "{{same_cta}}"
        link: "{{same_url}}"
        image_hash: "{{same_image_hash}}"
      output: creative_id
    - tool: meta-ads-mcp
      action: create_ad
      params:
        adset_id: "{{variant_adset_id}}"
        name: "Variant B - [descricao da copy]"
        creative_id: "{{creative_id}}"

# Para AUDIENCE TEST:
variant_creation:
  type: audience
  api_calls:
    - tool: meta-ads-mcp
      action: create_adset
      params:
        campaign_id: "{{test_campaign_id}}"
        name: "Variant B - [descricao do publico]"
        targeting: "{{NEW_targeting}}"  # VARIAVEL
        # Tudo mais igual
        daily_budget: "{{same_budget}}"
        optimization_goal: "{{same_goal}}"
```

### Step 3: Ativar Teste

```yaml
approval_gate: |
  Mostrar resumo do teste:
  - Hipotese: "{{hypothesis}}"
  - Variavel: "{{test_variable}}"
  - Control (A): "{{control_description}}"
  - Variant (B): "{{variant_description}}"
  - Metrica primaria: "{{primary_metric}}"
  - Budget: R${{budget}}/dia (50/50 split)
  - Duracao: {{duration}} horas

  Aguardar confirmacao.

activation:
  tool: meta-ads-mcp
  action: update_campaign_status
  params:
    campaign_id: "{{test_campaign_id}}"
    status: ACTIVE
    confirm: true  # so depois do "sim"
# Adsets e ads tambem nascem PAUSED: ver o step 5 de publish-campaign.md
```

### Step 4: Monitoramento Automatizado

```yaml
monitoring:
  schedule:
    every_12h:
      agent: "@performance-analyst"
      checks:
        - delivery_balance  # ambas variantes entregando?
        - spend_pace  # budget sendo consumido?
        - sample_size  # conversoes suficientes?

      early_stop_rules: # propor na hora; pausar ou encerrar so com aprovacao do usuario
        - condition: "Uma variante com CPA > 3x da outra E 100+ impressoes"
          action: "Propor KILL da variante perdedora sem esperar o fim do teste; pausar so com aprovacao."
          confidence: "Alta — diferenca muito grande para reverter"

        - condition: "Ambas variantes com CPA > 2x target"
          action: "Propor KILL do teste inteiro; pausar so com aprovacao. Problema nao e a variavel testada."
          escalate: "@ad-midas"

    at_end:
      agent: "@performance-analyst"
      action: "Calcular resultado final"
```

### Step 5: Declarar Resultado

```yaml
result_calculation:
  tool: meta-ads-mcp
  action: get_adset_insights  # uma chamada por adset; para comparar ads, get_ad_insights com ad_id
  params:
    adset_id: "{{control_adset}}"  # depois, "{{variant_adset}}"
    date_preset: "{{test_period}}"

  analysis:
    primary_metric: "{{CPA|ROAS|CTR}}"

    statistical_significance:
      method: "two_proportion_z_test"  # para CTR
      # ou "t_test" para CPA/ROAS
      confidence_required: 95%
      min_sample: 100  # conversoes por variante (ideal)

  decision_tree: # propor ao usuario; escalar, estender ou pausar so com aprovacao
    winner_clear:
      condition: "confidence >= 95% AND difference >= 10%"
      action: "DECLARAR VENCEDOR. Escalar."

    marginal:
      condition: "confidence >= 90% AND difference < 10%"
      action: "Estender teste por mais 72h OU aceitar empate."

    inconclusive:
      condition: "confidence < 90%"
      action: "Teste inconclusivo. Aumentar budget ou duracao."

    both_bad:
      condition: "Ambas variantes abaixo do target"
      action: "KILL ambas. Repensar hipotese."
      escalate: "@ad-midas"
```

### Step 6: Executar Acao

```yaml
# ANTES de qualquer chamada abaixo: mostrar resultado e mudancas propostas ao usuario e esperar o "sim"
post_test:
  winner_clear:
    approval_gate: "Mostrar o resultado e pedir confirmacao antes de pausar o perdedor e escalar o vencedor."
    # O servidor deste squad nao tem update_adset: passe os IDs e os valores, e a pessoa faz no Gerenciador de Anuncios.
    api_calls:
      # Pausar perdedor
      - tool: meta-ads-mcp
        action: update_adset
        params:
          adset_id: "{{loser_adset}}"
          status: PAUSED

      # Escalar vencedor (+20% budget)
      - tool: meta-ads-mcp
        action: update_adset
        params:
          adset_id: "{{winner_adset}}"
          daily_budget: "{{current_budget * 1.2}}"

    next_test: |
      Recomendar proximo teste baseado em learnings.
      Ex: Se criativo A venceu, testar variacao de copy no criativo A.

  inconclusive:
    action: |
      Manter ambos rodando com budget reduzido.
      Agendar novo teste com diferenca mais dramatica.
```

## Output

```yaml
ab_test_report:
  test:
    id: "{{test_id}}"
    hypothesis: "{{hypothesis}}"
    variable: "{{test_variable}}"
    duration: "{{hours}}h"
    budget_total: "R${{total_spent}}"

  results:
    control:
      name: "{{control_name}}"
      metric_value: "{{control_metric}}"
      spend: "R${{control_spend}}"
      conversions: "{{control_conversions}}"

    variant:
      name: "{{variant_name}}"
      metric_value: "{{variant_metric}}"
      spend: "R${{variant_spend}}"
      conversions: "{{variant_conversions}}"

  decision:
    winner: "{{control|variant|inconclusive}}"
    confidence: "{{percentage}}%"
    improvement: "{{percentage}}% {{better|worse}}"
    action_taken: "{{scale_winner|extend_test|kill_all}}"

  learnings:
    - "{{insight_1}}"
    - "{{insight_2}}"

  next_test_recommendation:
    variable: "{{next_variable}}"
    hypothesis: "{{next_hypothesis}}"
```

---

_Task: Run A/B Test | @performance-analyst | Execution: API-first via meta-ads-mcp_
