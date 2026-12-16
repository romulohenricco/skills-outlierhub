---
name: slides-creator
description: "Transforma briefing, material-fonte ou vídeo em apresentação: conteúdo com fonte, estrutura, slides em TSX e revisão visual."
version: "1.0.0"
owner_squad: slides-creator
megabrain_tier: Tier1
context: conversation
agent: general-purpose
user-invocable: true
argument-hint: "[briefing ou arquivo] [criar|revisar]"
---

# /slides-creator — Apresentações em Slides

> **Auto-Trigger:** pedido para criar ou revisar apresentação de slides a partir de briefing ou vídeo
> **Keywords:** "criar uma apresentação de slides", "criar apresentação de slides", "criar apresentacao de slides", "slides a partir do briefing", "apresentação a partir do vídeo", "apresentacao a partir do video", "revisar os slides"
> **Prioridade:** MÉDIA
> **Tools:** Read, Write, Edit, Glob, Grep, Bash, Agent

## Propósito

Trata a apresentação como sistema: briefing normalizado, roteiro único dos slides, visual e verificação antes de entregar.

## Quando ativar

- Criar aula, palestra ou relatório em slides.
- Aproveitar um vídeo como base de apresentação.
- Revisar uma apresentação pronta.

## Entradas

| Entrada | Obrigatória | Observação |
|---|---|---|
| Briefing ou material | sim | Tema, público, duração e fontes |
| Marca | não | Cores, tipografia e logotipo seus |
| Formato | não | 16:9 por padrão |

## Requisitos

- A renderização em TSX usa um aplicativo de apresentação (`apps/brand-site`) que **não acompanha este repositório**: indique o seu projeto ou peça só o roteiro dos slides.
- Recursos opcionais: `squads/slides-creator/requirements-v2.txt`.

## Procedimento

1. Ler `squads/slides-creator/agents/slide-chief.md` e assumir o papel na sessão principal: é ela que conversa com a pessoa e para nas aprovações.
2. Normalizar com `squads/slides-creator/tasks/normalize-briefing.md`.
3. Criar com `squads/slides-creator/tasks/create-presentation.md`, no fluxo `squads/slides-creator/workflows/generate-presentation.yaml`.
4. Partir de um vídeo: `squads/slides-creator/tasks/youtube-to-briefing.md`.
5. Revisar com `squads/slides-creator/tasks/review-presentation.md` e corrigir o que for bloqueante.
6. Quando a etapa for de um especialista, delegar ao subagente `slides-creator--{agente}` de `.claude/agents/`.
7. Se um arquivo citado pelo squad não existir, dizer qual é e seguir com o que há. As faltas conhecidas estão em `docs/catalogo/pendencias.md`.

## Saída

- Roteiro dos slides, arquivos da apresentação e relatório de revisão.

## Exemplo

Pedido (exemplo ilustrativo): "Monte uma aula de 40 minutos com este artigo."

Resultado: briefing confirmado, 22 slides com uma ideia cada, notas do apresentador e fonte de cada dado.

## Anti-padrões

- Encher slide de texto.
- Usar dado sem fonte.
- Dizer que está pronto sem abrir a apresentação.

## Quando NÃO Ativar

- O pedido é pitch para investidor: use `/pitch-deck`.
- O pedido é PDF: use `/pdf-design`.
