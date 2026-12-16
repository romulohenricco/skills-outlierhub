---
name: spy
description: "Análise de concorrentes e de conteúdo que funciona: canais, perfis, padrões de título e gancho, tendências e comparativos entre produtos, empresas e tecnologias."
version: "1.0.0"
owner_squad: spy
megabrain_tier: Tier1
context: conversation
agent: general-purpose
user-invocable: true
argument-hint: "[youtube|instagram|compare|bench] [alvo]"
---

# /spy — Inteligência de Concorrentes e Conteúdo

> **Auto-Trigger:** pedido para analisar canal, perfil ou concorrente, achar padrões de conteúdo ou comparar duas opções
> **Keywords:** "analisar o canal do youtube", "analisar canal do youtube", "analisar concorrente", "análise de concorrente", "analise de concorrente", "conteúdo que está viralizando", "benchmark entre", "comparar concorrentes"
> **Prioridade:** MÉDIA
> **Tools:** Read, Write, Edit, Glob, Grep, Bash, WebSearch, WebFetch, Agent

## Propósito

Levanta o que concorrentes publicam, o que funciona e por quê, e devolve padrões que você pode adaptar. Também compara produtos, empresas, modelos e bases de código.

## Quando ativar

- Entender por que um canal ou perfil cresce.
- Achar lacunas de conteúdo no nicho.
- Comparar duas ferramentas, empresas ou modelos com critérios.

## Entradas

| Entrada | Obrigatória | Observação |
|---|---|---|
| Alvo | sim | Canal, perfil, produto ou empresa |
| Pergunta | não | O que você quer decidir com a análise |
| Profundidade | não | Rápida (padrão) ou completa |

## Requisitos

- `YOUTUBE_API_KEY` para dados do YouTube e `META_ACCESS_TOKEN` para o Instagram; sem elas, a análise usa páginas públicas.

## Procedimento

1. Ler `squads/spy/agents/spy.md` e assumir o papel na sessão principal: é ela que conversa com a pessoa e para nas aprovações.
2. Análise rápida: `squads/spy/tasks/quick-analysis.md`.
3. Pesquisa completa: `squads/spy/tasks/deep-research.md`, com seleção, coleta, transcrição, padrões e síntese nas tarefas `deep-research-*`.
4. Comparativo: `squads/spy/workflows/bench-comparison-pipeline.yaml`, ou `squads/spy/tasks/bench-quick-compare.md` para uma versão curta.
5. Usar os modelos de título, gancho e formato de `squads/spy/data/viral-content-framework.md`.
6. Separar o que foi observado do que é interpretação.
7. Quando a etapa for de um especialista, delegar ao subagente `spy--{agente}` de `.claude/agents/`.
8. Se um arquivo citado pelo squad não existir, dizer qual é e seguir com o que há. As faltas conhecidas estão em `docs/catalogo/pendencias.md`.

## Saída

- Relatórios em `outputs/spy/`, com links e data de coleta.

## Exemplo

Pedido (exemplo ilustrativo): "Analise os últimos vídeos deste canal de finanças."

Resultado: padrões de título e gancho com exemplos e números coletados, lacunas e cinco ideias adaptadas ao seu público.

## Anti-padrões

- Copiar texto, roteiro ou arte do concorrente.
- Coletar dado privado ou contornar bloqueio de site.
- Apresentar hipótese como fato.

## Quando NÃO Ativar

- A pergunta é de mercado com revisão de evidência: use `/deep-research`.
- O pedido é achar ângulos para uma copy: use `/copy-competitive-angle-finder`.
