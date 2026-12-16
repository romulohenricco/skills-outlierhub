---
name: ads-audit
description: "Auditoria de contas de anúncio (Google, Meta, YouTube, LinkedIn, TikTok, Microsoft e Apple) com mais de 225 verificações, nota de 0 a 100 e plano de ação."
version: "1.0.0"
owner_squad: ads-audit
megabrain_tier: Tier1
context: conversation
agent: general-purpose
user-invocable: true
argument-hint: "[plataforma ou full-audit] [arquivo exportado]"
---

# /ads-audit — Auditoria de Anúncios

> **Auto-Trigger:** pedido para auditar conta, campanha, criativo, rastreamento ou verba de anúncios
> **Keywords:** "auditoria de anúncios", "auditoria de anuncios", "auditar a conta de anúncios", "auditar conta de anuncios", "auditoria de google ads", "auditoria de meta ads", "auditoria de tráfego pago", "auditoria de trafego pago", "ads audit"
> **Prioridade:** MÉDIA
> **Tools:** Read, Write, Edit, Glob, Grep, Bash, Agent

## Propósito

Lê exportações, capturas de tela ou métricas informadas e devolve nota, problemas por gravidade e plano de ação. Não acessa as plataformas sozinho.

## Quando ativar

- O custo por resultado subiu e ninguém sabe o motivo.
- A conta vai mudar de responsável.
- É preciso revisar verba, criativos, rastreamento ou página de destino.

## Entradas

| Entrada | Obrigatória | Observação |
|---|---|---|
| Dados da conta | sim | CSV ou XLSX exportado, captura de tela ou métricas |
| Segmento, verba mensal e objetivo | sim | Definem o modelo de referência |
| Período | não | Padrão: últimos 30 dias |

## Requisitos

- Scripts opcionais de página de destino: `pip install playwright requests && playwright install chromium`.

## Procedimento

1. Ler `squads/ads-audit/agents/ads-chief.md` e assumir o papel na sessão principal: é ela que conversa com a pessoa e para nas aprovações.
2. Levantar o contexto (segmento, verba, objetivo e plataformas).
3. Auditoria completa: `squads/ads-audit/tasks/full-audit.md`, com o fluxo `squads/ads-audit/workflows/full-audit.yaml`.
4. Uma plataforma: `squads/ads-audit/tasks/google-audit.md`, `squads/ads-audit/tasks/meta-audit.md`, `squads/ads-audit/tasks/youtube-audit.md`, `squads/ads-audit/tasks/linkedin-audit.md`, `squads/ads-audit/tasks/tiktok-audit.md`, `squads/ads-audit/tasks/microsoft-audit.md` ou `squads/ads-audit/tasks/apple-audit.md`.
5. Um recorte: `squads/ads-audit/tasks/creative-audit.md`, `squads/ads-audit/tasks/landing-audit.md`, `squads/ads-audit/tasks/budget-review.md` ou `squads/ads-audit/tasks/competitor-intel.md`.
6. Calcular a nota, ordenar por gravidade e montar o plano de ação.
7. Quando a etapa for de um especialista, delegar ao subagente `ads-audit--{agente}` de `.claude/agents/`.
8. Se um arquivo citado pelo squad não existir, dizer qual é e seguir com o que há. As faltas conhecidas estão em `docs/catalogo/pendencias.md`.

## Saída

- Relatório em Markdown com nota, conceito de A a F, problemas por gravidade e plano de ação.

## Exemplo

Pedido (exemplo ilustrativo): "Audite esta exportação do Google Ads de novembro."

Resultado: nota, verificações que falharam por gravidade, desperdício estimado a partir dos dados enviados e as três primeiras ações.

## Anti-padrões

- Dar nota a item sem dado; marque como não avaliado.
- Estimar resultado sem mostrar a conta.
- Mexer em campanha ativa.

## Quando NÃO Ativar

- O pedido é criar ou escalar campanha: use `/megabrain-ads`.
- O pedido é escrever o anúncio: use `/copy-ad-variation-generator`.
