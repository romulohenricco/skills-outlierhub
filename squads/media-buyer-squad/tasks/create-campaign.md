---
task: Create Campaign
responsavel: '@ad-midas'
responsavel_type: agent
atomic_layer: task
status: active
squad: media-buyer-squad
version: 1.0.0
elicit: true
Entrada: |
  - objective: Objetivo da campanha (vendas|leads|tráfego)
  - product: Produto/serviço anunciado
  - budget: Orçamento diário
  - platform: Plataforma (meta|google)
Saida: |
  - campaign_structure: Estrutura completa da campanha
  - audiences: Públicos definidos (cold, warm, hot)
  - creative_brief: Brief para criativos (delegado a @creative-analyst)
  - tracking_requirements: Requisitos de tracking (delegado a @pixel-specialist)
Checklist:
  - '[ ] Definir objetivo da campanha'
  - '[ ] Escolher tipo de funil'
  - '[ ] Estruturar campanha (CBO/ABO)'
  - '[ ] Definir audiências por temperatura'
  - '[ ] Calcular budget por tier'
  - '[ ] Solicitar brief de criativos'
  - '[ ] Verificar tracking configurado'
  - '[ ] Criar campanha na plataforma'
---

# Create Campaign Task

## Objetivo

Criar estrutura completa de campanha seguindo best practices de media buying.

## Elicitação (obrigatória)

### Perguntas ao Usuário

1. **Qual o objetivo principal?**
   - [ ] Vendas (e-commerce, infoproduto)
   - [ ] Leads (captura de contatos)
   - [ ] Tráfego (awareness, conteúdo)

2. **Qual o produto/serviço?**
   - Nome:
   - Ticket médio:
   - Público-alvo resumido:

3. **Qual o orçamento diário?**
   - R$\_\_\_\_/dia

4. **Qual a plataforma principal?**
   - [ ] Meta Ads (Facebook/Instagram)
   - [ ] Google Ads
   - [ ] Ambas

5. **Tipo de funil:**
   - [ ] Tráfego Direto (Ad → PV → Checkout)
   - [ ] Funil de R$1 (Ad → Produto isca → Upsell)
   - [ ] Aula no Zoom (Ad → Landing → Webinar → Venda)
   - [ ] Lead Gen (Ad → Landing → Captura)

## Execução

### Step 1: Definir Estrutura

```yaml
campaign:
  name: '[TIPO] - [PRODUTO] - [DATA]'
  objective: # baseado na resposta
  optimization: # conversões, leads, tráfego

  structure:
    type: ABO # para teste inicial

    adsets:
      - name: 'HOT - Compradores'
        audience: 'Lookalike Purchasers 1%'
        budget_share: 20%

      - name: 'WARM - Engajados'
        audience: 'Visitantes 30d + Video Viewers 50%'
        budget_share: 30%

      - name: 'COLD - Interesses'
        audience: 'Interesses principais + LAL VC 1%'
        budget_share: 50%
```

### Step 2: Delegar Criativos

→ **@creative-analyst** via `*brief {produto}`

Output esperado: Brief completo com hooks, formatos, copy

### Step 3: Verificar Tracking

→ **@pixel-specialist** via `*audit-tracking`

Confirmar:

- [ ] Pixel instalado
- [ ] Eventos configurados (VC, ATC, IC, Purchase/Lead)
- [ ] CAPI ativo

### Step 4: Criar Campanha

Mostrar estrutura e orçamento à pessoa e, com a aprovação dela, criar com status PAUSED. Ativar só em `*publish-campaign`.

## Output

Retornar estrutura completa para @ad-midas validar antes de lançar.

---

_Task: Create Campaign | @ad-midas_
