---
task: Select Audience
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
Entrada: |
  - objective: Objetivo da campanha (vendas|leads|trafego)
  - product: Produto/servico
  - icp: Perfil do cliente ideal (se disponivel)
  - existing_data: Dados existentes (pixel data, customer lists, etc.)
  - budget: Budget diario (impacta tamanho de audiencia)
Saida: |
  - audiences: Lista de audiences com os IDs (informados pela pessoa que criou)
  - audience_tiers: Organizacao por temperatura (hot/warm/cold)
  - targeting_specs: Specs completos para cada adset
  - estimated_reach: Alcance estimado por audience
  - budget_allocation: Distribuicao de budget por tier
Checklist:
  - '[ ] Mapear fontes de dados disponiveis'
  - '[ ] Criar Custom Audiences (retargeting)'
  - '[ ] Criar Lookalike Audiences'
  - '[ ] Definir Interest-based audiences'
  - '[ ] Organizar por temperatura (hot/warm/cold)'
  - '[ ] Verificar tamanho de cada audience'
  - '[ ] Definir exclusoes entre tiers'
  - '[ ] Alocar budget por tier'
---

# Select Audience Task

## Objetivo

Definir e organizar os publicos da campanha — custom audiences, lookalikes e interest-based.

> O servidor deste squad nao cria, nao lista nem mede publicos. Os blocos com `create_custom_audience`, `create_lookalike_audience`, `search_targeting` e `get_custom_audience(s)` servem de receita: a pessoa cria cada publico no Gerenciador de Anuncios e devolve o ID e o tamanho. Se voce conectar outro MCP da Meta que tenha essas acoes, elas rodam com a aprovacao da pessoa.

## Elicitacao (obrigatoria)

### Perguntas ao Usuario

1. **Qual o produto/servico?**
   - Nome: ___
   - Ticket: R$___
   - Categoria: ___

2. **Tem pixel com dados?**
   - [ ] Sim, pixel ativo com historico (quantos meses? ___)
   - [ ] Sim, mas pouco dado (< 1000 eventos)
   - [ ] Nao, pixel novo/sem dados

3. **Tem lista de clientes?**
   - [ ] Sim (email list, phone list)
   - [ ] Nao

4. **Quem e o cliente ideal?**
   - Idade: ___
   - Genero: ___
   - Localizacao: ___
   - Interesses: ___
   - Dores/desejos: ___

5. **Budget diario?**
   - R$\_\_\_/dia (impacta tamanho minimo de audience)

## Framework: Audience Temperature (Jeremy Haynes)

```yaml
audience_tiers:
  hot:
    description: "Ja conhecem e interagiram com voce"
    examples:
      - Compradores (Purchase 180d)
      - Leads (Lead 90d)
      - Adicionaram ao carrinho (ATC 30d)
    budget_share: "20%"
    expected_cpa: "Mais baixo"
    volume: "Mais limitado"

  warm:
    description: "Conhecem voce, ainda nao converteram"
    examples:
      - Visitantes do site (ViewContent 60d)
      - Engajados Instagram (90d)
      - Video Viewers 75% (60d)
      - Email list (nao compradores)
    budget_share: "30%"
    expected_cpa: "Medio"
    volume: "Moderado"

  cold:
    description: "Nao te conhecem — aquisicao"
    examples:
      - Lookalike Purchasers 1%
      - Lookalike Leads 1-2%
      - Interest-based targeting
      - Broad targeting (open)
    budget_share: "50%"
    expected_cpa: "Mais alto"
    volume: "Maior escala"
```

## Execucao

### Step 1: Mapear Fontes de Dados

```yaml
data_sources:
  tool: meta-ads-mcp
  action: get_custom_audiences
  params:
    ad_account_id: "{{ad_account_id}}"
    fields: ["name", "subtype", "approximate_count", "data_source", "delivery_status"]

  # Tambem verificar pixel data disponivel:
  pixel_data:
    tool: meta-pixel
    action: get_pixel_stats
    params:
      pixel_id: "{{pixel_id}}"
      period: "last_7d"  # o maior periodo que a Meta devolve
    output: |
      Eventos disponiveis:
      - PageView: {{count}}
      - ViewContent: {{count}}
      - AddToCart: {{count}}
      - Purchase: {{count}}
      - Lead: {{count}}

output: |
  Mostrar ao usuario:
  "Fontes de dados encontradas:
   - Pixel: {{events_summary}}
   - Custom Audiences existentes: {{count}}
   - Dados suficientes para LAL: {{yes/no}} (minimo 100 eventos)"
```

### Step 2: Criar Custom Audiences (HOT + WARM)

