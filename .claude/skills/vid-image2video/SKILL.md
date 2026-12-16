---
name: vid-image2video
description: Anima foto/imagem estática para vídeo 720p 5-12s usando Wan 2.2 I2V-A14B. Use para transformar foto de produto, mascote ou retrato em vídeo curto cinematográfico.
---

# 🎥 SKILL: Image → Video (Wan 2.2 I2V)

> **Requisitos:** ComfyUI rodando em `http://127.0.0.1:8188`, a variável `COMFYUI_HOME` apontando para a pasta da
> instalação, os modelos citados já baixados e os seus próprios workflows em JSON. Este repositório não traz modelos nem
> workflows prontos. Tempos e uso de VRAM são referência de quem escreveu a receita, não medições desta publicação.
>
> **Licença do modelo:** cada modelo tem a sua; confira se permite uso comercial antes de publicar o resultado.
>
> **Rosto ou voz de pessoa real:** só a sua ou de quem autorizou por escrito este uso. Não serve para simular fala, ato ou
> endosso de ninguém.

## Modelo
**Wan 2.2 I2V-A14B** (MoE — 117 GB, ativa 14B params)
Path: `${COMFYUI_HOME}/models/diffusion_models/wan22-i2v/`

## Quando usar
- Animar foto de produto (rotação, panorâmica)
- Dar movimento sutil a retrato
- Criar B-roll a partir de still
- Transformar moodboard em vídeo

## Workflow
`${COMFYUI_HOME}/user/default/workflows/wan22/i2v-produto.json` (criar)

## Output
- 720p
- 5-12 segundos
- 24 fps
- mp4 ou webp

## Tempo
~180s na RTX 5090 (5s de vídeo)

## VRAM
~22 GB peak

## Prompt + imagem

Input:
- 1 imagem (1ª frame do vídeo)
- Prompt descrevendo movimento desejado

Template prompt:
```
[descrição da imagem], camera slowly [pans/zooms/orbits],
[movimento do sujeito: e.g. "subject turns head slightly"],
cinematic motion, smooth, professional, 24fps
```

## Settings recomendados
- Steps: 50
- CFG: 7
- Frames: 121 (~5s a 24fps)
- Resolution: 720x1280 (vertical) ou 1280x720 (horizontal)

## Versão rápida
Se não precisa qualidade max, usar **Wan 2.2 TI2V-5B** (29 GB, 80s para 5s vídeo).

## Pós-processamento
Combinar com áudio via FFmpeg ou ComfyUI-VideoHelperSuite.
