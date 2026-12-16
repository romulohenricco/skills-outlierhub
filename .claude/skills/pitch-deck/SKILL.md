---
name: pitch-deck
description: "Cria, diagnostica e pontua pitch decks para investidor, venda B2B, demo day e conselho, com 8 agentes e ensaio da apresentação."
version: "1.0.0"
owner_squad: pitch-deck
megabrain_tier: Tier1
context: conversation
agent: general-purpose
user-invocable: true
argument-hint: "[tipo de pitch] [criar|diagnosticar|pontuar|ensaiar]"
---

# /pitch-deck — Pitch Deck

> **Auto-Trigger:** pedido para criar, revisar, pontuar ou ensaiar um pitch deck
> **Keywords:** "pitch deck", "deck para investidor", "apresentação para investidor", "apresentacao para investidor", "demo day", "one-pager do negócio", "one-pager do negocio"
> **Prioridade:** MÉDIA
> **Tools:** Read, Write, Edit, Glob, Grep, Agent

## Propósito

Escolhe a estrutura pelo tipo de pitch, monta a narrativa slide a slide e aponta o que um investidor vai questionar.

## Quando ativar

- Criar o deck do zero.
- Revisar ou pontuar um deck pronto.
- Preparar resumo de uma página.
- Ensaiar a fala e as perguntas difíceis.

## Entradas

| Entrada | Obrigatória | Observação |
|---|---|---|
| Negócio | sim | Problema, solução, cliente e modelo de receita |
| Tipo e público do pitch | sim | Investidor, venda, demo day ou conselho |
| Números reais | não | Receita, crescimento e rodada; o que faltar fica marcado |

## Procedimento

1. Ler `squads/pitch-deck/agents/pitch-chief.md` e assumir o papel na sessão principal: é ela que conversa com a pessoa e para nas aprovações.
2. Diagnosticar o negócio com `squads/pitch-deck/tasks/diagnose.md`.
3. Criar com `squads/pitch-deck/tasks/create-deck.md`; estrutura em `squads/pitch-deck/tasks/structure.md` e narrativa em `squads/pitch-deck/tasks/narrative.md`.
4. Tamanho de mercado e tração: `squads/pitch-deck/tasks/market-sizing.md` e `squads/pitch-deck/tasks/traction-metrics.md`.
5. Pontuar com `squads/pitch-deck/tasks/score-deck.md` e corrigir o que ficou abaixo do mínimo.
6. Ensaiar com `squads/pitch-deck/tasks/coaching.md`. Resumo de uma página: `squads/pitch-deck/tasks/one-pager.md`.
7. Para usar outro papel do squad, ler o arquivo correspondente em `squads/pitch-deck/agents/`.
8. Se um arquivo citado pelo squad não existir, dizer qual é e seguir com o que há. As faltas conhecidas estão em `docs/catalogo/pendencias.md`.

## Saída

- `outputs/pitch-deck/{business}/` com o conteúdo slide a slide, notas do apresentador e pendências.

## Exemplo

Pedido (exemplo ilustrativo): "Tenho reunião com um fundo na sexta e só um rascunho de 20 slides."

Resultado: nota do rascunho, versão de 10 slides, números que faltam e as dez perguntas prováveis com resposta sugerida.

## Anti-padrões

- Inventar tração, mercado ou cliente.
- Fazer projeção sem premissa escrita.

## Quando NÃO Ativar

- O pedido é apresentação comum: use `/slides-creator`.
- O pedido é só a história de abertura: use `/storytelling`.
