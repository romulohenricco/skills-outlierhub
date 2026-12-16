---
name: media-buyer-squad
description: "Operação de campanhas na Meta com 4 agentes e scripts para a Marketing API: criar, publicar, editar, testar e instalar o pixel. Toda publicação passa por aprovação."
version: "1.0.0"
owner_squad: media-buyer-squad
megabrain_tier: Tier1
context: conversation
agent: general-purpose
user-invocable: true
argument-hint: "[campanha ou tarefa]"
---

# /media-buyer-squad — Operação de Campanhas na Meta

> **Auto-Trigger:** pedido para executar campanha na Meta pela API, instalar pixel ou rodar teste A/B de anúncio
> **Keywords:** "publicar campanha na meta", "criar campanha pela api da meta", "instalar o pixel da meta", "teste a/b de anúncio", "teste a/b de anuncio", "media buyer squad"
> **Prioridade:** MÉDIA
> **Tools:** Read, Write, Edit, Glob, Grep, Bash, Agent

## Propósito

Versão compacta e executável da operação de mídia na Meta. Usa as suas credenciais, guardadas em variável de ambiente.

## Quando ativar

- A campanha está aprovada e precisa ser criada pela API.
- É preciso instalar ou conferir o pixel.
- É preciso rodar um teste A/B com critério de parada.

## Entradas

| Entrada | Obrigatória | Observação |
|---|---|---|
| Campanha aprovada | sim | Objetivo, público, verba, criativos e página |
| Conta e pixel | sim | Identificadores da sua conta |
| Credenciais no ambiente | sim | Nunca no chat nem em arquivo do repositório |

## Requisitos

- Variáveis `META_ACCESS_TOKEN`, `META_AD_ACCOUNT_ID` (formato `act_...`) e `META_PAGE_ID` para criar anúncios; `META_PIXEL_ID` para o pixel; `EXA_API_KEY` só para pesquisa.
- Node 18 ou mais novo.
- O servidor incluído cria campanha, conjunto e anúncio, mas só liga e pausa a campanha. Editar conjunto ou anúncio, criar público e enviar vídeo ficam para o Gerenciador de Anúncios.

## Procedimento

1. Ler `squads/media-buyer-squad/agents/ad-midas.md` e assumir o papel na sessão principal: é ela que conversa com a pessoa e para nas aprovações.
2. Montar com `squads/media-buyer-squad/tasks/create-campaign.md` e escolher o público com `squads/media-buyer-squad/tasks/select-audience.md`.
3. Mostrar o resumo (conta, verba diária, período, público e criativos) e esperar o "pode publicar" da pessoa.
4. Publicar com `squads/media-buyer-squad/tasks/publish-campaign.md`, com a campanha pausada na criação.
5. Pixel: `squads/media-buyer-squad/tasks/install-pixel.md` e `squads/media-buyer-squad/tasks/audit-tracking.md`.
6. Rotina: `squads/media-buyer-squad/workflows/wf-daily-optimization.yaml`. Teste: `squads/media-buyer-squad/workflows/wf-ab-test-cycle.yaml`.
7. Para usar outro papel do squad, ler o arquivo correspondente em `squads/media-buyer-squad/agents/`.
8. Se um arquivo citado pelo squad não existir, dizer qual é e seguir com o que há. As faltas conhecidas estão em `docs/catalogo/pendencias.md`.

## Saída

- Resumo do que foi criado ou alterado, com identificadores e o que continua pausado.
- Registro de decisões em `.data/logs/`.

## Exemplo

Pedido (exemplo ilustrativo): "Publique a campanha aprovada ontem."

Resultado: resumo para conferência, criação pausada e pergunta antes de ativar.

## Anti-padrões

- Ativar campanha, aumentar verba ou editar anúncio no ar sem aprovação.
- Colar token no chat.
- Reaproveitar aprovação antiga para uma campanha que mudou.

## Quando NÃO Ativar

- O pedido ainda é de estratégia ou envolve outras plataformas: use `/megabrain-ads`.
- O pedido é só análise: use `/ads-audit`.
