---
name: storytelling
description: "Narrativas com 13 agentes e métodos como Jornada do Herói, Story Circle, StoryBrand, Save the Cat, Sparkline e ABT, para marca, palestra, pitch e história pessoal."
version: "1.0.0"
owner_squad: storytelling
megabrain_tier: Tier1
context: conversation
agent: general-purpose
user-invocable: true
argument-hint: "[história ou objetivo] [método]"
---

# /storytelling — Narrativas por Método

> **Auto-Trigger:** pedido para estruturar uma história, palestra, narrativa de marca ou história pessoal por um método conhecido
> **Keywords:** "jornada do herói", "jornada do heroi", "story circle", "brandscript", "save the cat", "storytelling para", "história pessoal para palestra", "narrativa de marca"
> **Prioridade:** MÉDIA
> **Tools:** Read, Write, Edit, Glob, Grep, Agent

## Propósito

Escolhe o método que combina com o objetivo, estrutura a história e revisa o texto com os critérios do método.

## Quando ativar

- Transformar um fato em história.
- Estruturar palestra, vídeo longo ou apresentação.
- Definir a mensagem de uma marca.
- Diagnosticar por que uma história não funciona.

## Entradas

| Entrada | Obrigatória | Observação |
|---|---|---|
| Matéria-prima | sim | Fatos, anotações ou rascunho |
| Objetivo e público | sim | O que a pessoa deve sentir ou fazer |
| Método | não | Se não vier, o `story-chief` recomenda |

## Procedimento

1. Ler `squads/storytelling/agents/story-chief.md` e assumir o papel na sessão principal: é ela que conversa com a pessoa e para nas aprovações.
2. Entender objetivo e público e recomendar um método, com o motivo.
3. Aplicar: `squads/storytelling/tasks/apply-heros-journey.md`, `squads/storytelling/tasks/apply-story-circle.md`, `squads/storytelling/tasks/apply-save-the-cat.md`, `squads/storytelling/tasks/apply-abt.md` ou `squads/storytelling/tasks/create-brandscript.md`.
4. Palestra: `squads/storytelling/tasks/craft-ted-talk.md`. Liderança: `squads/storytelling/tasks/craft-public-narrative.md`. História pessoal: `squads/storytelling/tasks/craft-personal-story.md`.
5. Diagnosticar rascunho com `squads/storytelling/tasks/diagnose-story-grid.md`.
6. Para o processo inteiro, seguir `squads/storytelling/workflows/story-creation.yaml`.
7. Quando a etapa for de um especialista, delegar ao subagente `storytelling--{agente}` de `.claude/agents/`.
8. Se um arquivo citado pelo squad não existir, dizer qual é e seguir com o que há. As faltas conhecidas estão em `docs/catalogo/pendencias.md`.

## Saída

- Estrutura comentada e texto em Markdown, com os trechos que precisam de confirmação de fato.

## Exemplo

Pedido (exemplo ilustrativo): "Quero abrir minha palestra com a história de quando quase fechei a empresa."

Resultado: momento central definido, estrutura em cinco partes, texto de dois minutos e perguntas sobre fatos que faltam.

## Anti-padrões

- Inventar acontecimento em história apresentada como real.
- Forçar o método quando a história pede outra forma.

## Quando NÃO Ativar

- O pedido é deck para investidor: use `/pitch-deck`.
- O pedido é livro de romance com fantasia: use `/romantasia`.
