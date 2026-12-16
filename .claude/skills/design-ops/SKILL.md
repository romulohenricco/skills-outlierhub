---
name: design-ops
description: "Design system de ponta a ponta: extrai o DESIGN.md de um site, gera e audita tokens, constrói componentes e confere acessibilidade e consistência."
version: "1.0.0"
owner_squad: design-ops
megabrain_tier: Tier1
context: conversation
agent: general-purpose
user-invocable: true
argument-hint: "[extract-design URL | audit | triage] [alvo]"
---

# /design-ops — Design System e Extração de DESIGN.md

> **Auto-Trigger:** pedido para extrair o visual de um site, criar tokens, auditar design system ou conferir acessibilidade
> **Keywords:** "extrair o design do site", "extrair design system", "extrair o design system", "auditoria de design system", "design tokens", "tokens de design", "migrar o design system", "auditoria de acessibilidade da interface"
> **Prioridade:** MÉDIA
> **Tools:** Read, Write, Edit, Glob, Grep, Bash, Agent

## Propósito

Ativa o `design-chief`, que tria o pedido e escolhe a tarefa certa entre extração, tokens, componentes, auditoria e governança.

## Quando ativar

- Documentar o sistema visual de um site em `DESIGN.md`.
- Criar ou ajustar tokens e componentes.
- Auditar consistência, dívida visual e acessibilidade.
- Migrar design system estático para Next.js, Tailwind e shadcn/ui.

## Entradas

| Entrada | Obrigatória | Observação |
|---|---|---|
| Alvo | sim | URL, pasta do projeto ou arquivo Figma seu |
| Objetivo | sim | Extrair, criar, auditar ou migrar |
| Restrições | não | Marca, framework e prazo |

## Requisitos

- Node 18 ou mais novo e as dependências do `package.json`.
- Para o extrator, um provedor de modelo (veja `squads/design-ops/README.md`) e internet: ele baixa o validador `@google/design.md` pelo `npx`.

## Procedimento

1. Ler `squads/design-ops/agents/design-chief.md` e assumir o papel na sessão principal: é ela que conversa com a pessoa e para nas aprovações.
2. Triar com `squads/design-ops/tasks/design-triage.md`.
3. Extrair de uma URL com `squads/design-ops/tasks/extract-design-md-from-url.md`; o programa fica em `squads/design-ops/scripts/extract-from-url/` e a skill `/design-md` é o atalho.
4. Tokens e componentes: `squads/design-ops/tasks/ds-extract-tokens.md` e `squads/design-ops/tasks/ds-build-component.md`.
5. Auditoria: `squads/design-ops/tasks/ds-ops-audit.md`, `squads/design-ops/workflows/audit-only.yaml` e `squads/design-ops/tasks/a11y-audit.md`.
6. Migração: `squads/design-ops/workflows/ds-static-to-dynamic-migration.yaml`.
7. O `design-chief` assume todas as etapas: este squad não tem especialistas para delegar.
8. Se um arquivo citado pelo squad não existir, dizer qual é e seguir com o que há. As faltas conhecidas estão em `docs/catalogo/pendencias.md`.

## Saída

- `outputs/design-ops/` para extrações e `outputs/design-system/{project}/` para as demais tarefas.

## Exemplo

Pedido (exemplo ilustrativo): "Extraia o design deste site para eu usar como referência."

Resultado: `DESIGN.md` com cores, tipografia, espaçamento e componentes, e a lista do que não foi possível confirmar.

## Anti-padrões

- Copiar logotipo, ilustração ou texto de outra marca.
- Chamar de pronto sem conferir contraste e foco.
- Criar token que ninguém usa.

## Quando NÃO Ativar

- O pedido é desenhar uma tela nova: use `/frontend-design` ou `/ui-ux-pro-max`.
- O pedido é copiar um layout em código: use `/print-to-code`.
