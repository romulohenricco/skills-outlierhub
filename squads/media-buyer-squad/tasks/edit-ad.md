---
task: Edit Ad
responsavel: '@creative-analyst'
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
  - ad_id: ID do anuncio a editar (ou campaign_id para listar ads)
  - edit_type: Tipo de edicao (creative|copy|cta|url|all)
  - new_content: Conteudo novo (imagem/video, texto, CTA, URL)
  - reason: Motivo da edicao (fatigue|performance|refresh|test)
Saida: |
  - ad_id: ID do anuncio editado
  - changes_applied: Lista de mudancas aplicadas
  - previous_state: Estado anterior (para rollback)
  - new_status: Status apos edicao (active|in_review)
  - rollback_available: Se e possivel reverter
Checklist:
  - '[ ] Identificar ad(s) para editar'
  - '[ ] Capturar estado atual (snapshot)'
  - '[ ] Aplicar edicoes via API'
  - '[ ] Verificar status de review'
  - '[ ] Monitorar performance pos-edicao (24h)'
  - '[ ] Comparar com performance anterior'
---

# Edit Ad Task

## Objetivo

Editar anuncios existentes via Meta API — swap de criativos, atualizacao de copy, mudanca de CTA. Operacional com snapshot para rollback.

## Elicitacao (obrigatoria)

### Perguntas ao Usuario

1. **Qual anuncio editar?**
   - Ad ID: \_\_\_ (ou listar ads de uma campanha)

2. **O que quer editar?**
   - [ ] Criativo (imagem/video)
   - [ ] Copy (primary text e/ou headline)
   - [ ] CTA (call to action)
   - [ ] URL de destino
   - [ ] Tudo (refresh completo)

3. **Motivo da edicao?**
   - [ ] Creative fatigue (CTR caindo, frequency alta)
   - [ ] Performance ruim (CPA acima do target)
   - [ ] Refresh programado (rotacao semanal)
   - [ ] Teste de variacao

4. **Tem o novo conteudo pronto?**
   - [ ] Sim (fornecer assets)
   - [ ] Nao (preciso que @creative-analyst gere)

## Execucao

### Step 1: Listar e Identificar Ads

```yaml
api_call:
  tool: meta-ads-mcp
  action: get_ads
  params:
    campaign_id: "{{campaign_id}}"  # ou adset_id; com o ad_id em maos, ache o anuncio na lista
    status: ALL
  # As metricas da tabela vem de get_ad_insights (ad_id)

output: |
  Mostrar tabela:
  | # | Ad Name | Status | CTR | CPA | Spend | Creative |
  | 1 | Ad - Hook A | ACTIVE | 1.2% | R$45 | R$230 | img_abc |
  | 2 | Ad - Hook B | ACTIVE | 0.4% | R$92 | R$180 | img_def |

  Pedir ao usuario: "Qual ad editar? (numero ou 'todos')"
```

### Step 2: Snapshot do Estado Atual

```yaml
snapshot:
  purpose: "Salvar estado atual para rollback se necessario"

  api_call:
    tool: meta-ads-mcp
    action: get_ad_creative
    params:
      creative_id: "{{creative_id}}"  # vem de get_ads, no step 1

  store_as:
    previous_state:
      ad_id: "{{ad_id}}"
      ad_name: "{{name}}"
      creative:
        creative_id: "{{creative_id}}" # usado no rollback
        title: "{{headline}}"
        body: "{{primary_text}}"
        image_hash: "{{image_hash}}"
        video_id: "{{video_id}}"
        cta: "{{cta_type}}"
        link: "{{url}}"
      captured_at: "{{timestamp}}"
      metrics_at_snapshot:
        ctr: "{{current_ctr}}"
        cpa: "{{current_cpa}}"
        spend: "{{total_spend}}"
```

### Step 3: Gerar Novo Conteudo (se necessario)

```yaml
if_no_content:
  # Delegar para @creative-analyst
  delegation:
    agent: "@creative-analyst"

    for_creative:
      command: "*brief {{product}}"
      output: "Brief com novos hooks e direcionamento visual"

    for_copy:
      command: "*copy {{type}}"
      output: "3 variantes de copy (primary + headline + description)"

    for_hooks:
      command: "*hooks {{product}}"
      output: "10+ hooks frescos em 6 categorias"

  approval_gate: |
    Mostrar opcoes geradas ao usuario.
    Aguardar selecao antes de aplicar.
```

### Step 4: Aplicar Edicoes via API

