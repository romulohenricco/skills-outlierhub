# Task: Generate Image via Gemini (Nano Banana)

## Metadata
id: generate-image-gemini
agent: prompt-artist
version: 1.1.0
category: generation
depends_on: [craft-prompt]

## Purpose
Gerar imagem via Gemini Native API (primary) ou OpenRouter (fallback).
Muse executa: SCDS prompt → API call → decode base64 → save PNG → log.

## Input
```yaml
prompt:
  scds: string          # SCDS structured prompt
  negative: string      # Negative prompt
reference_image: string | null   # foto autorizada; obrigatoria quando a imagem e de uma pessoa real
format: portrait | netflix_cover | youtube_thumbnail | custom
engine_config:
  model: string         # gemini-2.5-flash-image | gemini-3.1-flash-image | gemini-3-pro-image
  aspect_ratio: string  # 1:1 | 16:9 | 9:16 | 4:3 | 3:4 | etc
  resolution: string    # 1K | 2K | 4K (gemini-2.5-flash-image so entrega 1K; com face swap depois, use 1K)
output_dir: string      # default: outputs/face-forge/
filename: string | null # auto-generated if null
```

## Provider Selection
```
IF $GEMINI_API_KEY exists:
  USE gemini_native (primary)
ELSE IF $OPENROUTER_API_KEY exists:
  USE openrouter (fallback)
ELSE:
  HALT — "No API key configured. Run *setup-env"
```

## Execution Steps

### Step 1: Build Request
```bash
# O pedido vai em arquivo: a foto em base64 nao cabe na linha de comando, e o prompt pode ter aspas.
# Rode os passos 1 e 2 no mesmo shell.
# Foto de referencia: obrigatoria em retrato, capa ou thumbnail de uma pessoa. Sem ela, o modelo inventa um rosto.
# Sem pessoa real na imagem, deixe REFERENCE_IMAGE vazio.
BODY_FILE=$(mktemp)
PROMPT_JSON=$(node -p 'JSON.stringify(process.argv[1])' "${SCDS_PROMPT}")
[ -n "${REFERENCE_IMAGE}" ] && MIME=$(file -b --mime-type "${REFERENCE_IMAGE}")   # image/jpeg, image/png
[ "${MODEL}" = "gemini-2.5-flash-image" ] && RESOLUTION="1K"
```

### Step 2: Call the Provider

**Gemini Native (primary):**
```bash
{
  printf '{"contents":[{"parts":['
  if [ -n "${REFERENCE_IMAGE}" ]; then
    printf '{"inlineData":{"mimeType":"%s","data":"' "${MIME}"; base64 < "${REFERENCE_IMAGE}" | tr -d '\n'; printf '"}},'
  fi
  printf '{"text":%s}]}],"generationConfig":{"responseModalities":["TEXT","IMAGE"],"imageConfig":{"aspectRatio":"%s"' "${PROMPT_JSON}" "${ASPECT_RATIO}"
  [ "${RESOLUTION}" != "1K" ] && printf ',"imageSize":"%s"' "${RESOLUTION}"   # 1K ja e o padrao
  printf '}}}'
} > "$BODY_FILE"
curl -s -X POST \
  "https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent" \
  -H "Content-Type: application/json" \
  -H "x-goog-api-key: ${GEMINI_API_KEY}" \
  -d @"$BODY_FILE" > response.json
rm -f "$BODY_FILE"   # contem a foto
```

**OpenRouter (fallback):**
```bash
{
  printf '{"model":"google/%s","prompt":%s,"aspect_ratio":"%s"' "${MODEL}" "${PROMPT_JSON}" "${ASPECT_RATIO}"
  [ "${RESOLUTION}" != "1K" ] && printf ',"resolution":"%s"' "${RESOLUTION}"
  if [ -n "${REFERENCE_IMAGE}" ]; then
    printf ',"input_references":[{"type":"image_url","image_url":{"url":"data:%s;base64,' "${MIME}"; base64 < "${REFERENCE_IMAGE}" | tr -d '\n'; printf '"}}]'
  fi
  printf '}'
} > "$BODY_FILE"
curl -s -X POST \
  "https://openrouter.ai/api/v1/images" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${OPENROUTER_API_KEY}" \
  -d @"$BODY_FILE" > response.json
rm -f "$BODY_FILE"
```

### Step 3: Decode & Save
```bash
# Gemini Native: candidates[0].content.parts[].inlineData.data. OpenRouter: data[0].b64_json.
mkdir -p "${OUTPUT_DIR}"
node - response.json "${OUTPUT_DIR}/${FILENAME}.png" <<'JS'
const fs = require("fs");
const [entrada, saida] = process.argv.slice(-2);
const r = JSON.parse(fs.readFileSync(entrada, "utf8"));
const partes = r.candidates?.[0]?.content?.parts ?? [];
const dados = partes.find((p) => p.inlineData)?.inlineData.data ?? r.data?.[0]?.b64_json;
if (!dados) { console.error(JSON.stringify(r).slice(0, 800)); process.exit(1); }
fs.writeFileSync(saida, Buffer.from(dados, "base64"));
JS
rm -f response.json
```

### Step 4: Log Generation
```yaml
# Append to outputs/face-forge/generation-log.yaml
- id: "{uuid}"
  timestamp: "{ISO-8601}"
  provider: "gemini-native"  # or "openrouter"
  model: "{model}"
  prompt: "{scds_prompt}"
  negative_prompt: "{negative_prompt}"
  aspect_ratio: "{aspect_ratio}"
  resolution: "{resolution}"
  output_file: "{filename}.png"
  file_size_kb: "{size}"
  status: "success"
  fallback_used: false
  cost_estimate: "{cost}"
```

## Success Criteria
- [ ] Output file exists and is non-empty
- [ ] File is valid PNG (header check)
- [ ] Generation logged in generation-log.yaml
- [ ] Cost estimate recorded

## Model Selection Guide
| Use Case | Model | Tier | Cost |
|----------|-------|------|------|
| Exploration, batch, thumbnails | gemini-2.5-flash-image | speed | ~$0.04 (1K only; 16:9 = 1344x768) |
| Speed with 2K or 4K | gemini-3.1-flash-image | speed | ~$0.07-0.15 |
| Best quality, portraits, covers | gemini-3-pro-image | quality | ~$0.13-0.24 |

## Error Handling
| Error | Cause | Action |
|-------|-------|--------|
| 401 | Invalid API key | Run *validate-apis |
| 429 | Rate limit / quota exceeded | Wait or switch to OpenRouter fallback |
| 500 | Server error | Retry once, then switch to fallback |
| Empty response | Model refused | Check prompt for policy violations |
| Fallback triggered | Primary failed | Log fallback_used: true |

## Cost Reference
| Resolution | 2.5 Flash | 3.1 Flash | 3 Pro |
|-----------|-----------|-----------|-------|
| 1K | ~$0.04 | ~$0.07 | ~$0.13 |
| 2K | — | ~$0.10 | ~$0.13 |
| 4K | — | ~$0.15 | ~$0.24 |

Precos por imagem do Google em 16/12/2026, sem nivel gratuito. O Google encerra o `gemini-2.5-flash-image` a partir de 15/03/2027.