```yaml
# HOT: Compradores
hot_purchasers:
  tool: meta-ads-mcp
  action: create_custom_audience
  params:
    name: "HOT - Purchasers 180d"
    subtype: WEBSITE
    rule:
      inclusions:
        operator: "or"
        rules:
          - event_sources: [{id: "{{pixel_id}}", type: "pixel"}]
            retention_seconds: 15552000  # 180 dias
            filter:
              operator: "and"
              filters:
                - field: "event"
                  operator: "eq"
                  value: "Purchase"

# HOT: Leads
hot_leads:
  tool: meta-ads-mcp
  action: create_custom_audience
  params:
    name: "HOT - Leads 90d"
    subtype: WEBSITE
    rule:
      inclusions:
        operator: "or"
        rules:
          - event_sources: [{id: "{{pixel_id}}", type: "pixel"}]
            retention_seconds: 7776000  # 90 dias
            filter:
              operator: "and"
              filters:
                - field: "event"
                  operator: "eq"
                  value: "Lead"

# WARM: Visitantes do site
warm_visitors:
  tool: meta-ads-mcp
  action: create_custom_audience
  params:
    name: "WARM - Site Visitors 60d"
    subtype: WEBSITE
    rule:
      inclusions:
        operator: "or"
        rules:
          - event_sources: [{id: "{{pixel_id}}", type: "pixel"}]
            retention_seconds: 5184000  # 60 dias
            filter:
              operator: "and"
              filters:
                - field: "event"
                  operator: "eq"
                  value: "ViewContent"

# WARM: Engajados Instagram
warm_ig_engaged:
  tool: meta-ads-mcp
  action: create_custom_audience
  params:
    name: "WARM - IG Engaged 90d"
    subtype: ENGAGEMENT
    rule:
      inclusions:
        operator: "or"
        rules:
          - object_id: "{{instagram_account_id}}"
            event_sources: [{id: "{{ig_id}}", type: "ig_business"}]
            retention_seconds: 7776000

# WARM: Video Viewers
warm_video:
  tool: meta-ads-mcp
  action: create_custom_audience
  params:
    name: "WARM - Video 75% 60d"
    subtype: ENGAGEMENT
    rule:
      inclusions:
        operator: "or"
        rules:
          - object_id: "{{video_ids}}"
            event_sources: [{type: "video"}]
            retention_seconds: 5184000
            filter:
              operator: "and"
              filters:
                - field: "video_watched"
                  operator: "gte"
                  value: 75
```

### Step 3: Criar Lookalike Audiences (COLD)

```yaml
# LAL Ladder (Jeremy Haynes framework)
lal_ladder:
  # LAL 1% — mais similar, menor alcance
  lal_1pct:
    tool: meta-ads-mcp
    action: create_lookalike_audience
    params:
      name: "COLD - LAL Purchasers 1%"
      origin_audience_id: "{{hot_purchasers_id}}"
      target_country: "BR"
      ratio: 0.01  # 1%

  # LAL 2% — equilibrio
  lal_2pct:
    tool: meta-ads-mcp
    action: create_lookalike_audience
    params:
      name: "COLD - LAL Purchasers 2%"
      origin_audience_id: "{{hot_purchasers_id}}"
      target_country: "BR"
      ratio: 0.02

  # LAL 3-5% — maior alcance, menos similar
  lal_5pct:
    tool: meta-ads-mcp
    action: create_lookalike_audience
    params:
      name: "COLD - LAL Purchasers 5%"
      origin_audience_id: "{{hot_purchasers_id}}"
      target_country: "BR"
      ratio: 0.05

  # LAL de Leads (se nao tem purchasers suficientes)
  lal_leads:
    tool: meta-ads-mcp
    action: create_lookalike_audience
    params:
      name: "COLD - LAL Leads 1%"
      origin_audience_id: "{{hot_leads_id}}"
      target_country: "BR"
      ratio: 0.01

selection_rule: |
  Usar LAL de Purchasers se >= 100 purchases nos ultimos 180d.
  Se < 100 purchases, usar LAL de Leads.
  Se < 100 leads, usar LAL de ViewContent.
  Se nenhum evento suficiente, usar Interest-based (Step 4).
```

### Step 4: Interest-Based Audiences (COLD — sem dados de pixel)

