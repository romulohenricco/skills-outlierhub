# Task: Generate via API

## Metadata
```yaml
id: generate-via-api
agent: forge-lead
version: 3.0.0
category: generation
depends_on: [craft-prompt, load-visual-refs?]
```

## Purpose
Gerar imagem base via Gemini (Nano Banana). Router que seleciona modelo e parametros, depois delega execucao para generate-image-gemini.md (Muse executa).

## Input
```yaml
prompt:
  positive: string
  negative: string
format: capa_curso | thumbnail_youtube | portrait | portrait_advanced
model_override: string | null

params:
  aspect_ratio: string
  resolution: string    # 1K | 2K | 4K

# Referencias visuais (do catalogo ou Style DNA)
visual_refs:
  catalog_pattern: string | null  # e.g. "estilo_fogo" → auto-load
  style_dna: object | null        # Extracted Style DNA from Iris

# Modificadores de prompt (do pattern detection)
prompt_modifiers:
  additions: string[]     # Adicionar ao positive
  exclusions: string[]    # Adicionar ao negative
```

## Model Selection (Gemini routing)

```yaml
routing:
  capa_curso: gemini-3-pro-image        # Qualidade maxima para capas cinematic
  thumbnail_youtube: gemini-2.5-flash-image      # Rapido e custo-efetivo
  portrait: gemini-3-pro-image           # Qualidade maxima
  portrait_advanced: gemini-3-pro-image  # Qualidade maxima
  exploration: gemini-2.5-flash-image            # Iteracao rapida
  batch: gemini-2.5-flash-image                  # Volume com custo baixo
```

## Visual Reference Enrichment

```yaml
# Se catalog_pattern detectado, enriquecer prompt automaticamente:
estilo_fogo:
  prompt_additions: "fire backlight, epic action hero, volcanic atmosphere, dramatic rim light"
  prompt_exclusions: "teal, cold tones, blue"

estilo_teal:
  prompt_additions: "teal bilateral lighting, tech premium, digital glitch elements, amber accents"
  prompt_exclusions: "warm, fire, organic"
```

## Execution Steps

```
1. Receive prompt + format from Vulcan
2. Select Gemini model based on format (see routing)
3. Apply visual_refs enrichment (catalog patterns → prompt additions/exclusions)
4. Build SCDS prompt (delegate to Muse *craft-prompt if not already structured)
5. Delegate execution to: generate-image-gemini.md (Muse executes via Gemini API)
6. Return result path + generation log entry
```

## Decision Log
```yaml
decision_log:
  timestamp: datetime
  pattern_detected: string | null
  confidence: number
  prompt_modified: boolean
  model_selected: string
  reason: string
```

## Cost Reference
| Format | Model | Resolution | Cost |
|--------|-------|-----------|------|
| Capa Curso | gemini-3-pro-image | 2K | ~$0.13 |
| Thumbnail | gemini-2.5-flash-image | 1K | ~$0.04 |
| Portrait | gemini-3-pro-image | 2K | ~$0.13 |
| Exploration | gemini-2.5-flash-image | 1K | ~$0.04 |
| Batch (per image) | gemini-2.5-flash-image | 1K | ~$0.04 |

## Pipeline
```
generate-via-api (this, router)
  → generate-image-gemini.md (Muse executes Gemini)
  → face-swap-cloud.md (if face required, PiAPI)
  → quality-check.md (Lens validates)
```
