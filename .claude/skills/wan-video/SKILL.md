---
name: wan-video
description: Geração de vídeo via Wan 2.2 (T2V/I2V/S2V/TI2V) no ComfyUI. Use para criar vídeos a partir de texto, imagem ou áudio (lip-sync). Wan 2.2 é o melhor modelo open-source de vídeo atualmente.
---

# 🎬 SKILL: Wan 2.2 Video Gen

> **Requisitos:** ComfyUI rodando em `http://127.0.0.1:8188`, a variável `COMFYUI_HOME` apontando para a pasta da
> instalação, os modelos citados já baixados e os seus próprios workflows em JSON. Este repositório não traz modelos nem
> workflows prontos. Tempos e uso de VRAM são referência de quem escreveu a receita, não medições desta publicação.
>
> **Licença do modelo:** cada modelo tem a sua; confira se permite uso comercial antes de publicar o resultado.
>
> **Rosto ou voz de pessoa real:** só a sua ou de quem autorizou por escrito este uso. Não serve para simular fala, ato ou
> endosso de ninguém.

## Família Wan 2.2 (cerca de 310 GB no total)

| Variante | Tamanho | Input | Output | Caso de uso |
|----------|---------|-------|--------|-------------|
| **TI2V-5B** (dense) | 29 GB | Texto+Imagem opcional | 720p 5-12s | Versão mais leve, qualidade boa |
| **T2V-A14B** (MoE) | 117 GB | Texto | 720p 5-12s | Texto → Vídeo qualidade max |
| **I2V-A14B** (MoE) | 117 GB | Imagem (1ª frame) | 720p 5-12s | Imagem → Vídeo qualidade max |
| **S2V-14B** | 46 GB | Imagem + Áudio | 720p 5-12s | Áudio guia movimento (lip-sync) |

## Decision tree

```
Tem só texto? → T2V-A14B (qualidade) ou TI2V-5B (rápido)
Tem imagem? → I2V-A14B (qualidade) ou TI2V-5B (rápido)
Tem áudio (música/fala)? → S2V-14B (lip-sync, dança)
Quer rápido? → TI2V-5B (5B params dense, 80s/5s vídeo)
```

## Path modelos
`${COMFYUI_HOME}/models/diffusion_models/wan22-{ti2v|t2v|i2v|s2v}/`

## API ComfyUI

Via `/comfy-gen` skill ou direto via `http://127.0.0.1:8188/prompt`.

## Workflows necessários (criar)

`${COMFYUI_HOME}/user/default/workflows/wan22/`:
- `t2v-5s-720p.json` — texto → vídeo 5s 720p
- `i2v-produto.json` — animar foto produto
- `s2v-talking-avatar.json` — avatar falando
- `ti2v-fast.json` — versão rápida 5B

## Tempos esperados (RTX 5090)

| Modelo | 5s vídeo 720p |
|--------|---------------|
| TI2V-5B | ~80s |
| T2V-A14B | ~180s |
| I2V-A14B | ~180s |
| S2V-14B | ~150s |

## VRAM

| Modelo | VRAM peak |
|--------|-----------|
| TI2V-5B | ~14 GB |
| T2V-A14B (MoE só ativa 14B) | ~22 GB |
| I2V-A14B | ~22 GB |
| S2V-14B | ~18 GB |

## Custom nodes ComfyUI necessários

Necessários:
- ComfyUI-Manager (gerenciador)
- ComfyUI-VideoHelperSuite (export vídeo)
- ComfyUI-LivePortrait (preprocessar foto)

Conforme a versão do ComfyUI:
- nodes do Wan 2.2, quando a versão instalada ainda não os trouxer

## Prompts dicas

**T2V Wan 2.2 funciona bem com:**
- Descrições cinematográficas detalhadas
- Movimento de câmera explícito ("camera pans left")
- Ambiente + iluminação + ação
- Limite ~80 tokens (mais que isso degrada)

Exemplo:
```
"A red sneaker rotating on a marble pedestal, soft studio lighting,
camera slowly orbiting clockwise, cinematic, photorealistic, 4k"
```

## Output

Salvo em `${COMFYUI_HOME}/output/` como mp4 ou webp animado.

## Troubleshooting

VRAM full → reduzir resolução para 480p ou usar TI2V-5B.
Lento → usar TI2V-5B em vez de A14B variants.
Movimento estranho → adicionar "stable camera, smooth motion" no prompt.
