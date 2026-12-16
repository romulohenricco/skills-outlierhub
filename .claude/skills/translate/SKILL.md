---
name: translate
description: "Tradução e localização com 10 agentes: define o propósito, escolhe a estratégia, traduz, revisa a qualidade e mantém a terminologia."
version: "1.0.0"
owner_squad: translate
megabrain_tier: Tier1
context: conversation
agent: general-purpose
user-invocable: true
argument-hint: "[arquivo ou texto] [idioma de destino]"
---

# /translate — Tradução e Localização

> **Auto-Trigger:** pedido para traduzir documento, localizar software ou revisar tradução
> **Keywords:** "traduzir o documento", "traduzir este documento", "tradução técnica", "traducao tecnica", "localizar o software", "revisar a tradução", "revisar a traducao", "adaptação cultural do texto"
> **Prioridade:** MÉDIA
> **Tools:** Read, Write, Edit, Glob, Grep, Agent

## Propósito

Decide a estratégia antes de traduzir, preserva termos e formatação e avalia o resultado com critérios.

## Quando ativar

- Traduzir documentação, artigo ou interface.
- Adaptar um texto ao leitor brasileiro.
- Revisar tradução feita por outra pessoa ou ferramenta.

## Entradas

| Entrada | Obrigatória | Observação |
|---|---|---|
| Texto ou arquivo | sim | Conteúdo que você pode traduzir |
| Idiomas e público | sim | Origem, destino e quem vai ler |
| Glossário | não | Termos que não mudam |

## Procedimento

1. Ler `squads/translate/agents/translate-chief.md` e assumir o papel na sessão principal: é ela que conversa com a pessoa e para nas aprovações.
2. Definir a estratégia com `squads/translate/tasks/diagnose-translation-strategy.md`.
3. Traduzir com `squads/translate/tasks/translate-document.md` ou localizar com `squads/translate/tasks/localize-software.md`.
4. Revisar com `squads/translate/tasks/review-translation.md`.
5. Para textos usados em prompts, reduzir com `squads/translate/tasks/optimize-tokens.md`.
6. Para usar outro papel do squad, ler o arquivo correspondente em `squads/translate/agents/`.
7. Se um arquivo citado pelo squad não existir, dizer qual é e seguir com o que há. As faltas conhecidas estão em `docs/catalogo/pendencias.md`.

## Saída

- Texto traduzido no mesmo formato do original, glossário usado e lista de decisões.

## Exemplo

Pedido (exemplo ilustrativo): "Traduza este manual de instalação para português."

Resultado: estratégia em uma frase, tradução com comandos e nomes preservados e três termos para confirmar.

## Anti-padrões

- Traduzir código, comando ou nome de arquivo.
- Cortar trecho difícil sem avisar.
- Traduzir obra protegida para publicar sem autorização.

## Quando NÃO Ativar

- O pedido é traduzir peça de venda aprovada: use `/copy-squad`.
