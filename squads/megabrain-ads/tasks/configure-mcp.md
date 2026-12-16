---
task_id: configure-mcp
version: 2.0
category: ads_setup
squad: megabrain-ads
agent: ad-midas
elicit: false
references:
  - mcp/setup-guide.md
  - mcp/mcp-config.json
  - config/safety-rules.yaml
  - scripts/bootstrap.sh
---

# Conferir a conexão dos MCPs

> **Tipo:** automática, só leitura
> **Agente:** @ad-midas
> **Saída:** `platform-status.yaml` em `workspace/businesses/{slug}/ads/`

Confere se os servidores de anúncio estão cadastrados e autenticados, se a conta da Meta está em ordem e se o pixel recebe eventos. Esta tarefa não altera nada na conta de anúncio e nunca pede token no chat.

**Antes:** seguir `squads/megabrain-ads/mcp/setup-guide.md`.

---

## Processo

### Passo 1: identificar as contas

Pedir ou ler do contexto do negócio os identificadores abaixo. São números de conta, não segredos.

| Dado | Se faltar | Para que serve |
|---|---|---|
| Conta de anúncio da Meta (`act_...`) | WARN | Escolher a conta certa quando o login enxerga várias |
| ID do pixel | WARN | Conferir o rastreamento |
| ID da página do Facebook | WARN | Veicular anúncios |
| Conta do Google Ads (`123-456-7890`) | INFO | Só para quem usa Google |

### Passo 2: testar os servidores

Para cada servidor de `mcp/mcp-config.json` que estiver cadastrado, fazer uma leitura leve.

**`meta-ads-mcp`:** chamar `mcp_meta_ads_get_ad_accounts`.

- Devolveu contas: OK, registrar a quantidade.
- Devolveu lista vazia: WARN, "login válido, mas sem conta de anúncio".
- Pediu autenticação: FAIL, "login vencido: rodar `/mcp` e entrar de novo".
- Limite de uso: FAIL, "esperar cinco minutos e repetir".
- Ferramenta ausente: FAIL, "servidor não cadastrado ou Claude Code não reiniciado".

**`ads-mcp`:** testar só se a pessoa usa Google, LinkedIn ou TikTok. Perguntar ao servidor quais plataformas estão conectadas e aplicar a mesma tabela de estados.

### Passo 3: validar a conta da Meta

Se o passo 2 passou, chamar `mcp_meta_ads_get_account_info` para a conta escolhida.

| Estado da conta | Resultado | Ação |
|---|---|---|
| 1 (ACTIVE) | OK | Seguir |
| 2 (DISABLED) | FAIL | Conta desativada: falar com o suporte da Meta |
| 3 (UNSETTLED) | WARN | Resolver o pagamento antes de lançar |
| 7 (PENDING_RISK_REVIEW) | WARN | Conta em análise: não lançar até liberar |
| 9 (IN_GRACE_PERIOD) | WARN | Atualizar a forma de pagamento |
| 101 (PENDING_CLOSURE) | FAIL | Conta em encerramento: falar com o suporte da Meta |

Conferir também se `currency`, `timezone_name` e `business` estão preenchidos.

### Passo 4: validar o pixel

| Situação | Resultado | Ação |
|---|---|---|
| Pixel encontrado, com eventos nas últimas 24 h | OK | Registrar a contagem |
| Pixel encontrado, sem eventos recentes | WARN | Conferir a instalação no site |
| Pixel não encontrado | FAIL | Conferir o ID informado |
| Nenhum pixel informado | SKIP | Configurar o rastreamento antes de lançar |

---

## Saída

```yaml
version: "2.0.0"
generated_at: "{data e hora ISO}"
business_slug: "{slug}"

overall_status: "OK"   # OK, WARN (não impede) ou FAIL (impede)

mcp_health:
  meta-ads-mcp:
    status: "OK"       # OK, FAIL, NOT_LOADED ou SKIP
    ad_accounts_found: 3
    error: null
  ads-mcp:
    status: "SKIP"
    platforms_tested: []
    error: null

meta_account:
  status: "OK"
  account_id: "{id}"
  account_status: "ACTIVE"
  currency: "BRL"
  timezone: "America/Sao_Paulo"
  business_manager: true
  warnings: []

pixel:
  status: "OK"
  pixel_id: "{id}"
  events_last_24h: 1547
  last_event_time: "{data e hora}"
  warnings: []

platforms:
  meta:     { status: "OK", mcp: "meta-ads-mcp" }
  google:   { status: "NOT_CONFIGURED", mcp: "ads-mcp" }
  linkedin: { status: "NOT_CONFIGURED", mcp: "ads-mcp" }
  tiktok:   { status: "NOT_CONFIGURED", mcp: "ads-mcp" }

blocking_issues: []
warnings: []
next_steps: []
```

**Gravar em:** `workspace/businesses/{slug}/ads/platform-status.yaml`. Rodar de novo substitui o arquivo.

---

## Erros

| Erro | Ação |
|---|---|
| Servidor não cadastrado | Parar e indicar o passo 2 do guia |
| Login vencido (401) | Registrar FAIL e indicar `/mcp` |
| Limite de uso (429) | Registrar FAIL e sugerir nova tentativa em cinco minutos |
| Tempo esgotado | Registrar FAIL e sugerir conferir a internet |
| Todos falharam | `overall_status: FAIL`, com `blocking_issues` e `next_steps` preenchidos |
