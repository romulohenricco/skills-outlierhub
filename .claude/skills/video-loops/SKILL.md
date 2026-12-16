---
name: video-loops
description: "Cria vídeos de fundo em loop para sites: prompt, imagem-base, vídeo, emenda sem corte visível, compressão e verificação."
version: "1.0.0"
owner_squad: video-loops
megabrain_tier: Tier1
context: conversation
agent: general-purpose
user-invocable: true
argument-hint: "[estilo e uso] [premium|standard|budget]"
---

# /video-loops — Vídeos em Loop para Web

> **Auto-Trigger:** pedido para criar vídeo de fundo em loop para site ou landing page
> **Keywords:** "vídeo em loop", "video em loop", "loop de fundo", "vídeo de fundo para o site", "video de fundo para o site", "background em vídeo", "background em video"
> **Prioridade:** MÉDIA
> **Tools:** Read, Write, Edit, Glob, Grep, Bash, Agent

## Propósito

Leva do briefing ao arquivo leve, com começo e fim que se encaixam, e mostra o custo antes de chamar serviço pago.

## Quando ativar

- A seção principal do site precisa de movimento discreto.
- É preciso gerar vários fundos no mesmo estilo.
- Há um vídeo pronto para emendar e comprimir.

## Entradas

| Entrada | Obrigatória | Observação |
|---|---|---|
| Estilo, cores e uso | sim | Onde aparece e qual sensação deve passar |
| Nível de qualidade | não | Define o modelo e o custo |
| Vídeo pronto | não | Se houver, começa na etapa de emenda |

## Requisitos

- `GEMINI_API_KEY`, `FAL_KEY` (fal.ai) e `ffmpeg`. As duas chaves geram cobrança na sua conta.

## Procedimento

1. Ler `squads/video-loops/agents/loop-chief.md` e assumir o papel na sessão principal: é ela que conversa com a pessoa e para nas aprovações.
2. Levantar o briefing com `squads/video-loops/tasks/intake-brief.md` e informar o custo estimado.
3. Depois do aceite, escrever o prompt (`squads/video-loops/tasks/design-prompt.md`), gerar a imagem (`squads/video-loops/tasks/generate-image.md`) e o vídeo (`squads/video-loops/tasks/generate-video.md`).
4. Emendar com `squads/video-loops/tasks/process-loop.md` e comprimir com `squads/video-loops/tasks/optimize-web.md`.
5. Verificar com `squads/video-loops/tasks/qa-gate.md`. Vários de uma vez: `squads/video-loops/workflows/batch-loops.yaml`.
6. Para usar outro papel do squad, ler o arquivo correspondente em `squads/video-loops/agents/`.
7. Se um arquivo citado pelo squad não existir, dizer qual é e seguir com o que há. As faltas conhecidas estão em `docs/catalogo/pendencias.md`.

## Saída

- `outputs/video-loops/{business}/` com MP4, WebM e imagem de capa.

## Exemplo

Pedido (exemplo ilustrativo): "Quero um fundo escuro com partículas para a página inicial."

Resultado: custo estimado, aceite, loop de 5 segundos em dois formatos e capa.

## Anti-padrões

- Chamar serviço pago sem mostrar o custo.
- Entregar arquivo pesado para a web.
- Usar marca ou personagem de terceiros.

## Quando NÃO Ativar

- O pedido é vídeo curto para rede social: use `/vid-shortform`.
- O pedido é gerar vídeo na sua placa de vídeo: use `/wan-video` ou `/vid-text2video`.
