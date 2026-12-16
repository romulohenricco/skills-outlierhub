---
name: seo
description: "Audita e corrige SEO de um site com nota de 0 a 100: on-page, técnico, dados estruturados, conteúdo, desempenho, arquitetura e visibilidade em buscas com IA (GEO)."
version: "1.0.0"
owner_squad: seo
megabrain_tier: Tier1
context: conversation
agent: general-purpose
user-invocable: true
argument-hint: "[pasta do site ou URL] [evaluate|optimize|report]"
---

# /seo — Auditoria e Otimização de SEO e GEO

> **Auto-Trigger:** pedido para auditar, corrigir ou medir SEO de um site, ou para aparecer em respostas de IA
> **Keywords:** "auditoria de seo", "auditar o seo", "otimizar o seo", "relatório de seo", "relatorio de seo", "generative engine optimization", "llms.txt", "aparecer nas respostas de ia", "dados estruturados do site"
> **Prioridade:** MÉDIA
> **Tools:** Read, Write, Edit, Glob, Grep, Bash, Agent

## Propósito

Roda o ciclo avaliar, corrigir e comparar. A parte de GEO (visibilidade em buscadores com IA) fica com o `ai-visibility-optimizer`.

## Quando ativar

- O site ficou pronto e precisa de auditoria antes de publicar.
- A página caiu de posição ou não aparece em respostas de IA.
- É preciso comprovar a melhora com nota antes e depois.

## Entradas

| Entrada | Obrigatória | Observação |
|---|---|---|
| Código do site ou URL | sim | Com o código, o squad corrige; só com a URL, ele avalia |
| Páginas e palavras principais | não | Sem isso, o squad propõe a partir do conteúdo |
| Idioma e país | não | Padrão: português do Brasil |

## Procedimento

1. Ler `squads/seo/agents/seo-chief.md` e assumir o papel na sessão principal: é ela que conversa com a pessoa e para nas aprovações.
2. Avaliar com `squads/seo/tasks/evaluate-seo.md` e registrar a nota por categoria.
3. Mostrar os problemas por impacto e confirmar o que corrigir.
4. Corrigir com `squads/seo/tasks/optimize-seo.md`.
5. Medir de novo e comparar com `squads/seo/tasks/generate-seo-report.md`.
6. Para o ciclo inteiro, seguir `squads/seo/workflows/wf-seo-full-cycle.yaml`.
7. Para usar outro papel do squad, ler o arquivo correspondente em `squads/seo/agents/`.
8. Se um arquivo citado pelo squad não existir, dizer qual é e seguir com o que há. As faltas conhecidas estão em `docs/catalogo/pendencias.md`.

## Saída

- `seo-report.md` com nota antes e depois, correções feitas e pendências.

## Exemplo

Pedido (exemplo ilustrativo): "Audite o SEO desta landing page antes de eu publicar."

Resultado: nota por categoria, lista priorizada e, após confirmação, correções no código com nova nota.

## Anti-padrões

- Prometer posição no Google.
- Alterar texto de venda sem avisar.
- Medir só depois da correção, sem a nota inicial.

## Quando NÃO Ativar

- O pedido é criar o texto da página: use `/copy` ou `/copy-squad`.
- O pedido é anúncio pago: use `/ads-audit`.
