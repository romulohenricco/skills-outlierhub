---
name: visual-architect
description: "Diagramas de funil, jornada do cliente e arquitetura em Excalidraw, Mermaid, SVG ou texto, com métrica e responsável em cada etapa."
version: "1.0.0"
owner_squad: visual-architect
megabrain_tier: Tier1
context: conversation
agent: general-purpose
user-invocable: true
argument-hint: "[funil|jornada|sistema] [formato]"
---

# /visual-architect — Diagramas de Funil, Jornada e Sistema

> **Auto-Trigger:** pedido para desenhar funil, jornada do cliente, processo ou arquitetura
> **Keywords:** "desenhar o funil", "desenhar um funil", "mapa da jornada do cliente", "jornada do cliente em diagrama", "diagrama em excalidraw", "diagrama em mermaid", "desenhar a arquitetura do sistema"
> **Prioridade:** MÉDIA
> **Tools:** Read, Write, Edit, Glob, Grep, Agent

## Propósito

Desenha processos de negócio e sistemas em formato editável, com as informações que faltam nos diagramas comuns: métrica, texto e responsável por etapa.

## Quando ativar

- Explicar um funil ou uma jornada ao time.
- Documentar arquitetura e fluxo de dados.
- Converter um diagrama de um formato para outro.

## Entradas

| Entrada | Obrigatória | Observação |
|---|---|---|
| O que desenhar | sim | Etapas, pessoas, sistemas e ligações |
| Formato | não | Excalidraw, Mermaid, SVG ou texto |
| Métricas reais | não | Sem elas, as caixas ficam com o campo vazio |

## Procedimento

1. Ler `squads/visual-architect/agents/visual-chief.md` e assumir o papel na sessão principal: é ela que conversa com a pessoa e para nas aprovações.
2. Funil: `squads/visual-architect/tasks/draw-funnel.md`. Jornada: `squads/visual-architect/tasks/draw-journey.md`. Sistema: `squads/visual-architect/tasks/draw-system.md`.
3. Formato: `squads/visual-architect/tasks/draw-excalidraw.md` ou `squads/visual-architect/tasks/draw-mermaid.md`.
4. Converter com `squads/visual-architect/tasks/convert-format.md`.
5. Conferir com as listas de `squads/visual-architect/checklists/`.
6. Para usar outro papel do squad, ler o arquivo correspondente em `squads/visual-architect/agents/`.
7. Se um arquivo citado pelo squad não existir, dizer qual é e seguir com o que há. As faltas conhecidas estão em `docs/catalogo/pendencias.md`.

## Saída

- Arquivo `.excalidraw`, bloco Mermaid, SVG ou texto, no local que você indicar.

## Exemplo

Pedido (exemplo ilustrativo): "Desenhe nosso funil de webinar."

Resultado: diagrama com etapas, taxa entre elas (as que você informou), texto de cada etapa e responsável.

## Anti-padrões

- Inventar taxa de conversão.
- Entregar diagrama sem legenda.

## Quando NÃO Ativar

- O pedido é arte ou imagem: use `/comfy-gen` ou `/img-poster`.
- O pedido é dashboard: use `/dashboard-design`.
