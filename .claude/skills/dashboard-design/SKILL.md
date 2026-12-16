---
name: dashboard-design
description: "Projeto de dashboards com 26 agentes e 6 etapas de construção: especificação, protótipo, componentes, dados, montagem e polimento, com critérios de passagem."
version: "1.0.0"
owner_squad: dashboard-design
megabrain_tier: Tier1
context: conversation
agent: general-purpose
user-invocable: true
argument-hint: "[repositório ou dados] [público do dashboard]"
---

# /dashboard-design — Projeto de Dashboards

> **Auto-Trigger:** pedido para projetar ou melhorar um dashboard de produto, do indicador à tela
> **Keywords:** "projetar um dashboard", "projetar o dashboard", "dashboard comercial", "desenhar o dashboard", "indicadores do dashboard", "dashboard vendável", "dashboard vendavel"
> **Prioridade:** MÉDIA
> **Tools:** Read, Write, Edit, Glob, Grep, Bash, Agent

## Propósito

Parte do que o usuário precisa decidir, define os indicadores e só então desenha e monta a tela. A tela mostra significado, não dado cru.

## Quando ativar

- Transformar um repositório ou base de dados em dashboard.
- Refazer um dashboard que ninguém entende.
- Definir indicadores e hierarquia antes de programar.

## Entradas

| Entrada | Obrigatória | Observação |
|---|---|---|
| Fonte de dados ou repositório | sim | O que existe hoje |
| Quem usa e para decidir o quê | sim | Uma a três decisões |
| Pilha de front-end | não | Padrão do seu projeto |

## Procedimento

1. Ler `squads/dashboard-design/agents/dashboard-chief.md` e assumir o papel na sessão principal: é ela que conversa com a pessoa e para nas aprovações.
2. Especificar com `squads/dashboard-design/tasks/spec-dashboard.md`.
3. Desenhar com `squads/dashboard-design/tasks/prototype-layout.md` e `squads/dashboard-design/tasks/component-architecture.md`.
4. Definir a camada de dados com `squads/dashboard-design/tasks/data-layer.md`.
5. Montar com `squads/dashboard-design/tasks/assemble-dashboard.md` e finalizar com `squads/dashboard-design/tasks/polish-dashboard.md`.
6. Passar pelas verificações de `squads/dashboard-design/workflows/wf-dashboard-pipeline.yaml`.
7. Para usar outro papel do squad, ler o arquivo correspondente em `squads/dashboard-design/agents/`.
8. Se um arquivo citado pelo squad não existir, dizer qual é e seguir com o que há. As faltas conhecidas estão em `docs/catalogo/pendencias.md`.

## Saída

- Especificação, mapa de indicadores e código no seu projeto, com as verificações de cada fase.

## Exemplo

Pedido (exemplo ilustrativo): "Quero um painel para o gerente saber se a operação está bem."

Resultado: três perguntas do gerente, cinco indicadores com fórmula, protótipo da tela e o que falta nos dados.

## Anti-padrões

- Mostrar indicador sem fonte.
- Encher a tela antes de definir a decisão.
- Usar só cor para indicar estado.

## Quando NÃO Ativar

- O pedido é um gráfico isolado: faça direto, sem o squad.
- O pedido é diagrama de processo: use `/visual-architect`.
