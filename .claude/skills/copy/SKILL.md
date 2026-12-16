---
name: copy
description: "Copy de resposta direta com 27 agentes: diagnóstico de consciência do público, oferta, carta de vendas, VSL, anúncios, e-mails e lançamento, com revisão no final."
version: "1.0.0"
owner_squad: copy
megabrain_tier: Tier1
context: conversation
agent: general-purpose
user-invocable: true
argument-hint: "[peça, oferta e público | comando do copy-chief]"
---

# /copy — Squad de Copywriters

> **Auto-Trigger:** pedido de copy por método ou autor clássico, diagnóstico de consciência do mercado, oferta, VSL ou lançamento completo
> **Keywords:** "nível de consciência do mercado", "nivel de consciencia do mercado", "sofisticação de mercado", "carta de vendas longa", "checklist de sugarman", "sequência soap opera", "fórmula de lançamento", "oferta no estilo hormozi", "copy no estilo do"
> **Prioridade:** MÉDIA
> **Tools:** Read, Write, Edit, Glob, Grep, Agent

## Propósito

Ativa o `copy-chief`, que diagnostica o público antes de escrever, escolhe o especialista pelo tipo de peça e fecha com revisão. É independente do `/copy-squad`: aqui a organização é por método e autor; lá é por função do time, com aprovações formais.

## Quando ativar

- Escrever carta de vendas, VSL, página, anúncio, e-mail, webinar ou sequência de lançamento.
- Diagnosticar o nível de consciência do público e a sofisticação do mercado.
- Montar ou avaliar uma oferta.
- Revisar uma peça pronta com os critérios de Hopkins e Sugarman.

## Entradas

| Entrada | Obrigatória | Observação |
|---|---|---|
| Produto, oferta e preço | sim | O que é vendido e por quanto |
| Público | sim | Quem compra e o que já sabe do produto |
| Peça desejada | sim | VSL, página, anúncio, e-mail, lançamento |
| Provas autorizadas | não | Depoimentos, números e fontes reais; sem elas a copy marca o que falta |

## Procedimento

1. Ler `squads/copy/agents/copy-chief.md` e assumir o papel na sessão principal: é ela que conversa com a pessoa e para nas aprovações.
2. Diagnosticar com `squads/copy/tasks/diagnose.md`, `squads/copy/tasks/diagnose-awareness-level.md` e `squads/copy/tasks/diagnose-market-sophistication.md`.
3. Fechar o briefing com `squads/copy/tasks/briefing.md` e confirmar com a pessoa.
4. Para uma peça só, usar a tarefa do formato: `squads/copy/tasks/create-sales-page.md`, `squads/copy/tasks/vsl-script.md`, `squads/copy/tasks/create-ad-copy.md`, `squads/copy/tasks/create-email-sequence.md` ou `squads/copy/tasks/create-offer.md`.
5. Para campanha completa, seguir o fluxo: `squads/copy/workflows/wf-1-full-launch.yaml`, `squads/copy/workflows/wf-2-paid-traffic.yaml`, `squads/copy/workflows/wf-3-high-ticket.yaml`, `squads/copy/workflows/wf-5-email-marketing.yaml` ou `squads/copy/workflows/wf-6-funnel-optimization.yaml`. A skill `/workflow-copy` conduz o lançamento com vários agentes.
6. Delegar a escrita ao subagente `copy--{agente}` indicado pelo `copy-chief`.
7. Revisar com `squads/copy/tasks/audit-copy-hopkins.md` e `squads/copy/tasks/apply-sugarman-triggers.md` antes de entregar.
8. Se um arquivo citado pelo squad não existir, dizer qual é e seguir com o que há. As faltas conhecidas estão em `docs/catalogo/pendencias.md`.

## Saída

- Peça em Markdown com a lista do que precisa de prova ou aprovação.
- Nos fluxos, artefatos em `outputs/copy/{business}/`.

## Exemplo

Pedido (exemplo ilustrativo): "Preciso de uma página de vendas para um curso de planilhas, público que já tentou aprender sozinho."

Resultado: diagnóstico (consciente da solução), briefing confirmado, rascunho pelo especialista escolhido e revisão com as duas listas; depoimentos ausentes ficam marcados como pendentes.

## Anti-padrões

- Escrever antes do diagnóstico.
- Inventar depoimento, estudo, número ou escassez.
- Apresentar o texto como se fosse da pessoa que inspirou o agente.

## Quando NÃO Ativar

- O pedido precisa de aprovação formal por risco, e-mail de marca ou microcopy de produto: use `/copy-squad`.
- A peça já existe e falta só encurtar ou checar fatos: use `/copy-concision-editor` ou `/copy-fact-checker`.
