---
name: img-logo
description: Geração de logos, marcas e design de qualidade máxima usando HiDream-I1 Full fp8 no ComfyUI — melhor modelo open atual pra composição clean e tipografia. Use quando o usuário pedir logo, marca, brand mark, identidade visual, design de marca, ícone vetorial-like, ou qualquer arte que exija qualidade premium e fundo limpo.
---

# 🎨 SKILL: Image Logo (HiDream Full)

> **Requisitos:** ComfyUI rodando em `http://127.0.0.1:8188`, a variável `COMFYUI_HOME` apontando para a pasta da
> instalação, os modelos citados já baixados e os seus próprios workflows em JSON. Este repositório não traz modelos nem
> workflows prontos. Tempos e uso de VRAM são referência de quem escreveu a receita, não medições desta publicação.
>
> **Licença do modelo:** cada modelo tem a sua; confira se permite uso comercial antes de publicar o resultado.

## Objetivo

Gerar **logos e marcas de qualidade premium** usando HiDream-I1 Full fp8 — modelo dense 17B otimizado pra fotorrealismo E design clean. Saída em 1024×1024 com fundo branco/transparente, composição centralizada.

## Quando usar

- Logo principal ou de submarcas
- Brand mark / monograma
- Ícone único (ícone de app, favicon de campanha)
- Selo, badge, emblema
- Letrering decorativo

## Quando NÃO usar

- Logo COM TEXTO específico legível → SD 3.5 Large (`img-poster` adaptado) — HiDream falha em texto
- Foto produto → `/img-product` (SDXL+IP-Adapter)
- Personagem/mascot → `/img-character` (Flux+PuLID)
- Estilo cartoon/anime → `/img-asian` (Lumina/Kolors)

## Modelo

| Componente | Valor |
|------------|-------|
| Modelo | HiDream-I1 Full fp8 |
| Path | `${COMFYUI_HOME}/models/diffusion_models/hidream-i1-full-fp8.safetensors` |
| Tamanho | ~17 GB |
| VRAM peak | ~22 GB |
| Resolução | 1024×1024 nativo, 1536+ via tiling |
| Text encoders | clip_l + clip_g + t5xxl_fp8 + llama_3.1_8b_instruct_fp8 (4 encoders!) |

## Workflow ComfyUI

Workflow base: `${COMFYUI_HOME}/user/default/workflows/hidream-logo.json`

Nodes essenciais:
```
HiDreamModelLoader → hidream-i1-full-fp8
QuadCLIPLoader → clip_l + clip_g + t5xxl_fp8 + llama3.1_8b_fp8
HiDreamTextEncode (pos) → "{prompt}"
HiDreamTextEncode (neg) → "blurry, low quality, watermark, signature, text artifacts"
EmptyLatent → 1024×1024
HiDreamSampler → steps=50, cfg=5.0, sampler=uni_pc, scheduler=normal
HiDreamVAEDecode
SaveImage
```

## Prompt patterns

### Logo minimal
```
minimalist logo, geometric shape, abstract symbol, single color {color},
clean vector style, white background, centered composition,
high contrast, premium brand aesthetic, 8k quality
```

### Brand mark com simbolismo
```
brand mark logo for {industry}, {symbol concept},
modern flat design, {color palette} color palette,
white background, vector illustration style, professional, scalable
```

### Badge / emblema
```
circular badge logo, {symbol}, vintage emblem style,
ornate but clean, gold and {color}, white background,
classic typography accent, premium quality
```

### Monograma (letras estilizadas — sem texto literal)
```
elegant monogram, intertwined letters {L1} and {L2} (suggested forms),
art deco style, single line minimalist, gold on white background,
high-end branding aesthetic
```

## Pós-processamento típico

Logos quase sempre precisam ajuste pós-gen:

1. **Remove background** — HiDream gera "white background" mas não 100% puro. Usar `rembg` ou node `ImageRemBg`
2. **Vectorize** se precisar SVG escalável — Adobe Illustrator Image Trace ou inkscape command line:
   ```bash
   inkscape --export-type=svg --export-text-to-path input.png
   ```
3. **Upscale** se for usar grande — SUPIR (`/img-realism` adaptado) ou Real-ESRGAN

## Cores da marca

Este repositório não traz paleta de marca. Antes de gerar:
- Cor primária e secundárias: pedir ao usuário ou ler o brandbook indicado por ele
- Sempre `clean composition` + `espaço negativo`
- Tipografia: sans-serif moderno se necessário (mas evitar texto dentro do gen)

## Output esperado

```
=== IMG-LOGO GENERATION ===

Tipo:       Brand mark minimal
Conceito:   "{descrição}"
Modelo:     HiDream-I1 Full fp8
Resolução:  1024×1024
Steps:      50
Tempo gen:  ~45s
VRAM peak:  21.8 GB
Saída:      ${COMFYUI_HOME}/output/hidream_logo_00031_.png

Próx passo: remove background + vectorize se SVG
```

## Batch — 5 variações pra escolher

```python
# Gerar 5 variações com seeds diferentes
import requests, json
seeds = [42, 1024, 7777, 31415, 99999]
for i, seed in enumerate(seeds):
    wf = json.load(open('hidream-logo.json'))
    wf['HiDreamSampler']['inputs']['seed'] = seed
    requests.post('http://127.0.0.1:8188/prompt', json={'prompt': wf})
```

5 variações → ~4 min total → escolher 1-2 melhores → refinar prompt.

## Notas

- HiDream é o ATUAL state-of-art open pra design clean — mas é LENTO (45s/img vs SDXL 8s)
- Pra iteração inicial rápida, usar SDXL + `clean logo style` no prompt, depois reproduzir top picks em HiDream
- HiDream Dev fp8 (versão balanceada) é 20% mais rápida com 95% da qualidade
- HiDream Fast fp8 (4 steps) pra preview ultra rápido (10s/img)
- Texto dentro de logos: SD 3.5 Large é melhor que HiDream
