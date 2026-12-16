# Task: Generate Video via Grok Imagine (xAI)

> **Rosto de pessoa real:** só usar a foto da própria pessoa que está pedindo ou de quem autorizou por escrito o uso da imagem; sem autorização, gerar a cena sem rosto identificável.

## Metadata
id: generate-video
agent: prompt-artist
version: 1.1.0
category: generation
depends_on: [craft-prompt]

## Purpose
Gerar video text-to-video via Grok Imagine (xAI). Async com polling.

## Input
```yaml
prompt:
  scene: string         # Scene description
  motion: string        # Movement and action
  camera: string        # Camera movement and angle
  duration: number      # Seconds (1-15; 5-10 typical)
  mood: string          # Emotional tone
  style: string         # Visual aesthetic
aspect_ratio: string    # 16:9 (default) | 9:16
resolution: string      # 480p | 720p | 1080p
format: video_clip
output_dir: string      # default: outputs/face-forge/
```

## Pre-conditions
- `XAI_API_KEY` configured in .env
- Internet connectivity

## Execution Steps

### Step 1: Submit Video Generation (async)
```bash
# O pedido vai em arquivo porque o prompt pode ter aspas.
BODY_FILE=$(mktemp)
PROMPT_JSON=$(node -p 'JSON.stringify(process.argv[1])' "${VIDEO_PROMPT}")
printf '{"model":"grok-imagine-video-1.5","prompt":%s,"duration":%s,"aspect_ratio":"%s","resolution":"%s"}' \
  "${PROMPT_JSON}" "${DURATION:-5}" "${ASPECT_RATIO:-16:9}" "${RESOLUTION:-720p}" > "$BODY_FILE"
curl -s -X POST \
  "https://api.x.ai/v1/videos/generations" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${XAI_API_KEY}" \
  -d @"$BODY_FILE"
rm -f "$BODY_FILE"
```
Response: `{ "request_id": "..." }`

### Step 2: Poll for Completion
```bash
# Poll every 10s until status == "done" or "failed"
curl -s "https://api.x.ai/v1/videos/${REQUEST_ID}" \
  -H "Authorization: Bearer ${XAI_API_KEY}"
```
Response when complete: `{ "status": "done", "video": { "url": "https://..." } }`

### Step 3: Download MP4
```bash
mkdir -p "${OUTPUT_DIR}"
curl -fsS -o "${OUTPUT_DIR}/${FILENAME}.mp4" "${VIDEO_URL}"
```

### Step 4: Log Generation
```yaml
- id: "{uuid}"
  timestamp: "{ISO-8601}"
  provider: "grok-imagine"
  model: "grok-imagine-video-1.5"
  prompt: "{video_prompt}"
  duration_seconds: "{duration}"
  output_file: "{filename}.mp4"
  file_size_kb: "{size}"
  status: "success"
  cost_estimate: "{cost}"
  polling_time_seconds: "{total_poll_time}"
```

## Success Criteria
- [ ] Output MP4 file exists and is non-empty
- [ ] File is valid MP4 (header check)
- [ ] Generation logged in generation-log.yaml
- [ ] Duration matches request (approximately)

## Error Handling
| Error | Cause | Action |
|-------|-------|--------|
| 401 | Invalid XAI_API_KEY | Run *validate-apis |
| 429 | Rate limit | Wait and retry |
| timeout | Generation too long | Stop polling after 10 min and report the request_id |
| failed status | Content policy or server error | Log failure, suggest prompt revision |

## Cost Reference
| Duration | Estimated Cost |
|----------|---------------|
| 5 seconds | ~$0.40 |
| 10 seconds | ~$0.80 |

Note: grok-imagine-video-1.5 cost $0.08 per second of video on 2026-12-16.
