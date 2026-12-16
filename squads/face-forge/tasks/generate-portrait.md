# Task: Generate Portrait

> **Rosto de pessoa real:** só usar a foto da própria pessoa que está pedindo ou de quem autorizou por escrito o uso da imagem; sem autorização, gerar a cena sem rosto identificável.

## Metadata
```yaml
id: generate-portrait
agent: forge-lead
version: 3.0.0
category: generation
depends_on: [intake-questionnaire-v3]
```

## Purpose
Gerar retrato profissional via Gemini com preservacao de identidade facial.

## Pre-conditions
- Intake summary confirmado
- Imagem de referencia disponivel (se face swap necessario)
- GEMINI_API_KEY configurada

## Execution

### Step 1: Muse — Montar Prompt SCDS
1. Selecionar style preset de `style-presets.yaml` (corporate, cinematic, editorial)
2. Estruturar prompt SCDS: [SUBJECT][SETTING][STYLE][TECHNICAL]
3. Incluir [FACE_CONTEXT] e [IDENTITY_HINTS] se referencia disponivel
4. Negative prompt face-aware

### Step 2: Muse — Executar Geracao via Gemini
- Model: gemini-3-pro-image (qualidade maxima)
- Aspect ratio: 1:1 ou 3:4
- Resolution: 2K. Com face swap no passo 3, use 1K: a PiAPI recusa imagem com 2048 px ou mais de lado, e o Pro cobra o mesmo
- Delega para: generate-image-gemini.md

### Step 3: Face Swap (se necessario)
- face-swap-cloud.md via PiAPI (~$0.02)

### Step 4: Lens — Quality Check
- Face fidelity score
- Artifact detection
- PASS / NEEDS_ADJUSTMENT / REJECT

### Step 5: Entregar Resultado
```
🔥 RETRATO GERADO
━━━━━━━━━━━━━━━━━━━━━━━━━
• Engine: Gemini Pro
• Estilo: {estilo}
• Resolucao: {WxH}
• Variacoes: {N} geradas, {M} aprovadas
• Quality Score: {score}/10

Arquivos salvos em: outputs/face-forge/
```

## Error Handling
| Erro | Causa | Acao |
|------|-------|------|
| API error | Gemini unavailable | Switch to OpenRouter fallback |
| Face not detected | Referencia inadequada | Solicitar nova imagem |
| Low fidelity | Prompt insuficiente | Refinar via PRIO framework |
| Artifacts | Model limitations | Re-gerar com negative prompts ajustados |

## Cost Estimate
| Component | Cost |
|-----------|------|
| Gemini Pro (2K) | ~$0.13 |
| PiAPI face swap | ~$0.02 |
| **Total** | **~$0.15** |