```yaml
# ANTES de qualquer update_ad: mostrar ao usuario o anuncio atual e o novo e esperar o "sim"
# O servidor deste squad nao tem update_ad: crie o criativo novo e passe o creative_id para a pessoa trocar no Gerenciador de Anuncios.

# CREATIVE EDIT (imagem/video)
creative_edit:
  # Upload novo asset se necessario
  upload:
    tool: meta-ads-mcp
    action: upload_image  # este servidor nao envia video
    params:
      image_url: "{{new_image_public_url}}"
    output: image_hash

  # Criar novo AdCreative
  create_creative:
    tool: meta-ads-mcp
    action: create_ad_creative
    params:
      name: "Creative - {{variant_name}} - {{date}}"
      page_id: "{{page_id}}"
      image_hash: "{{new_image_hash}}"
      link: "{{same_url}}"
      message: "{{same_or_new_primary_text}}"
      headline: "{{same_or_new_headline}}"
      call_to_action_type: "{{same_or_new_cta}}"
    output: creative_id

  # Atualizar ad com novo creative
  update_ad:
    tool: meta-ads-mcp
    action: update_ad
    params:
      ad_id: "{{ad_id}}"
      creative:
        creative_id: "{{new_creative_id}}"

# COPY EDIT
copy_edit:
  create_creative:
    tool: meta-ads-mcp
    action: create_ad_creative
    params:
      name: "Creative - New Copy - {{date}}"
      page_id: "{{page_id}}"
      image_hash: "{{same_image_hash}}"
      link: "{{same_url}}"
      message: "{{NEW_primary_text}}"
      headline: "{{NEW_headline}}"
      description: "{{NEW_description}}"
      call_to_action_type: "{{same_cta}}"
    output: creative_id

  update_ad:
    tool: meta-ads-mcp
    action: update_ad
    params:
      ad_id: "{{ad_id}}"
      creative:
        creative_id: "{{new_creative_id}}"

# CTA EDIT
cta_edit:
  # Mesmo creative, novo CTA
  options:
    - LEARN_MORE
    - SHOP_NOW
    - SIGN_UP
    - SUBSCRIBE
    - DOWNLOAD
    - GET_OFFER
    - BOOK_NOW
    - CONTACT_US

# URL EDIT
url_edit:
  update_ad:
    tool: meta-ads-mcp
    action: update_ad
    params:
      ad_id: "{{ad_id}}"
      creative:
        creative_id: "{{creative_with_new_url}}"
      url_tags: "utm_source=meta&utm_medium=paid&utm_campaign={{campaign}}&utm_content={{ad_name}}"
```

### Step 5: Verificar Status

```yaml
post_edit_check:
  tool: meta-ads-mcp
  action: get_ads  # traz effective_status; o motivo de uma recusa aparece no Gerenciador de Anuncios
  params:
    adset_id: "{{adset_id}}"

  status_handling:
    ACTIVE: "Edicao aplicada com sucesso. Ad continua rodando."
    PENDING_REVIEW: "Ad em review pela Meta. Prazo: 24h. Monitorar."
    DISAPPROVED: |
      Ad rejeitado. Motivo: {{review_feedback}}
      Opcoes:
      1. Ajustar conteudo e resubmeter
      2. Rollback para estado anterior
      3. Escalar para @ad-midas
```

### Step 6: Monitorar Performance Pos-Edicao

```yaml
monitoring:
  24h_post_edit:
    agent: "@performance-analyst"
    compare:
      metrics: [CTR, CPA, ROAS, hook_rate]
      before: "{{snapshot_metrics}}"
      after: "{{current_metrics}}"

    decision:
      improved: "Manter nova versao. Reportar sucesso."
      same: "Sem diferenca significativa. Manter e monitorar mais 48h."
      worse: |
        Performance piorou.
        Opcoes:
        1. Rollback via snapshot (restaurar creative anterior)
        2. Ajustar e tentar outra variacao
        3. Escalar para @ad-midas
```

## Rollback

```yaml
rollback:
  trigger: "Performance piorou OU ad rejeitado, com aprovacao do usuario"

  api_call:
    tool: meta-ads-mcp
    action: update_ad
    params:
      ad_id: "{{ad_id}}"
      creative:
        creative_id: "{{previous_creative_id}}"

  confirmation: "Rollback aplicado. Ad restaurado para versao anterior."
```

## Output

```yaml
edit_report:
  ad:
    id: "{{ad_id}}"
    name: "{{ad_name}}"
    campaign: "{{campaign_name}}"

  changes:
    edit_type: "{{creative|copy|cta|url|all}}"
    reason: "{{fatigue|performance|refresh|test}}"

    before:
      creative: "{{previous_creative_summary}}"
      metrics: {ctr: "{{prev_ctr}}", cpa: "{{prev_cpa}}"}

    after:
      creative: "{{new_creative_summary}}"
      status: "{{active|in_review}}"

  rollback:
    available: true
    snapshot_id: "{{snapshot_timestamp}}"
    command: "*rollback {{ad_id}}"

  monitoring:
    next_check: "{{24h_from_now}}"
    assigned_to: "@performance-analyst"
    compare_with: "{{snapshot_metrics}}"
```

---

_Task: Edit Ad | @creative-analyst | Execution: API-first via meta-ads-mcp_
