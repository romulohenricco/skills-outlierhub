---
name: vid-shortform
description: Geração de vídeo em formato vertical 9:16 pra redes sociais (Reels, Shorts, TikTok, Stories) usando Mochi 1 preview ou Wan2GP standalone. Use quando o usuário pedir vídeo pra Instagram Reels, YouTube Shorts, TikTok, story vertical, conteúdo curto pra redes sociais, ou formato 9:16.
---

# 📱 SKILL: Video Shortform (9:16)

> **Requisitos:** ComfyUI rodando em `http://127.0.0.1:8188`, a variável `COMFYUI_HOME` apontando para a pasta da
> instalação, os modelos citados já baixados e os seus próprios workflows em JSON. Este repositório não traz modelos nem
> workflows prontos. Tempos e uso de VRAM são referência de quem escreveu a receita, não medições desta publicação.
>
> **Licença do modelo:** cada modelo tem a sua; confira se permite uso comercial antes de publicar o resultado.

## Objetivo

Gerar vídeo **vertical 9:16** (576×1024 ou 720×1280) entre **5-15 segundos** otimizado pra Reels/Shorts/TikTok/Stories. Backend principal: **Mochi 1 preview** (qualidade boa, dense 10B) ou **Wan2GP** (frontend simples standalone, sem ComfyUI).

## Quando usar

- Reels Instagram (15-90s)
- YouTube Shorts (até 60s)
- TikTok (até 3min, formato curto típico 15-60s)
- Stories IG/Facebook
- Qualquer conteúdo vertical pra mobile-first

## Quando NÃO usar

- Vídeo horizontal 16:9 → `wan-video` ou `vid-fast`
- Animar foto específica → `vid-image2video` (Wan 2.2 I2V mantém aspect)
- Avatar falando → `vid-talking-head`

## Backends

### Mochi 1 preview (no ComfyUI)

| Componente | Valor |
|------------|-------|
| Modelo | Mochi 1 preview bf16 |
| Path | `${COMFYUI_HOME}/models/checkpoints/mochi-preview-bf16.safetensors` |
| Tamanho | ~10 GB |
| VRAM peak | ~24 GB |
| Resolução nativa | 848×480 (gerar 540×960 com VAE rescale 9:16) |
| Duração | 84 frames (3.5s a 24fps) |

### Wan2GP (standalone, sem ComfyUI)

| Componente | Valor |
|------------|-------|
| Path | `${WAN2GP_HOME}/` |
| Backend | Wan 2.1 (também suporta 2.2) |
| Interface | Gradio em `http://127.0.0.1:7860` |
| Subir | `python ${WAN2GP_HOME}/app.py` |
| Vantagem | UI dedicada, presets prontos pra 9:16 |

## Procedimento

### Opção A — Mochi via ComfyUI

1. Workflow base: `${COMFYUI_HOME}/user/default/workflows/mochi-shortform-9x16.json`
2. Settings críticos:
   - `EmptyLatentVideo`: width=576, height=1024, length=84
   - `KSampler`: steps=64, cfg=4.5, sampler=euler_ancestral
   - VAE: `mochi_vae.safetensors`
3. POST /prompt no ComfyUI (8188)

### Opção B — Wan2GP standalone

1. **Subir Wan2GP** se não estiver rodando (com o ambiente Python dele ativado):
   ```powershell
   Start-Process -FilePath "python" `
     -ArgumentList "$env:WAN2GP_HOME/app.py" `
     -WorkingDirectory "$env:WAN2GP_HOME" `
     -RedirectStandardOutput "$env:WAN2GP_HOME/wan2gp-stdout.log" `
     -WindowStyle Hidden
   ```
2. Aguardar 30s → abrir `http://127.0.0.1:7860`
3. Settings:
   - Aspect: **9:16 (576×1024)** ou **9:16 HD (720×1280)**
   - Duration: 5s/10s/15s
   - Quality: Standard/HD
4. Submit + download

## Templates por plataforma

| Plataforma | Resolução | Duração | FPS |
|-----------|-----------|---------|-----|
| Instagram Reels | 1080×1920 | até 90s | 30 |
| YouTube Shorts | 1080×1920 | até 60s | 30 |
| TikTok | 1080×1920 | 15-60s | 30 |
| IG Stories | 1080×1920 | 15s clip | 30 |

**Gerar em 720×1280** e upscale pra 1080×1920 com SUPIR ou ffmpeg `-vf scale=1080:1920:flags=lanczos`.

## Hook + retention (boas práticas)

Conteúdo shortform vive de:
1. **Hook nos 3s iniciais** — gerar 3s focado em movimento/contraste alto
2. **Loop seamless** — last frame ≈ first frame (Wan2GP tem flag `--loop`)
3. **Texto overlay** — NÃO embuti dentro do gen (modelos open são fracos). Adicionar depois via ffmpeg/CapCut.

## Output esperado

```
=== VID-SHORTFORM ===

Plataforma: Reels (1080×1920)
Backend:    Mochi 1 preview
Duração:    5s (84 frames @ 24fps reescalado pra 30fps)
Tempo gen:  ~3min
Saída:      ${COMFYUI_HOME}/output/mochi_short_00007_.mp4
Upscale:    ffmpeg para 1080×1920 (5s adicional)
```

## Workflow batch (várias variações)

```python
# Gerar 5 variações com seeds diferentes pra A/B test
import requests, json
for i, seed in enumerate([42, 123, 777, 1024, 9999]):
    wf = json.load(open('mochi-shortform-9x16.json'))
    wf['KSampler']['inputs']['seed'] = seed
    r = requests.post('http://127.0.0.1:8188/prompt', json={'prompt': wf})
    print(f'Variação {i+1} (seed {seed}): {r.json()}')
```

## Notas

- Mochi gera 24fps nativo → upscale framerate pra 30fps com `ffmpeg -filter:v "fps=30"` se quiser smoothness
- Wan2GP é independente: pode subir em paralelo ao ComfyUI (porta diferente 7860 vs 8188), mas competem por VRAM
