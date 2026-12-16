---
task: Publish Campaign
responsavel: '@ad-midas'
responsavel_type: agent
atomic_layer: task
status: active
squad: media-buyer-squad
version: 1.0.0
execution_type: agent
elicit: true
tools_required:
  - meta-ads-mcp
  - meta-pixel
Entrada: |
  - campaign_structure: Estrutura da campanha (output de create-campaign)
  - creatives: Assets criativos aprovados (imagens/videos + copy)
  - audiences: Publicos definidos (output de select-audience)
  - tracking_status: Pixel/CAPI verificado (output de install-pixel)
  - budget: Orcamento diario aprovado
Saida: |
  - campaign_id: ID da campanha criada na plataforma
  - adset_ids: IDs dos adsets criados
  - ad_ids: IDs dos anuncios criados
  - campaign_url: Link direto no Ads Manager
  - publish_status: Status de publicacao (published|in_review|rejected)
  - monitoring_schedule: Agenda de monitoramento pos-launch
Checklist:
  - '[ ] Validar tracking ativo (pixel + CAPI)'
  - '[ ] Criar campanha via API (campaign level)'
  - '[ ] Criar adsets com audiences e budgets'
  - '[ ] Criar ads com creatives e copy'
  - '[ ] Submeter para review da plataforma'
  - '[ ] Verificar status de aprovacao'
  - '[ ] Ativar monitoramento pos-launch'
  - '[ ] Reportar IDs e status ao usuario'
---

# Publish Campaign Task

## Objetivo

Publicar campanha completa via Meta Marketing API — da criacao da campanha ate a submissao para review. Execucao real, com aprovacao do usuario antes de criar e de ativar.

## Pre-requisitos (Blocking)

Antes de publicar, validar que TODOS os inputs existem:

```yaml
pre_check:
  tracking:
    validator: "@pixel-specialist *audit"
    required: pixel_active AND capi_active
    on_fail: ABORT — "Tracking incompleto. Rode *install-pixel primeiro."

  creatives:
    validator: "@creative-analyst *fatigue"
    required: min 3 variacoes de ad
    on_fail: ABORT — "Minimo 3 criativos. Rode *brief primeiro."

  audiences:
    validator: "@ad-midas *select-audience"
    required: min 2 adsets (cold + warm/hot)
    on_fail: ABORT — "Audiences nao definidos. Rode *select-audience primeiro."
```

## Execucao

### Step 1: Criar Campanha (Campaign Level)

```yaml
api_call:
  tool: meta-ads-mcp
  action: create_campaign
  params:
    name: "[TIPO] - [PRODUTO] - [DATA]"
    objective: # OUTCOME_SALES | OUTCOME_LEADS | OUTCOME_TRAFFIC
    status: PAUSED  # sempre criar pausada primeiro
    special_ad_categories: []  # ou CREDIT, HOUSING, EMPLOYMENT se aplicavel
    bid_strategy: LOWEST_COST_WITHOUT_CAP  # default seguro

approval_gate: |
  Mostrar ao usuario:
  - Nome da campanha
  - Objetivo selecionado
  - Bid strategy
  Aguardar confirmacao antes de prosseguir.
```

### Step 2: Criar Adsets

```yaml
api_call:
  tool: meta-ads-mcp
  action: create_adset
  per_adset:
    - name: "HOT - [Audience Name]"
      targeting: # JSON com o output de select-audience
      daily_budget: # % do budget total, em centavos (R$ 50,00 = 5000)
      optimization_goal: # OFFSITE_CONVERSIONS | LEAD_GENERATION
      billing_event: IMPRESSIONS
      promoted_object: # JSON com pixel_id (do install-pixel output) e custom_event_type (PURCHASE | LEAD | ADD_TO_CART)
      start_time: # so se for agendado, em ISO 8601
      # end_time: sem ele, nao ha fim definido
      # posicionamentos: automaticos; para escolher, use publisher_platforms dentro de targeting

    - name: "WARM - [Audience Name]"
      # ... mesma estrutura

    - name: "COLD - [Audience Name]"
      # ... mesma estrutura
```

### Step 3: Criar Criativos e Ads

