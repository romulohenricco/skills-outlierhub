# Task: Batch Generate

> **Rosto de pessoa real:** só usar a foto da própria pessoa que está pedindo ou de quem autorizou por escrito o uso da imagem; sem autorização, gerar a cena sem rosto identificável.

## Metadata
```yaml
id: batch-generate
agent: forge-lead
version: 3.0.0
category: generation
depends_on: [intake-questionnaire-v3]
```

## Purpose
Gerar lote de 10-50 imagens via Gemini API (generate-via-api loop).

## Pre-conditions
- Intake summary confirmado
- GEMINI_API_KEY configurada
- Pelo menos 1 geracao single testada e aprovada

## Batch Modes

### Mode 1: Mesmo rosto, multiplos estilos
- 1 imagem de referencia → N estilos diferentes
- Util para: escolher melhor estilo, criar serie visual

### Mode 2: Multiplos rostos, mesmo estilo
- N imagens de referencia → 1 estilo
- Util para: equipe/grupo, serie de retratos uniformes

### Mode 3: Multiplos rostos, multiplos estilos
- N rostos x M estilos = NxM outputs
- Util para: producao em massa, catalogo visual

## Execution

```
FOR each item in batch_items:
  1. Muse → craft SCDS prompt (per item style/subject)
  2. Muse → execute generate-image-gemini.md
  3. (Optional) face-swap-cloud.md via PiAPI
  4. Log entry in generation-log.yaml
  5. Progress report

AFTER all items:
  6. Lens → batch quality review
  7. Generate batch report (score medio, best, worst)
```

## Cost Optimization
- Use gemini-2.5-flash-image for batch (cheapest)
- 1K for exploration; for a 2K final use gemini-3-pro-image or gemini-3.1-flash-image
- No free tier: show the total cost and wait for the confirmation before starting

## Progress Report
```
🔥 BATCH PROGRESS
━━━━━━━━━━━━━━━━━━━━━━━━━
Mode: {batch_mode}
Engine: Gemini Flash
Total: {total} items
Completed: {done}/{total} ({percent}%)
Failed: {failed}
ETA: ~{minutes}min
Cost so far: ${current_cost}

Recent:
  ✅ [12/30] face_12.png + corporate → 8.5/10
  ✅ [13/30] face_13.png + cinematic → 9.1/10
  🔄 [14/30] face_14.png + authority → generating...
```

## Post-conditions
- Todas as imagens geradas e salvas em outputs/face-forge/
- Quality report batch (score medio, worst, best)
- Imagens organizadas por pasta (por rosto ou por estilo)
- generation-log.yaml atualizado com todos os entries
