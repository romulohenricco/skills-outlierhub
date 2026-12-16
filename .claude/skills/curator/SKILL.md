---
name: curator
description: "Transforma transcrições longas em roteiros de corte: acha os melhores momentos com marcação de tempo, monta a narrativa e entrega o guia do editor."
version: "1.0.0"
owner_squad: curator
megabrain_tier: Tier1
context: conversation
agent: general-purpose
user-invocable: true
argument-hint: "[transcrição ou arquivo] [shorts|longform]"
---

# /curator — Curadoria e Roteiro de Corte

> **Auto-Trigger:** pedido para achar cortes, shorts ou melhores momentos em aula, live, podcast ou entrevista
> **Keywords:** "roteiro de corte", "cortes para shorts", "minerar transcrição", "minerar transcricao", "melhores momentos da live", "melhores momentos do podcast", "guia do editor", "cortes da entrevista"
> **Prioridade:** MÉDIA
> **Tools:** Read, Write, Edit, Glob, Grep, Bash, Agent

## Propósito

Monta vídeos a partir do que já foi dito: escolhe trechos, ordena, define ganchos e entrega o roteiro com os tempos exatos. Não inventa falas.

## Quando ativar

- Há uma gravação longa e a meta é publicar cortes.
- O editor precisa de tempos, ordem e intenção de cada trecho.
- É preciso adaptar o mesmo material a vários formatos.

## Entradas

| Entrada | Obrigatória | Observação |
|---|---|---|
| Transcrição com marcação de tempo | sim | SRT, VTT ou texto com tempos |
| Formato | sim | Shorts, vídeo longo ou os dois |
| Arquivo de vídeo | não | Necessário só para cortar com ffmpeg |

## Procedimento

1. Ler `squads/curator/agents/curator-chief.md` e assumir o papel na sessão principal: é ela que conversa com a pessoa e para nas aprovações.
2. Minerar os momentos com `squads/curator/tasks/mine-transcript.md` e indexar com `squads/curator/tasks/catalog-transcript.md`.
3. Mostrar os momentos com nota e deixar a pessoa escolher.
4. Montar a narrativa com `squads/curator/tasks/build-narrative.md` e formatar com `squads/curator/tasks/format-cut.md`.
5. Seguir o fluxo do formato: `squads/curator/workflows/wf-shorts-pipeline.yaml`, `squads/curator/workflows/wf-longform-pipeline.yaml` ou `squads/curator/workflows/wf-multi-format.yaml`.
6. Validar com `squads/curator/tasks/validate-curation.md` e gerar o guia com `squads/curator/tasks/generate-editor-guide.md`.
7. Se houver vídeo e ffmpeg, cortar com `squads/curator/tasks/execute-cut.md`.
8. Para usar outro papel do squad, ler o arquivo correspondente em `squads/curator/agents/`.
9. Se um arquivo citado pelo squad não existir, dizer qual é e seguir com o que há. As faltas conhecidas estão em `docs/catalogo/pendencias.md`.

## Saída

- `output/curated/{source-slug}/` com momentos, roteiro de corte em YAML e guia do editor.

## Exemplo

Pedido (exemplo ilustrativo): "Tire cinco shorts desta live de duas horas."

Resultado: lista de momentos com nota e tempos, cinco escolhidos, roteiro de cada corte e guia para o editor.

## Anti-padrões

- Trocar ou completar a fala de alguém.
- Cortar de modo que mude o sentido.
- Entregar corte sem tempo de início e fim.

## Quando NÃO Ativar

- É preciso escrever roteiro novo: use `/copy-script-writer`.
- Falta a transcrição: rode `/transcribe` antes.
