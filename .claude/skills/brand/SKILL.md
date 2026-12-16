---
name: brand
description: "Marca do zero à ativação: diagnóstico, posicionamento, nome com consulta de domínio, narrativa, arquétipo, identidade e auditoria."
version: "1.0.0"
owner_squad: brand
megabrain_tier: Tier1
context: conversation
agent: general-purpose
user-invocable: true
argument-hint: "[marca ou projeto] [naming|foundations|positioning|activation|full]"
---

# /brand — Estratégia de Marca e Naming

> **Auto-Trigger:** pedido para criar nome, posicionar, construir ou auditar marca
> **Keywords:** "estratégia de marca", "estrategia de marca", "criar nome de marca", "nome para a empresa", "nome para o produto", "posicionamento de marca", "arquétipo da marca", "arquetipo da marca", "brand book", "auditoria de marca"
> **Prioridade:** MÉDIA
> **Tools:** Read, Write, Edit, Glob, Grep, Bash, WebSearch, WebFetch, Agent

## Propósito

Ativa o `brand-chief`, que define a etapa em que a marca está e chama o método adequado, do nome à ativação.

## Quando ativar

- Criar nome de empresa ou produto e conferir o domínio.
- Definir posicionamento e diferença real.
- Montar o guia da marca ou o briefing de identidade.
- Auditar uma marca que perdeu consistência.

## Entradas

| Entrada | Obrigatória | Observação |
|---|---|---|
| Negócio e público | sim | O que vende, para quem e contra quem |
| Etapa | não | Nome, posicionamento, identidade ou auditoria |
| Material da marca | não | Guia atual, site, peças |

## Requisitos

- Consulta de domínio: `whois` instalado ou o MCP da Vercel; sem eles, a consulta é feita pelo RDAP, na web, e precisa ser confirmada no registrador.

## Procedimento

1. Ler `squads/brand/agents/brand-chief.md` e assumir o papel na sessão principal: é ela que conversa com a pessoa e para nas aprovações.
2. Diagnosticar com `squads/brand/tasks/brand-diagnosis.md`.
3. Nome e domínio: `squads/brand/workflows/wf-naming-to-domain.yaml`, com `squads/brand/tasks/naming-generation.md` e `squads/brand/tasks/domain-check.md`.
4. Posicionamento e narrativa: `squads/brand/workflows/wf-brand-foundations.yaml` e `squads/brand/tasks/positioning-narrative.md`.
5. Marca completa: `squads/brand/workflows/wf-brand-complete.yaml`, ou `squads/brand/workflows/wf-brand-from-zero.yaml` para começar do zero.
6. Logo: `squads/brand/workflows/wf-logo-brainstorm.yaml`. Auditoria: `squads/brand/workflows/wf-brand-audit.yaml`.
7. Fechar com `squads/brand/tasks/brand-quality-gate.md`.
8. Quando a etapa for de um especialista, delegar ao subagente `brand--{agente}` de `.claude/agents/`.
9. Se um arquivo citado pelo squad não existir, dizer qual é e seguir com o que há. As faltas conhecidas estão em `docs/catalogo/pendencias.md`.

## Saída

- Documentos da marca em `workspace/businesses/{brand_name}/` ou na pasta que você indicar.

## Exemplo

Pedido (exemplo ilustrativo): "Preciso do nome de uma consultoria de logística."

Resultado: critérios definidos, lista curta com justificativa, domínios consultados e aviso de que a busca de marca registrada fica com um profissional.

## Anti-padrões

- Dizer que um nome está livre sem consultar o INPI.
- Copiar identidade de concorrente.
- Pular o diagnóstico.

## Quando NÃO Ativar

- O pedido é só a história da marca: use `/storytelling`.
- O pedido é design system em código: use `/design-ops`.
