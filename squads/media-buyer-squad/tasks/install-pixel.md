---
task: Install Pixel
responsavel: '@pixel-specialist'
responsavel_type: agent
atomic_layer: task
status: active
squad: media-buyer-squad
version: 1.0.0
execution_type: agent
elicit: true
tools_required:
  - meta-pixel
  - playwright
Entrada: |
  - website_url: URL do site/landing page
  - platform: Plataforma de ads (meta|google)
  - events: Eventos esperados no funil (ViewContent, Lead, Purchase, etc.)
  - tech_stack: Stack do site (wordpress|shopify|next.js|custom)
Saida: |
  - pixel_id: ID do pixel instalado
  - pixel_status: Status de instalacao (active|inactive|error)
  - capi_status: Status do CAPI (configured|pending|not_available)
  - events_configured: Lista de eventos configurados
  - emq_score: Event Match Quality score
  - snippet_code: Codigo de instalacao (se manual)
  - dedup_status: Status de deduplicacao browser+server
Checklist:
  - '[ ] Verificar se pixel ja existe'
  - '[ ] Criar pixel via API (se necessario)'
  - '[ ] Gerar snippet de instalacao'
  - '[ ] Configurar CAPI (server-side events)'
  - '[ ] Definir e configurar eventos do funil'
  - '[ ] Configurar deduplicacao (event_id)'
  - '[ ] Testar eventos com Test Events'
  - '[ ] Verificar EMQ (alvo: 8 ou mais, de 10)'
---

# Install Pixel Task

## Objetivo

Instalar e configurar pixel + CAPI de ponta a ponta via API. Gerar codigo, configurar eventos, validar tracking — tudo operacional.

## Elicitacao (obrigatoria)

### Perguntas ao Usuario

1. **Qual a URL do site/landing page?**
   - URL: ___

2. **Qual a plataforma de ads?**
   - [ ] Meta Ads (Facebook Pixel)
   - [ ] Google Ads (Google Tag)

3. **Qual a stack do site?**
   - [ ] WordPress
   - [ ] Shopify
   - [ ] Next.js / React
   - [ ] Custom (HTML/JS)

4. **Quais eventos do funil?**
   - [ ] PageView (automatico)
   - [ ] ViewContent (paginas de produto/vendas)
   - [ ] AddToCart (carrinho)
   - [ ] InitiateCheckout (checkout)
   - [ ] Purchase (compra)
   - [ ] Lead (captura de lead)
   - [ ] CompleteRegistration (registro)

5. **CAPI ja esta configurado?**
   - [ ] Sim (tenho server-side events)
   - [ ] Nao (preciso configurar)
   - [ ] Nao sei

## Execucao

### Step 1: Verificar Pixel Existente

```yaml
api_call:
  tool: meta-pixel
  action: get_pixel_info
  params:
    pixel_id: # se usuario informou

  # Se nao tem pixel_id:
  alternative: "A pessoa copia o ID no Gerenciador de Eventos; os servidores deste squad nao listam pixels."

decision:
  if_exists: "Usar pixel existente. Prosseguir para Step 3."
  if_not_exists: "Criar o pixel no Step 2."
```

### Step 2: Criar Pixel (se necessario)

Os servidores deste squad não criam pixel. A pessoa cria no Gerenciador de Eventos, com o nome `[NEGOCIO] - Pixel Principal`, e informa o ID.

### Step 3: Gerar Snippet de Instalacao

```yaml
snippet_generation:
  base_code: |
    <!-- Meta Pixel Code -->
    <script>
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '{{PIXEL_ID}}');
    fbq('track', 'PageView');
    </script>
    <noscript><img height="1" width="1" style="display:none"
    src="https://www.facebook.com/tr?id={{PIXEL_ID}}&ev=PageView&noscript=1"
    /></noscript>
    <!-- End Meta Pixel Code -->

  by_stack:
    wordpress:
      method: "Plugin — instalar 'Meta Pixel for WordPress' ou inserir no header.php"
      code_location: "<head> do tema"

    shopify:
      method: "Settings > Customer Events > Add Custom Pixel"
      code_location: "Custom pixel section"

    nextjs:
      method: "Componente no _app.tsx ou layout.tsx via next/script"
      code_location: "Layout root component"
      example: |
        import Script from 'next/script'

        export default function RootLayout({ children }) {
          return (
            <html>
              <head>
                <Script id="meta-pixel" strategy="afterInteractive">
                  {`/* pixel code here */`}
                </Script>
              </head>
              <body>{children}</body>
            </html>
          )
        }

    custom:
      method: "Inserir no <head> de todas as paginas"
      code_location: "Antes do </head>"
```

### Step 4: Configurar CAPI (Server-Side)

```yaml
capi_setup:
  required_params:
    mandatory:
      - external_id  # ou fbp cookie
      - client_ip_address
      - client_user_agent
    high_priority:
      - em  # email (SHA-256 lowercase)
      - ph  # phone (SHA-256, format E.164)
      - fn  # first name (SHA-256 lowercase)

  api_call: # modelo para o servidor do site; para testar, use test_event (Step 6)
    tool: meta-pixel
    action: send_event  # pelo servidor deste squad, so com confirm: true e depois do "sim"
    params:
      pixel_id: "{{pixel_id}}"
      event_name: "Purchase"  # exemplo
      event_time: "{{unix_timestamp}}"
      event_id: "{{unique_uuid}}"  # CRITICO para deduplicacao
      event_source_url: "{{page_url}}"
      user_data:
        em: "{{hashed_email}}"
        ph: "{{hashed_phone}}"
        client_ip_address: "{{ip}}"
        client_user_agent: "{{ua}}"
        external_id: "{{user_id}}"
        fbp: "{{fbp_cookie}}"
        fbc: "{{fbc_cookie}}"
      custom_data:
        currency: "BRL"
        value: "{{order_value}}"
        content_ids: ["{{product_id}}"]
        content_type: "product"

  dedup_rule: |
    CRITICO: Cada evento DEVE ter event_id unico e identico entre browser e server.
    Browser: fbq('track', 'Purchase', {}, {eventID: 'abc123'})
    Server: event_id: 'abc123'
    Isso permite a Meta deduplicar automaticamente.
```

