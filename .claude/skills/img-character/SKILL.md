---
name: img-character
description: Gera personagem ou mascote consistente em várias cenas usando Flux + PuLID ou SDXL + InstantID. Use para mascotes, avatares, personagens recorrentes que precisam manter rosto/identidade entre cenas.
---

# 🦊 SKILL: Personagem Consistente

> **Requisitos:** ComfyUI rodando em `http://127.0.0.1:8188`, a variável `COMFYUI_HOME` apontando para a pasta da
> instalação, os modelos citados já baixados e os seus próprios workflows em JSON. Este repositório não traz modelos nem
> workflows prontos. Tempos e uso de VRAM são referência de quem escreveu a receita, não medições desta publicação.
>
> **Licença do modelo:** cada modelo tem a sua; confira se permite uso comercial antes de publicar o resultado.
>
> **Rosto ou voz de pessoa real:** só a sua ou de quem autorizou por escrito este uso. Não serve para simular fala, ato ou
> endosso de ninguém.

## Modelos
- **Flux + PuLID Flux v0.9.1** — qualidade max, 1 foto referência
- **SDXL + InstantID** — alternativa para SDXL workflows

## Workflow
`${COMFYUI_HOME}/user/default/workflows/sua-marca/personagem-consistente.json` (criar)

## Path
- PuLID: `${COMFYUI_HOME}/models/pulid/pulid_flux_v0.9.1.safetensors`
- InstantID: `${COMFYUI_HOME}/models/instantid/`

## Procedimento
1. Carregar 1 foto de referência do mascote
2. PuLID extrai identity embedding
3. Aplicar embedding em novo prompt + cena diferente
4. Gerar com identity weight ~0.8

## Prompt template
```
[CENA: forest, office, beach, etc] [POSE/AÇÃO], [LIGHTING],
masterpiece, high quality, detailed
```

## Para múltiplas variações
Batch generation com seeds diferentes mantendo identity. Recomendado batch_size 4.

## Custom node necessário
ComfyUI-PuLID-Flux (instalar via Manager se não existir).
