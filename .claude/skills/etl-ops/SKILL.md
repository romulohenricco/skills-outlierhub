---
name: etl-ops
description: "Extração e preparo de conteúdo para pesquisa e RAG: vídeo, áudio, página, PDF e livro, com limpeza, divisão em trechos e verificação de qualidade."
version: "1.0.0"
owner_squad: etl-ops
megabrain_tier: Tier1
context: conversation
agent: general-purpose
user-invocable: true
argument-hint: "[fonte] [single|batch|rag]"
---

# /etl-ops — Extração e Preparo de Conteúdo

> **Auto-Trigger:** pedido para extrair, limpar ou preparar conteúdo de várias fontes em lote
> **Keywords:** "pipeline de etl", "etl de conteúdo", "etl de conteudo", "extrair quadros do vídeo", "extrair quadros do video", "preparar conteúdo para rag", "preparar conteudo para rag", "processar fontes em lote"
> **Prioridade:** MÉDIA
> **Tools:** Read, Write, Edit, Glob, Grep, Bash, Agent

## Propósito

Define rota, plano B e critérios de qualidade para cada fonte e entrega texto limpo, pronto para pesquisa ou indexação.

## Quando ativar

- Há várias fontes para processar com o mesmo padrão.
- O material vai para RAG e precisa de trechos bem divididos.
- É preciso extrair quadros de vídeo ou episódios de podcast.

## Entradas

| Entrada | Obrigatória | Observação |
|---|---|---|
| Fontes | sim | Links ou arquivos que você pode usar |
| Modo | não | Uma fonte, lote ou RAG |
| Destino | não | Padrão: `outputs/etl/{run_id}/` |

## Requisitos

- Os programas de extração citados em `squads/etl-ops/README.md` (`infrastructure/services/etl/…`) **não acompanham este repositório**: aponte as rotas para as suas ferramentas. Para áudio e vídeo locais, `/transcribe` funciona com o Whisper.cpp instalado na sua máquina.

## Procedimento

1. Ler `squads/etl-ops/agents/etl-chief.md` e assumir o papel na sessão principal: é ela que conversa com a pessoa e para nas aprovações.
2. Escolher a rota em `squads/etl-ops/data/routing-profiles.yaml` e conferir se a ferramenta indicada existe no seu ambiente.
3. Processar com `squads/etl-ops/tasks/process.md`; em lote, validar a primeira fonte antes das outras.
4. Completar com `squads/etl-ops/tasks/compile.md` e `squads/etl-ops/tasks/enrich.md`.
5. Casos próprios: `squads/etl-ops/tasks/extract-keyframes.md`, `squads/etl-ops/tasks/extract-podcast.md` e `squads/etl-ops/tasks/summarize-book.md`.
6. Conferir a saída com `squads/etl-ops/data/output-contract.yaml`.
7. Para usar outro papel do squad, ler o arquivo correspondente em `squads/etl-ops/agents/`.
8. Se um arquivo citado pelo squad não existir, dizer qual é e seguir com o que há. As faltas conhecidas estão em `docs/catalogo/pendencias.md`.

## Saída

- `outputs/etl/{run_id}/` com texto limpo, metadados, trechos e relatório de qualidade.

## Exemplo

Pedido (exemplo ilustrativo): "Prepare estas dez aulas para o RAG."

Resultado: primeira aula processada e conferida, depois o lote, com relatório do que falhou.

## Anti-padrões

- Seguir com o lote quando a primeira fonte falhou.
- Baixar conteúdo pago ou protegido sem direito de uso.
- Guardar dado pessoal de terceiros no repositório.

## Quando NÃO Ativar

- É só transcrever um arquivo de áudio ou vídeo: use `/transcribe`.
