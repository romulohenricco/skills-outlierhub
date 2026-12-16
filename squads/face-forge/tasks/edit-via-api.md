# Task: Edit via API

## Metadata
```yaml
id: edit-via-api
agent: forge-lead
version: 2.1.0
category: editing
```

## Purpose
Aplicar operacoes de edicao via Gemini e fal.ai: edit, upscale, background removal.

## Input
```yaml
source_image: path/to/image.png
operations:
  - type: edit | upscale | background_removal | describe
    params: object
```

## Available Operations

### 1. EDIT (Gemini — editar regiao ou aspecto)
Usar Gemini para editar aspectos da imagem via prompt. O pedido vai em arquivo: a imagem em base64 nao cabe na linha de comando.
```bash
BODY_FILE=$(mktemp)
MIME=$(file -b --mime-type "${SOURCE_IMAGE}")
PROMPT_JSON=$(node -p 'JSON.stringify(process.argv[1])' "${EDIT_PROMPT}")
{
  printf '{"contents":[{"parts":[{"inlineData":{"mimeType":"%s","data":"' "${MIME}"; base64 < "${SOURCE_IMAGE}" | tr -d '\n'
  printf '"}},{"text":%s}]}],"generationConfig":{"responseModalities":["TEXT","IMAGE"]}}' "${PROMPT_JSON}"
} > "$BODY_FILE"
curl -s -X POST \
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-pro-image:generateContent" \
  -H "Content-Type: application/json" \
  -H "x-goog-api-key: ${GEMINI_API_KEY}" \
  -d @"$BODY_FILE"
rm -f "$BODY_FILE"
```
A imagem editada vem em `candidates[0].content.parts[].inlineData.data`; salve como no passo 3 de `generate-image-gemini.md`.

### 2. UPSCALE (Re-gerar em resolucao maior)
```yaml
strategy: "Re-gerar via Gemini com resolucao 4K usando o mesmo prompt"
# Nao e upscale tradicional — e re-geracao em resolucao maior
# Alternativa: fal.ai upscale se disponivel
```

#### fal.ai Upscale (se FAL_KEY disponivel)
```bash
BODY_FILE=$(mktemp)
MIME=$(file -b --mime-type "${SOURCE_IMAGE}")
{ printf '{"upscale_factor":2,"image_url":"data:%s;base64,' "${MIME}"; base64 < "${SOURCE_IMAGE}" | tr -d '\n'; printf '"}'; } > "$BODY_FILE"
curl -s -X POST "https://fal.run/fal-ai/topaz/upscale/image" \
  -H "Content-Type: application/json" \
  -H "Authorization: Key $FAL_KEY" \
  -d @"$BODY_FILE"
rm -f "$BODY_FILE"
```

### 3. BACKGROUND REMOVAL (fal.ai)
```bash
BODY_FILE=$(mktemp)
MIME=$(file -b --mime-type "${SOURCE_IMAGE}")
{ printf '{"image_url":"data:%s;base64,' "${MIME}"; base64 < "${SOURCE_IMAGE}" | tr -d '\n'; printf '"}'; } > "$BODY_FILE"
curl -s -X POST "https://fal.run/fal-ai/bria/background/remove" \
  -H "Content-Type: application/json" \
  -H "Authorization: Key $FAL_KEY" \
  -d @"$BODY_FILE"
rm -f "$BODY_FILE"
```
Output: PNG com fundo transparente, em `image.url`

### 4. DESCRIBE (Gemini — gerar prompt de imagem)
```bash
# Descrever a imagem e obter um prompt reutilizavel. Modelo de texto: o de imagem cobraria uma imagem nova.
BODY_FILE=$(mktemp)
MIME=$(file -b --mime-type "${SOURCE_IMAGE}")
{
  printf '{"contents":[{"parts":[{"inlineData":{"mimeType":"%s","data":"' "${MIME}"; base64 < "${SOURCE_IMAGE}" | tr -d '\n'
  printf '"}},{"text":"Describe this image in detail as a SCDS prompt for recreation. Include [SUBJECT], [SETTING], [STYLE], [TECHNICAL] sections."}]}]}'
} > "$BODY_FILE"
curl -s -X POST \
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent" \
  -H "Content-Type: application/json" \
  -H "x-goog-api-key: ${GEMINI_API_KEY}" \
  -d @"$BODY_FILE"
rm -f "$BODY_FILE"
```

## Operation Chaining
```yaml
pipeline:
  - operation: generate (Gemini)
  - operation: edit (Gemini, refine details)
  - operation: upscale (re-generate at 4K or fal.ai)
  - operation: background_removal (fal.ai)
```

## Output
```yaml
edited_image: path/to/edited.png
operations_applied:
  - type: string
    engine: string
    cost: number
    duration: number
total_cost: number
```

## Cost Reference
| Operacao | Gemini | fal.ai |
|----------|--------|--------|
| Edit (prompt-based) | ~$0.13 | — |
| Upscale (re-gen 4K) | ~$0.24 | $0.08 |
| Background Removal | — | $0.02 |
| Describe | < $0.01 | — |
