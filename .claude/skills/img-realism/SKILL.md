---
name: img-realism
description: Gera imagens fotorrealistas de qualidade máxima com HiDream-I1 Full + upscale SUPIR. Use para fotos hero, capa, materiais que precisam de fotorrealismo absoluto.
---

# 📸 SKILL: Fotorrealismo Max

> **Requisitos:** ComfyUI rodando em `http://127.0.0.1:8188`, a variável `COMFYUI_HOME` apontando para a pasta da
> instalação, os modelos citados já baixados e os seus próprios workflows em JSON. Este repositório não traz modelos nem
> workflows prontos. Tempos e uso de VRAM são referência de quem escreveu a receita, não medições desta publicação.
>
> **Licença do modelo:** cada modelo tem a sua; confira se permite uso comercial antes de publicar o resultado.

## Pipeline
1. **HiDream-I1 Full fp8** (1024x1024 base) — melhor qualidade open atual
2. **SUPIR-v0F** upscale 4x → 4096x4096 final

## Paths
- HiDream: `${COMFYUI_HOME}/models/diffusion_models/hidream_i1_full_fp8.safetensors`
- SUPIR: `${COMFYUI_HOME}/models/upscale_models/SUPIR-v0F_fp16.safetensors`

## Tempo
~22s base + ~30s upscale = ~50s total na RTX 5090

## Prompt style
HiDream funciona melhor com prompts naturais (não tag-style):
```
A professional studio photograph of a Brazilian businessman in his 40s,
warm natural lighting from window, shallow depth of field, Canon 5D Mark IV,
85mm lens at f/1.8, hyper-realistic skin texture, magazine quality
```

## Settings
- Sampler: Euler, 50 steps
- CFG: 5
- Size: 1024x1024 (não ir além sem upscale)

## Quando NÃO usar
- Anime/cartoon (use Lumina-Next ou Kolors)
- Imagem com texto grande (use SD 3.5)
- Geração em massa rápida (use Flux Schnell)
