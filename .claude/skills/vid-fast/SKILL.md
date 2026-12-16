---
name: vid-fast
description: Geração de vídeo curto e rápido via LTX-Video 2B v0.9.5 no ComfyUI — ~10fps na RTX 5090, ideal pra testes, iterações rápidas, preview antes de comprometer Wan 2.2 (que é lento). Use quando o usuário pedir vídeo rápido, vídeo de teste, preview, draft, ou priorizar velocidade sobre qualidade max.
---

# ⚡ SKILL: Video Fast (LTX-Video)

> **Requisitos:** ComfyUI rodando em `http://127.0.0.1:8188`, a variável `COMFYUI_HOME` apontando para a pasta da
> instalação, os modelos citados já baixados e os seus próprios workflows em JSON. Este repositório não traz modelos nem
> workflows prontos. Tempos e uso de VRAM são referência de quem escreveu a receita, não medições desta publicação.
>
> **Licença do modelo:** cada modelo tem a sua; confira se permite uso comercial antes de publicar o resultado.

## Objetivo

Gerar vídeo de **5-10 segundos** em **40-60s real-time** usando LTX-Video — modelo dense 2B otimizado pra velocidade, qualidade decente. Trade-off: qualidade < Wan 2.2, velocidade >> Wan 2.2.

## Quando usar

- **Iteração rápida de prompts** — testar 5-10 variações sem esperar 5min cada
- **Preview pré-Wan** — confirmar conceito antes de comprometer Wan 2.2 T2V-A14B (117 GB, lento)
- **Vídeo descartável** — teste interno, mood reference, animatic
- **Tempo curto** — quando precisa em minutos, não horas

## Quando NÃO usar

- Qualidade final pra cliente → `wan-video` (Wan 2.2 T2V/I2V/S2V)
- Animação de foto específica → `vid-image2video` (Wan 2.2 I2V) ou `vid-photo-anim` (LivePortrait)
- Texto integrado no vídeo → nenhum modelo open faz bem, considerar cloud

## Modelo

| Componente | Valor |
|------------|-------|
| Modelo | LTX-Video 2B v0.9.5 |
| Path | `${COMFYUI_HOME}/models/checkpoints/ltx-video-2b-v0.9.safetensors` |
| Tamanho | ~4.5 GB |
| VRAM peak | ~12 GB |
| FPS gen | ~10fps na RTX 5090 (real-time em H100) |
| Resolução | 768×512 nativo, 1216×704 max |
| Duração max | 161 frames (~5.4s a 30fps; 16s a 10fps) |

## Workflow ComfyUI

Workflow JSON em `${COMFYUI_HOME}/user/default/workflows/ltx-text2video.json` (criar se não existir).

Nodes essenciais:
```
CheckpointLoaderSimple → ltx-video-2b-v0.9.safetensors
CLIPTextEncode (positive) → "{prompt do user}"
CLIPTextEncode (negative) → "low quality, blurry, jittery, distorted"
EmptyLatentVideo → width=768, height=512, length=97, batch_size=1
KSampler → steps=20, cfg=3.0, sampler=euler, scheduler=normal, denoise=1.0
VAEDecode → VAE do LTX
SaveAnimatedWEBP / SaveAnimatedPNG → fps=24, lossless=false
```

## Chamada via API HTTP

```bash
# Posta workflow.json pra fila ComfyUI
curl -X POST http://127.0.0.1:8188/prompt \
  -H "Content-Type: application/json" \
  -d @workflow.json

# Recebe prompt_id, polling em /history/{prompt_id}
curl http://127.0.0.1:8188/history/{prompt_id}
```

## Procedimento (executar em ordem)

1. **Validar ComfyUI UP**: `curl -s http://127.0.0.1:8188 -o /dev/null -w '%{http_code}'` → 200
2. **Carregar workflow base** de `ltx-text2video.json`
3. **Substituir prompt** no node `CLIPTextEncode (positive)` com o prompt do user
4. **Ajustar duração**: `EmptyLatentVideo.length` = `min(target_seconds * 24, 97)` frames (limite LTX)
5. **POST /prompt** → recebe `prompt_id`
6. **Polling** `/history/{prompt_id}` a cada 5s até `status.completed`
7. **Output** em `${COMFYUI_HOME}/output/ltx_*.webp` (ou .mp4 se SaveAnimatedMP4)

## Output esperado

```
=== VID-FAST GENERATION ===

Prompt:    "{prompt resumido}"
Modelo:    LTX-Video 2B v0.9.5
Resolução: 768×512
Frames:    97 (4s a 24fps)
Tempo gen: 48.3s
VRAM peak: 11.8 GB
Saída:     ${COMFYUI_HOME}/output/ltx_00012_.webp
URL:       http://127.0.0.1:8188/view?filename=ltx_00012_.webp
```

## Tradeoffs vs outros vídeo skills

| Skill | Modelo | Tempo (5s vídeo) | Qualidade | Uso |
|-------|--------|------------------|-----------|-----|
| `vid-fast` | LTX 2B | **~50s** | 6/10 | Iteração |
| `wan-video` (T2V) | Wan 2.2 14B | ~5-10min | 9/10 | Final qualidade |
| `vid-image2video` | Wan 2.2 I2V | ~5-8min | 9/10 | Animar imagem |
| `vid-shortform` | Mochi/Wan2GP | ~3min | 7/10 | 9:16 redes sociais |

## Notas

- LTX é instável com prompts MUITO complexos — preferir prompts diretos de 1 sujeito + 1 ação
- Negativos importantes: `"jittery", "distorted", "low quality"` (defaults bem)
- Pra upscale pós-gen, usar SUPIR em frames-chave depois (`/img-realism` adaptado)
- Output `.webp` reproduz em browser direto; converter pra .mp4 com `ffmpeg -i ltx_xxx.webp out.mp4`
