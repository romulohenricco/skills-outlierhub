---
name: photo-lab
description: "Organiza, classifica, separa duplicatas e restaura bibliotecas de fotos, com cópia de segurança, simulação antes de mover e relatório."
version: "1.0.0"
owner_squad: photo-lab
megabrain_tier: Tier1
context: conversation
agent: general-purpose
user-invocable: true
argument-hint: "[pasta das fotos] [scan|dedup|classify|restore|organize]"
---

# /photo-lab — Organização e Restauro de Fotos

> **Auto-Trigger:** pedido para organizar, classificar, deduplicar ou restaurar fotos em lote
> **Keywords:** "organizar minhas fotos", "organizar as fotos", "fotos duplicadas", "restaurar fotos antigas", "biblioteca de fotos", "classificar as fotos"
> **Prioridade:** MÉDIA
> **Tools:** Read, Write, Edit, Glob, Grep, Bash, Agent

## Propósito

Conduz o trabalho em etapas com retomada: inventário, duplicatas, classificação visual, restauro e organização. Nada é apagado: as duplicatas vão para uma pasta de quarentena, depois da sua confirmação.

## Quando ativar

- Milhares de fotos espalhadas em várias pastas.
- Duplicatas ocupando espaço.
- Fotos antigas para restaurar.

## Entradas

| Entrada | Obrigatória | Observação |
|---|---|---|
| Pasta de origem | sim | Fotos suas ou com autorização |
| Objetivo | sim | Inventariar, deduplicar, classificar, restaurar ou organizar |
| Destino da cópia de segurança | sim | Antes de qualquer mudança |

## Requisitos

- `ffmpeg`, `exiftool`, `rclone`, `tesseract` e bibliotecas Python listadas em `squads/photo-lab/README.md`, conforme a etapa.

## Procedimento

1. Ler `squads/photo-lab/agents/photo-chief.md` e assumir o papel na sessão principal: é ela que conversa com a pessoa e para nas aprovações.
2. Fazer a cópia de segurança com `squads/photo-lab/tasks/backup-library.md`.
3. Inventariar com `squads/photo-lab/tasks/scan-library.md` e achar duplicatas com `squads/photo-lab/tasks/find-duplicates.md`.
4. Classificar com `squads/photo-lab/tasks/classify-photos.md` e restaurar com `squads/photo-lab/tasks/batch-restore.md`.
5. Organizar com `squads/photo-lab/tasks/organize-library.md`, sempre com simulação antes.
6. O processo completo está em `squads/photo-lab/workflows/batch-pipeline.yaml`.
7. Para usar outro papel do squad, ler o arquivo correspondente em `squads/photo-lab/agents/`.
8. Se um arquivo citado pelo squad não existir, dizer qual é e seguir com o que há. As faltas conhecidas estão em `docs/catalogo/pendencias.md`.

## Saída

- Relatório e inventário em `outputs/`, manifesto para desfazer e pontos de retomada em `.data/photo-lab/`.

## Exemplo

Pedido (exemplo ilustrativo): "Tenho 12 mil fotos em três HDs."

Resultado: inventário, grupos de duplicatas com a foto sugerida para manter e simulação da nova organização para aprovar.

## Anti-padrões

- Mover sem simulação e confirmação.
- Apagar foto: quem esvazia a quarentena é a pessoa.
- Classificar sem abrir a foto.
- Agrupar ou nomear rostos de terceiros sem autorização: é dado pessoal sensível pela LGPD.
- Enviar fotos a serviço externo sem avisar.

## Quando NÃO Ativar

- O pedido é criar imagem nova: use `/comfy-gen`.
- O pedido é capa ou retrato com o seu rosto: use `/face-forge`.
