---
name: romantasia
description: "Apoio à escrita de livros de romance com fantasia: mundo, trama, arco romântico, prosa e consistência, em sessões curtas."
version: "1.0.0"
owner_squad: romantasia
megabrain_tier: Tier1
context: conversation
agent: general-purpose
user-invocable: true
argument-hint: "[start-book|next-session|book-status|review-outline]"
---

# /romantasia — Escrita de Romantasia

> **Auto-Trigger:** pedido para planejar, escrever ou revisar livro de romance com fantasia
> **Keywords:** "romantasia", "livro de fantasia romântica", "livro de fantasia romantica", "romance com fantasia", "arco romântico do livro"
> **Prioridade:** MÉDIA
> **Tools:** Read, Write, Edit, Glob, Grep, Agent

## Propósito

Acompanha o livro do planejamento à revisão, com uma tarefa por sessão e controle de consistência da série.

## Quando ativar

- Começar um livro ou uma série.
- Planejar a próxima sessão de escrita.
- Revisar ritmo, química do casal ou regras de magia.

## Entradas

| Entrada | Obrigatória | Observação |
|---|---|---|
| Ideia ou projeto em andamento | sim | Premissa, capítulos ou anotações |
| Objetivo da sessão | não | Se não vier, o chief propõe |
| Referências de tom | não | Só para orientar, sem copiar trechos |

## Procedimento

1. Ler `squads/romantasia/agents/romantasia-chief.md` e assumir o papel na sessão principal: é ela que conversa com a pessoa e para nas aprovações.
2. Começar com `squads/romantasia/tasks/start-book.md` ou retomar com `squads/romantasia/tasks/next-session.md`.
3. Construir mundo e trama: `squads/romantasia/tasks/build-magic-system.md`, `squads/romantasia/tasks/map-beats.md` e `squads/romantasia/tasks/design-romance-arc.md`.
4. Planejar cenas com `squads/romantasia/tasks/plan-scene-sequel.md`. Ver o andamento com `squads/romantasia/tasks/book-status.md`.
5. Revisar com `squads/romantasia/tasks/review-outline.md`, `squads/romantasia/tasks/review-prose.md`, `squads/romantasia/tasks/chemistry-audit.md` e `squads/romantasia/tasks/consistency-check.md`.
6. Seguir o processo completo em `squads/romantasia/workflows/romantasia-book-pipeline.yaml`.
7. Para usar outro papel do squad, ler o arquivo correspondente em `squads/romantasia/agents/`.
8. Se um arquivo citado pelo squad não existir, dizer qual é e seguir com o que há. As faltas conhecidas estão em `docs/catalogo/pendencias.md`.

## Saída

- Arquivos do seu projeto de livro: guia do mundo, fichas, estrutura, cenas e notas da próxima sessão.

## Exemplo

Pedido (exemplo ilustrativo): "Tenho 30 minutos hoje e parei no capítulo 7."

Resultado: uma tarefa definida para a sessão, o contexto necessário e a nota de onde continuar depois.

## Anti-padrões

- Cena romântica ou sexual com personagem que não seja adulto em idade, aparência e maturidade.
- Imitar o texto de um livro publicado.
- Mudar regra do mundo sem registrar.
- Revisar e escrever na mesma sessão.

## Quando NÃO Ativar

- O pedido é história de marca ou palestra: use `/storytelling`.
