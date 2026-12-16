---
name: img-poster
description: Gera posters e flyers com texto integrado de qualidade via SD 3.5 Large. Use para eventos, campanhas, comunicados visuais que precisam ter texto legível dentro da imagem.
---

# 📰 SKILL: Poster com Texto

> **Requisitos:** ComfyUI rodando em `http://127.0.0.1:8188`, a variável `COMFYUI_HOME` apontando para a pasta da
> instalação, os modelos citados já baixados e os seus próprios workflows em JSON. Este repositório não traz modelos nem
> workflows prontos. Tempos e uso de VRAM são referência de quem escreveu a receita, não medições desta publicação.
>
> **Licença do modelo:** cada modelo tem a sua; confira se permite uso comercial antes de publicar o resultado.

## Modelo
**SD 3.5 Large fp8** — melhor render de texto entre os modelos open.
Path: `${COMFYUI_HOME}/models/checkpoints/sd3.5_large_fp8_scaled.safetensors`

## Por que SD 3.5
- Triple text encoder (clip_l + clip_g + t5xxl) entende prompts longos
- Melhor render de texto em inglês e português
- Composição complexa funciona bem

## Workflow
`${COMFYUI_HOME}/user/default/workflows/sua-marca/poster-com-texto.json` (criar)

## Template
```
Modern Brazilian event poster, large text "[TEXTO PRINCIPAL]",
subtitle "[SUBTITULO]", [ESTILO: minimalist/maximalist/bauhaus],
[CORES DA MARCA], clean typography, professional layout
```

## Settings
- Sampler: Euler, 30 steps
- CFG: 4-5 (SD 3.5 prefere baixo)
- Size: 1024x1536 (poster vertical)

## Dica
SD 3.5 entende **layout instructions**:
- "headline at top, body text below"
- "logo in bottom right corner"
- "price tag in red banner"
