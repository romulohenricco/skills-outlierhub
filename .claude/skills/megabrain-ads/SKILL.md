---
name: megabrain-ads
description: "Planejamento e operação de tráfego pago em várias plataformas com 7 agentes: estrutura de campanha, criativos, rastreamento, otimização e escala, incluindo operação no Brasil."
version: "1.0.0"
owner_squad: megabrain-ads
megabrain_tier: Tier1
context: conversation
agent: general-purpose
user-invocable: true
argument-hint: "[objetivo e verba | comando do ad-midas]"
---

# /megabrain-ads — Gestão de Tráfego Pago

> **Auto-Trigger:** pedido para planejar, otimizar ou escalar campanha paga, inclusive Click-to-WhatsApp e estrutura ABC
> **Keywords:** "estrutura abc de campanha", "campanha click-to-whatsapp", "escalar a campanha", "otimizar a campanha de tráfego", "otimizar a campanha de trafego", "gestão de tráfego pago", "gestao de trafego pago", "plano de mídia paga", "plano de midia paga"
> **Prioridade:** MÉDIA
> **Tools:** Read, Write, Edit, Glob, Grep, Bash, Agent

## Propósito

Ativa o `ad-midas`, que escolhe a estrutura, distribui o trabalho entre os especialistas e aplica regras de corte e de escala. Alterações em conta real só com aprovação da pessoa.

## Quando ativar

- Montar a estrutura de uma campanha nova.
- Decidir o que pausar, manter ou escalar.
- Conferir pixel, eventos e atribuição.
- Operar no Brasil com WhatsApp e estrutura ABC.

## Entradas

| Entrada | Obrigatória | Observação |
|---|---|---|
| Objetivo e oferta | sim | Venda, cadastro ou conversa no WhatsApp |
| Verba e prazo | sim | Diária ou total |
| Dados da conta | não | Exportação ou leitura por MCP conectado por você |

## Requisitos

- Opcional: MCP de anúncios da Pipeboard, da Adspirer ou da própria Meta, com login no navegador (`squads/megabrain-ads/mcp/setup-guide.md`). Nenhum token passa pelo chat nem pelo repositório.

## Procedimento

1. Ler `squads/megabrain-ads/agents/ad-midas.md` e assumir o papel na sessão principal: é ela que conversa com a pessoa e para nas aprovações.
2. Preparar o perfil do negócio com `squads/megabrain-ads/tasks/setup-business-profile.md`.
3. Planejar com `squads/megabrain-ads/tasks/create-campaign.md` ou seguir `squads/megabrain-ads/workflows/wf-meta-launch.yaml`.
4. Rotina diária: `squads/megabrain-ads/workflows/wf-meta-daily-optimization.yaml` e `squads/megabrain-ads/tasks/optimize-campaign.md`.
5. Criativos e testes: `squads/megabrain-ads/tasks/analyze-creatives.md` e `squads/megabrain-ads/workflows/wf-meta-ab-test.yaml`.
6. Rastreamento: `squads/megabrain-ads/tasks/audit-tracking.md`. Escala: `squads/megabrain-ads/tasks/scale-campaign.md`.
7. Para ler dados direto da conta, conectar o MCP pelo roteiro de `squads/megabrain-ads/tasks/configure-mcp.md`, com login no navegador.
8. Quando a etapa for de um especialista, delegar ao subagente `megabrain-ads--{agente}` de `.claude/agents/`.
9. Se um arquivo citado pelo squad não existir, dizer qual é e seguir com o que há. As faltas conhecidas estão em `docs/catalogo/pendencias.md`.

## Saída

- Plano de campanha, relatório de desempenho ou lista de ações, nos modelos de `squads/megabrain-ads/templates/`.

## Exemplo

Pedido (exemplo ilustrativo): "Tenho R$ 100 por dia para vender uma mentoria pelo WhatsApp."

Resultado: estrutura da campanha, públicos, quantidade de criativos, eventos a medir e regra de corte, para aprovação antes de publicar.

## Anti-padrões

- Publicar, pausar ou mudar verba sem aprovação registrada.
- Escalar sem dado de conversão confiável.
- Copiar regra de corte sem ajustar ao custo do produto.

## Quando NÃO Ativar

- O pedido é só diagnosticar a conta: use `/ads-audit`.
- O pedido é executar pela API da Meta com scripts: use `/media-buyer-squad`.