### Step 5: Configurar Eventos do Funil

```yaml
event_setup:
  hierarchy:
    - event: PageView
      trigger: "Todas as paginas"
      method: "Automatico pelo pixel base code"

    - event: ViewContent
      trigger: "Pagina de produto ou vendas"
      params: "{content_ids, content_type, value, currency}"
      code: "fbq('track', 'ViewContent', {content_ids: ['PROD1'], content_type: 'product', value: 97.00, currency: 'BRL'});"

    - event: AddToCart
      trigger: "Click em adicionar ao carrinho"
      params: "{content_ids, content_type, value, currency}"

    - event: InitiateCheckout
      trigger: "Pagina de checkout"
      params: "{value, currency, num_items}"

    - event: Purchase
      trigger: "Pagina de obrigado / confirmacao"
      params: "{value, currency, content_ids, content_type, order_id}"

    - event: Lead
      trigger: "Formulario enviado com sucesso"
      params: "{content_name, content_category}"

  capi_mirror: |
    REGRA: Todo evento browser DEVE ter mirror server-side via CAPI.
    Sem excecao. Isso garante tracking pos-iOS14.
```

### Step 6: Testar com Test Events

```yaml
api_call:
  tool: meta-pixel
  action: test_event
  params:
    pixel_id: "{{pixel_id}}"
    test_event_code: "{{test_code_from_events_manager}}"
    event_name: "PageView"  # a Meta nao descarta evento de teste: um Purchase aqui contaria como compra. Hora, event_id e dados de teste o servidor gera
    confirm: true  # so depois do "sim"; sem ele o servidor recusa

verification:
  tool: meta-pixel
  action: get_pixel_stats
  params:
    pixel_id: "{{pixel_id}}"
    period: "last_hour"

  expected:
    events_received: "> 0"  # o evento de teste aparece na aba Testar eventos; aqui entram os disparos do pixel
    dedup_rate: "< 5% duplicatas"  # a pessoa confere no Gerenciador de Eventos
```

### Step 7: Verificar EMQ Score

```yaml
api_call:
  tool: meta-pixel
  action: get_emq_score
  params:
    pixel_id: "{{pixel_id}}"

thresholds:
  # nota de 0 a 10, por evento
  good: "8 ou mais"  # target
  acceptable: "6 a 7,9"  # melhorar user_data
  poor: "menos de 6"  # BLOCKER — precisa adicionar mais parametros de user_data
  no_score: "A Meta nao devolveu nota: conferir no Gerenciador de Eventos. Nao e nota zero."

improvement_actions:
  if_poor:
    - "Adicionar email hasheado (SHA-256)"
    - "Adicionar telefone hasheado (E.164 + SHA-256)"
    - "Garantir fbp/fbc cookies sendo enviados"
    - "Verificar client_ip e user_agent"
  if_acceptable:
    - "Adicionar first_name e last_name hasheados"
    - "Verificar external_id consistente"
```

## Error Handling

```yaml
errors:
  pixel_not_firing:
    diagnosis: "Verificar snippet no source code da pagina"
    tool: playwright
    action: "Navegar para URL, verificar network requests para facebook.com/tr"

  capi_events_not_arriving:
    diagnosis: "Verificar server logs, token de acesso, payload format"
    action: "Enviar test event via API e verificar em Events Manager"

  dedup_failing:
    diagnosis: "event_id nao bate entre browser e server"
    action: "Comparar event_id gerado em ambos os lados"

  emq_low:
    diagnosis: "Faltam parametros de user_data"
    action: "Listar parametros enviados vs requeridos. Priorizar email e phone."
```

## Output

```yaml
pixel_report:
  pixel:
    id: "{{pixel_id}}"
    name: "{{pixel_name}}"
    status: "active"
    created: "{{date}}"

  installation:
    method: "{{stack_method}}"
    snippet_delivered: true
    pages_verified: ["{{url1}}", "{{url2}}"]

  capi:
    status: "configured"
    events_mirrored: ["ViewContent", "AddToCart", "Purchase"]
    dedup_active: true
    access_token: "configured (masked)"

  events:
    configured: ["PageView", "ViewContent", "AddToCart", "InitiateCheckout", "Purchase"]
    tested: true
    test_results:
      events_received: "{{count}}"
      dedup_rate: "{{rate}}%"

  quality:
    emq_score: "{{score}}%"
    emq_status: "{{excellent|good|poor}}"
    recommendations: ["{{list}}"]

  next_steps:
    - "Monitorar EMQ diariamente por 7 dias"
    - "Verificar eventos em Events Manager"
    - "Prosseguir com *publish-campaign quando tracking estiver green"
```

---

_Task: Install Pixel | @pixel-specialist | Execution: API-first via meta-pixel + playwright_