```yaml
api_calls:
  # 3a. Criativo: imagem + copy
  - tool: meta-ads-mcp
    action: create_ad_creative
    per_creative:
      - name: "Creative - [Hook Variant] - [Format]"
        page_id: # pagina do Facebook que assina o anuncio
        image_hash: # do step 4 (este servidor nao envia video)
        headline: # headline
        message: # primary text
        call_to_action_type: # LEARN_MORE | SHOP_NOW | SIGN_UP
        link: # URL destino ja com as UTMs: utm_source=meta&utm_medium=paid&utm_campaign=[campanha]&utm_content=[anuncio]
    output: creative_id

  # 3b. Anuncio: liga o criativo ao adset
  - tool: meta-ads-mcp
    action: create_ad
    per_ad:
      - name: "Ad - [Hook Variant] - [Format]"
        adset_id: # do step 2
        creative_id: # do 3a
        tracking_specs: # JSON: [{"action.type":["offsite_conversion"],"fb_pixel":["ID do pixel"]}]
```

### Step 4: Upload de Imagens (antes do Step 3)

```yaml
api_call:
  tool: meta-ads-mcp
  action: upload_image
  params:
    image_url: # URL publica da imagem
    name: "creative-[variant]-[date]"
  output: image_hash  # usar no Step 3
```

### Step 5: Ativar Campanha

```yaml
approval_gate: |
  ANTES de ativar, mostrar resumo completo:
  - Campanha: [nome] (ID: [id])
  - Adsets: [quantidade] com budgets e status
  - Ads: [quantidade] por adset e status
  - Budget total: R$[valor]/dia
  - Tracking: [status]

  Perguntar: "Confirma ativacao? (sim/nao)"

api_call:
  tool: meta-ads-mcp
  action: update_campaign_status
  params:
    campaign_id: # do step 1
    status: ACTIVE
    confirm: true  # so depois do "sim"

adsets_e_ads: |
  Eles tambem nascem PAUSED, e o servidor deste squad so ativa a campanha. Sem ligar os dois, nada e veiculado.
  Combine com a pessoa, antes do step 2, um dos caminhos:
  a) criar adsets e ads ja com status ACTIVE e confirm: true. Com a campanha pausada, nada roda nem gasta ate ela ser ativada;
  b) ligar adsets e ads no Gerenciador de Anuncios depois de ativar a campanha.

post_activation:
  - Delegar monitoramento a @performance-analyst
  - Agendar primeiro check em 4h
  - Agendar review completa em 24h
```

### Step 6: Monitoramento Pos-Launch

```yaml
monitoring_schedule:
  4h_post_launch:
    agent: "@performance-analyst"
    check: delivery_status, spend_pace, impressions
    action: "Se delivery = 0, verificar rejeicao de ads"

  24h_post_launch:
    agent: "@performance-analyst"
    check: CPA, CTR, CPM, frequency, ROAS
    action: "Primeiro diagnostico. Se CPA > 2x target, alertar @ad-midas"

  48h_post_launch:
    agent: "@ad-midas"
    check: learning_phase_status
    action: "Se nao saiu do learning, avaliar budget/audience"

  72h_post_launch:
    agent: "@performance-analyst"
    check: full_diagnostic
    action: "Avaliar kill/scale rules e levar as recomendacoes ao usuario e a @ad-midas"
```

## Error Handling

```yaml
errors:
  api_rate_limit:
    action: "Aguardar 60s e retry (max 3 tentativas)"

  creative_rejected:
    action: "Reportar motivo. Delegar a @creative-analyst para ajuste."
    handoff: "@creative-analyst *refresh"

  audience_too_small:
    action: "Reportar. Delegar a @ad-midas *expand"

  insufficient_budget:
    action: "Alertar usuario. Budget minimo recomendado: R$30/dia por adset"

  pixel_not_firing:
    action: "Propor ao usuario a pausa da campanha. Delegar a @pixel-specialist *diagnose-tracking"
    severity: CRITICAL
```

## Output

```yaml
publish_report:
  campaign:
    id: "{{campaign_id}}"
    name: "{{campaign_name}}"
    status: "{{status}}"
    url: "https://business.facebook.com/adsmanager/manage/campaigns?act={{ad_account_id}}&selected_campaign_ids={{campaign_id}}"

  adsets:
    - id: "{{adset_id}}"
      name: "{{adset_name}}"
      budget: "R${{daily_budget}}"
      audience: "{{audience_name}}"

  ads:
    - id: "{{ad_id}}"
      name: "{{ad_name}}"
      creative: "{{creative_variant}}"
      status: "{{review_status}}"

  monitoring:
    next_check: "{{4h_from_now}}"
    full_review: "{{24h_from_now}}"
    assigned_to: "@performance-analyst"

  tracking:
    pixel_id: "{{pixel_id}}"
    capi_status: "{{capi_active}}"
    events_configured: ["ViewContent", "AddToCart", "Purchase"]
```

---

_Task: Publish Campaign | @ad-midas | Execution: API-first via meta-ads-mcp_
