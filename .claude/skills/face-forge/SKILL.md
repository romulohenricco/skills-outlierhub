---
name: face-forge
description: "Retratos profissionais, capas e thumbnails a partir de uma foto autorizada, com serviços de nuvem e verificação de fidelidade."
version: "1.0.0"
owner_squad: face-forge
megabrain_tier: Tier1
context: conversation
agent: general-purpose
user-invocable: true
argument-hint: "[retrato|capa|thumbnail|vídeo] [foto autorizada]"
---

# /face-forge — Retratos, Capas e Thumbnails

> **Auto-Trigger:** pedido para gerar retrato, capa ou thumbnail com o rosto de quem pede ou autorizou
> **Keywords:** "thumbnail com meu rosto", "capa com meu rosto", "retrato profissional com ia", "capa de curso com a minha foto", "face forge"
> **Prioridade:** MÉDIA
> **Tools:** Read, Write, Edit, Glob, Grep, Bash, Agent

## Propósito

Conduz um questionário, monta o prompt, gera a imagem e confere a semelhança e os defeitos. Só trabalha com o rosto da própria pessoa ou de quem autorizou.

## Quando ativar

- Criar retrato, capa de curso ou thumbnail com a sua foto.
- Extrair o estilo de uma referência e aplicar na sua imagem.
- Gerar variações para escolher.

## Entradas

| Entrada | Obrigatória | Observação |
|---|---|---|
| Foto autorizada | sim | Sua ou de quem autorizou por escrito; sem isso, a cena sai sem rosto identificável |
| Formato e estilo | sim | Retrato, capa, thumbnail ou vídeo curto |
| Referência visual | não | Orienta o estilo, sem copiar a arte |

## Requisitos

- `GEMINI_API_KEY`. Opcionais: `XAI_API_KEY`, `PIAPI_API_KEY`, `FAL_KEY` e `OPENROUTER_API_KEY`. Os serviços geram cobrança na sua conta e recebem a foto enviada.

## Procedimento

1. Ler `squads/face-forge/agents/forge-lead.md` e assumir o papel na sessão principal: é ela que conversa com a pessoa e para nas aprovações.
2. Aplicar o questionário de `squads/face-forge/tasks/intake-questionnaire-v3.md` e confirmar a autorização de uso da imagem.
3. Se houver referência, extrair o estilo com `squads/face-forge/tasks/extract-style-dna.md`.
4. Gerar com `squads/face-forge/tasks/generate-portrait.md`, `squads/face-forge/tasks/generate-cover.md` ou `squads/face-forge/tasks/generate-thumbnail.md`, depois de mostrar o custo. Vídeo curto: `squads/face-forge/tasks/generate-video.md` ou `squads/face-forge/tasks/animate-image.md`.
5. Conferir com `squads/face-forge/tasks/quality-check.md`.
6. Configurar as chaves na primeira vez com `squads/face-forge/workflows/api-setup.yaml`.
7. Quando a etapa for de um especialista, delegar ao subagente `face-forge--{agente}` de `.claude/agents/`.
8. Se um arquivo citado pelo squad não existir, dizer qual é e seguir com o que há. As faltas conhecidas estão em `docs/catalogo/pendencias.md`.

## Saída

- Imagens em `outputs/face-forge/`, com o prompt usado e o resultado da verificação.

## Exemplo

Pedido (exemplo ilustrativo): "Faça três opções de thumbnail com esta foto minha."

Resultado: questionário curto, custo estimado, três versões e a recomendada, com o motivo.

## Anti-padrões

- Usar rosto de pessoa pública, de terceiro sem autorização ou de criança.
- Simular fala, ato, endosso ou nudez de alguém.
- Apresentar a imagem gerada como fotografia real.

## Quando NÃO Ativar

- A cena não tem rosto identificável: use `/img-realism` ou `/img-poster`.
- A pessoa retratada não autorizou: não faça.