```yaml
interest_targeting:
  tool: meta-ads-mcp
  action: search_targeting
  params:
    type: "adinterest"
    q: "{{product_related_keywords}}"

  output: |
    Lista de interesses disponiveis com audience_size.
    Selecionar 3-5 interesses relevantes.

  create_adset_targeting:
    name: "COLD - Interests [Category]"
    targeting:
      geo_locations:
        countries: ["BR"]
        # ou regions/cities especificas
      age_min: "{{icp_age_min}}"
      age_max: "{{icp_age_max}}"
      genders: "{{icp_gender}}"  # 0=all, 1=male, 2=female
      flexible_spec:
        - interests:
            - id: "{{interest_id_1}}"
              name: "{{interest_name_1}}"
            - id: "{{interest_id_2}}"
              name: "{{interest_name_2}}"
      excluded_custom_audiences:
        - id: "{{hot_purchasers_id}}"  # excluir quem ja comprou
        - id: "{{hot_leads_id}}"  # excluir leads existentes

  # BROAD (sem interesses — Advantage+ Audience)
  broad_targeting:
    name: "COLD - Broad"
    targeting:
      geo_locations:
        countries: ["BR"]
      age_min: "{{icp_age_min}}"
      age_max: "{{icp_age_max}}"
      # Sem interesses — deixar Meta otimizar
    note: "Recomendado quando pixel tem 500+ conversoes. Meta otimiza melhor que targeting manual."
```

### Step 5: Organizar e Excluir Sobreposicao

```yaml
exclusion_rules:
  principle: "Cada pessoa deve estar em apenas um tier"

  hot_adsets:
    exclude: []  # hot nao exclui ninguem

  warm_adsets:
    exclude:
      - "{{hot_purchasers_id}}"
      - "{{hot_leads_id}}"

  cold_adsets:
    exclude:
      - "{{hot_purchasers_id}}"
      - "{{hot_leads_id}}"
      - "{{warm_visitors_id}}"
      - "{{warm_ig_engaged_id}}"

  reason: |
    Sem exclusoes, a mesma pessoa aparece em multiplos adsets.
    Isso infla custos e confunde atribuicao.
```

### Step 6: Verificar Tamanho e Alocar Budget

```yaml
size_check:
  tool: meta-ads-mcp
  action: get_custom_audience
  params:
    audience_id: "{{each_audience_id}}"
    fields: ["approximate_count", "delivery_estimate"]

  thresholds:
    minimum: 1000  # abaixo disso, audience muito pequeno
    ideal_hot: "1K - 50K"
    ideal_warm: "10K - 500K"
    ideal_cold: "500K - 10M"

    if_too_small:
      hot: "Expandir janela (180d → 365d) ou combinar audiences"
      warm: "Expandir janela ou adicionar mais fontes de engajamento"
      cold: "Aumentar % do LAL (1% → 2%) ou adicionar interesses"

budget_allocation:
  formula:
    hot: "20% do budget diario"
    warm: "30% do budget diario"
    cold: "50% do budget diario"

  example:
    total: "R$100/dia"
    hot: "R$20/dia"
    warm: "R$30/dia"
    cold: "R$50/dia"

  adjustment: |
    Se hot audiences muito pequenos (< 5K), redistribuir:
    hot: 10%, warm: 30%, cold: 60%
```

## Output

```yaml
audience_report:
  summary:
    total_audiences: "{{count}}"
    total_reach: "{{estimated_total_reach}}"
    data_quality: "{{rich|moderate|limited}}"

  tiers:
    hot:
      audiences:
        - id: "{{id}}"
          name: "HOT - Purchasers 180d"
          size: "{{approximate_count}}"
          budget: "R${{budget}}"
      total_reach: "{{reach}}"
      budget_share: "20%"

    warm:
      audiences:
        - id: "{{id}}"
          name: "WARM - Site Visitors 60d"
          size: "{{approximate_count}}"
          budget: "R${{budget}}"
        - id: "{{id}}"
          name: "WARM - IG Engaged 90d"
          size: "{{approximate_count}}"
          budget: "R${{budget}}"
      total_reach: "{{reach}}"
      budget_share: "30%"

    cold:
      audiences:
        - id: "{{id}}"
          name: "COLD - LAL Purchasers 1%"
          size: "{{approximate_count}}"
          budget: "R${{budget}}"
        - id: "{{id}}"
          name: "COLD - Interests"
          size: "{{approximate_count}}"
          budget: "R${{budget}}"
      total_reach: "{{reach}}"
      budget_share: "50%"

  exclusion_matrix:
    hot_excludes: "nenhum"
    warm_excludes: "hot audiences"
    cold_excludes: "hot + warm audiences"

  next_steps:
    - "Com os IDs em maos, usar em *publish-campaign"
    - "Monitorar saturacao via frequency (target < 2.0)"
    - "Expandir LAL ladder apos 2 semanas se performance estavel"
```

---

_Task: Select Audience | @ad-midas | Execution: plano do agente, criacao pela pessoa_
