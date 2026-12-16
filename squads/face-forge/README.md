# Face Forge Squad (v3.0 — 100% Cloud)

Squad especializado em retratos profissionais, capas de cursos estilo Netflix, thumbnails YouTube e video clips usando Gemini (Nano Banana) + Grok Imagine + Kling O1 + PiAPI. 100% cloud, zero GPU local. Sistema de Style DNA para geracao criativa a partir de referencias visuais.

## O que faz

Transforma uma foto autorizada em assets visuais de alto impacto:

- **Retratos Profissionais** (1:1, 3:4) - Corporativo, cinematic, editorial, tech leader, dark moody
- **Capas Netflix** (16:9) - Thriller, premium course, hero epico, documentario, motivacional
- **Thumbnails YouTube** (16:9) - Alto impacto, choque/surpresa, autoridade, VS/comparacao
- **Video Clips** (16:9) - Intro dramatica, energy reveal (5-10s)

## Rosto de pessoas reais

O squad não procura rostos na internet. Só usar a foto da própria pessoa que está pedindo ou de quem autorizou por escrito o uso da imagem; sem autorização, gerar a cena sem rosto identificável. Vale também para troca de rosto e para vídeo.
Não usar para simular falas, atos, endosso ou nudez de ninguém.

## Como funciona

Tudo passa por um questionario unificado que decide os branches automaticamente:

```
PEDIDO DE GERAR IMAGEM/VIDEO
        |
        v
  QUESTIONARIO (sempre)
    |-- "De quem?" -> foto autorizada | sem rosto | batch
    |-- "Tipo?"    -> imagem | video | animacao
    |-- "Estilo?"  -> preset | referencia (Iris extrai DNA) | hibrido
    +-- parametros (formato, mood, fundo, quantidade)
              |
              v
          IRIS (se houver referencia)
              |
              v
          MUSE -> SCDS prompt + EXECUTA geracao
              |
       +------+------+------+
       v      v      v      v
     GEMINI  GROK   KLING PiAPI
     images  video  anim  face
              v
          LENS -> QA (image + video)
```

## API Stack (100% Cloud)

| API | Engine | Use Case | Cost |
|-----|--------|----------|------|
| **Gemini Flash** | gemini-2.5-flash-image | Thumbnails, exploration, batch (1K) | ~$0.04/img |
| **Gemini Pro** | gemini-3-pro-image | Portraits, covers, final | ~$0.13/img |
| **Grok Imagine** | xAI | Video text-to-video | ~$0.08/s |
| **Kling O1** | fal.ai | Image-to-video animation | ~$0.56/5s |
| **PiAPI** | piapi.ai | Face swap | ~$0.02/swap |

Modelos e precos conferidos em 16/12/2026. A API do Gemini nao tem nivel gratuito para imagem.

## Agentes

| Agente | Nome | Papel |
|--------|------|-------|
| `forge-lead` | Vulcan | Squad Lead & Cloud Pipeline Architect |
| `setup-engineer` | Foundry | API Configuration & Health Engineer |
| `prompt-artist` | Muse | Prompt Artist & Image Forger |
| `qa-inspector` | Lens | Quality & Fidelity Inspector (image + video) |
| `style-extractor` | Iris | Style DNA Extractor & Visual Analyst |

## Quick Start

```bash
# 1. Validar APIs (primeira vez)
@forge-lead *setup

# 2. Qualquer geracao — o questionario guia tudo
@forge-lead *generate
# Questionario pergunta: de quem? tipo? estilo? etc.
```

## Fontes de Estilo

| Fonte | Descricao | Agente |
|-------|-----------|--------|
| **Preset** | 16 estilos prontos por formato | Muse |
| **Referencia YouTube** | Thumbnail de video -> Style DNA | Iris |
| **Referencia Figma** | Export de design -> Style DNA | Iris |
| **Referencia Imagem** | Qualquer imagem -> Style DNA | Iris |
| **Hibrido** | Preset + referencia combinados | Iris + Muse |
| **Custom** | Descricao livre do usuario | Muse |

## Workflows

| Workflow | Descricao |
|----------|-----------|
| `api-setup` | Validar API keys + endpoints |
| `cloud-generation` | Pipeline principal 100% cloud |
| `unified-generation` | Fluxo unificado — qualquer rosto + estilo -> gerar -> QA |
| `figma-deep-extraction` | Extracao 3-tier certificada |

## Requisitos

- **GEMINI_API_KEY** (required) — imagens via Gemini
- **XAI_API_KEY** (optional) — video via Grok Imagine
- **FAL_KEY** (optional) — animacao via Kling O1 + upscale/bg removal
- **PIAPI_API_KEY** (optional) — face swap
- **OPENROUTER_API_KEY** (optional) — Gemini fallback
- **Internet connection**

## Estrutura

```
face-forge-squad/
|-- config.yaml              # Manifest do squad (v3.0.0)
|-- README.md                # Este arquivo
|-- agents/
|   |-- forge-lead.md        # Vulcan - Squad Lead
|   |-- setup-engineer.md    # Foundry - API Health
|   |-- prompt-artist.md     # Muse - Prompt + Generation
|   |-- qa-inspector.md      # Lens - Quality Assurance
|   +-- style-extractor.md   # Iris - Style DNA Extraction
|-- tasks/
|   |-- generate-image-gemini.md  # Core: Gemini generation
|   |-- generate-video.md         # Grok Imagine video
|   |-- animate-image.md          # Kling image-to-video
|   |-- generate-via-api.md       # Router -> Gemini
|   |-- generate-portrait.md
|   |-- generate-cover.md
|   |-- generate-thumbnail.md
|   |-- batch-generate.md
|   |-- face-swap-cloud.md        # PiAPI
|   |-- edit-via-api.md           # Gemini edit + fal.ai
|   |-- intake-questionnaire-v3.md
|   |-- quality-check.md
|   +-- ... (style extraction, visual refs)
|-- workflows/
|   |-- api-setup.yaml
|   |-- cloud-generation.yaml
|   |-- unified-generation.yaml
|   +-- figma-deep-extraction.yaml
|-- data/
|   |-- style-presets.yaml
|   |-- prompt-quickref.md
|   +-- ... (catalogs, psychology, anatomy)
|-- catalogs/                # vazio: os catalogos nascem da sua extracao
|-- templates/
+-- scripts/
```
