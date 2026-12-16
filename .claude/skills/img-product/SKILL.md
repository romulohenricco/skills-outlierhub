---
name: img-product
description: Gera foto de produto padronizada (white background, studio lighting, mockup) via SDXL + IP-Adapter no ComfyUI. Use para fotografia de produto consistente, e-commerce e catálogo.
---

# 📷 SKILL: Foto de Produto

> **Requisitos:** ComfyUI rodando em `http://127.0.0.1:8188`, a variável `COMFYUI_HOME` apontando para a pasta da
> instalação, os modelos citados já baixados e os seus próprios workflows em JSON. Este repositório não traz modelos nem
> workflows prontos. Tempos e uso de VRAM são referência de quem escreveu a receita, não medições desta publicação.
>
> **Licença do modelo:** cada modelo tem a sua; confira se permite uso comercial antes de publicar o resultado.

## Modelo base
SDXL 1.0 + IP-Adapter Plus SDXL (`${COMFYUI_HOME}/models/ipadapter/sdxl_models/`)

## Workflow
`${COMFYUI_HOME}/user/default/workflows/sua-marca/produto-white-bg.json` (criar)

## Template prompt
```
commercial product photography, [PRODUTO] on pure white background,
soft studio lighting, professional commercial photo, sharp focus,
high resolution, clean composition, e-commerce style, photorealistic
```

Negative: `cluttered, dark, blurry, low quality, hand-drawn, sketch`

## Settings
- Sampler: DPM++ 2M Karras, 25 steps
- CFG: 7
- Size: 1024x1024 ou 1024x1280

## Use IP-Adapter para consistency
Carregar foto referência (1 imagem real do produto). Pesos:
- IP-Adapter weight: 0.7
- Style transfer: 0.5
