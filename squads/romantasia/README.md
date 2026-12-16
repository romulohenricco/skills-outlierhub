# Romantasia Writing Squad

## Overview

`romantasia` e um squad de escrita criativa para romance + fantasia. Ele orquestra
7 agentes focados em worldbuilding, estrutura, arco romantico, revisao de prosa
e consistencia narrativa.

O brownfield upgrade de 2026-03-18 tirou o squad do estado "agents + docs"
e materializou a superficie operacional minima: tasks, templates, checklists,
data files, workflow chief-first e integracao de chief para Claude/Codex.

## Purpose

Use `romantasia` para:

- planejar um livro de romantasia do zero
- transformar ideia bruta em outline unificado
- executar micro-sessoes de 30 minutos com zero decision fatigue
- revisar prosa, arco romantico e consistencia do manuscrito
- sustentar um pipeline anti-perfeccionismo: planejar -> draftar -> revisar

## Squad Structure

```text
squads/romantasia/
├── agents/
├── tasks/
├── templates/
├── checklists/
├── data/
├── workflows/
├── config.yaml
├── README.md
└── CHANGELOG.md
```

## Agents

| Agent | Tier | Focus |
|-------|------|-------|
| `romantasia-chief` | 0 | Orquestracao, micro-sessoes, convergencia |
| `world-builder` | 1 | Mundo, magia, geografia, culturas |
| `romance-architect` | 1 | Arco romantico, beats, tensao |
| `plot-weaver` | 1 | Outline unificado, estrutura e pacing |
| `character-sculptor` | 1 | Protagonistas, antagonista, Lie -> Truth |
| `prose-alchemist` | 2 | Voz, ritmo, dialogo, revisao de prosa |
| `continuity-guardian` | 2 | Timeline, consistencia, magic rules, series bible |

## Operational Surface

- `tasks/`: 40 tasks alinhadas aos comandos anunciados pelos agentes
- `templates/`: templates minimos para bible, cards, beat sheet e outline
- `checklists/`: gates para setup, convergencia, elenco, prosa, timeline e revisao
- `data/`: referencias operacionais de beats, worldbuilding, coaching e scene design
- `workflows/romantasia-book-pipeline.yaml`: fluxo chief-first para arquitetura -> draft -> revisao

## Getting Started

1. Ative o chief: `@romantasia-chief`
2. Comece com `*start-book`
3. Gere a primeira sessao com `*plan-session`
4. Retome o fluxo diario com `*next-session`
5. Use o workflow `romantasia-book-pipeline` quando quiser enxergar o caminho end-to-end

## Example Path

```text
*start-book
  -> gera brief inicial + book bible base
*review-outline
  -> consolida worldbuilding + romance beats + outline
*plan-session
  -> define a proxima sessao atomica de 30min
*next-session
  -> retoma do ultimo checkpoint sem decidir do zero
```

## Workspace Integration Governance

- `workspace_integration.level`: `none`
- rationale: squad auto-contido, sem outputs canonicos em `workspace/businesses/`
- execution mode: standalone
- `distribution_contract.default_runtime_mode`: `portable_docs_mode`

## Key Principles

1. Dual-Arc Convergence: fantasia e romance convergem nos eventos criticos.
2. Micro-Session First: cada sessao tem 1 tarefa clara, 1 output claro.
3. Anti-Perfeccionismo: draft nao e revisao.
4. Chief-First Routing: a escritora nao precisa decidir o proximo passo sozinha.
5. Consistencia como apoio: o squad absorve a carga estrutural para liberar a escrita.

## Version History

- `1.1.0` - Brownfield upgrade: config canonico, superficie operacional minima, workflow e chief integrations
- `1.0.0` - Criacao inicial do squad com 8 agentes e docs-base
