---
name: vid-talking-head
description: Cria avatar falando um texto via lip-sync, com Wan 2.2 S2V (sound to video) ou LivePortrait. Use para vídeos de mascote falando, anúncios narrados, conteúdo educativo com personagem.
---

# 🗣️ SKILL: Talking Head Avatar

> **Requisitos:** ComfyUI rodando em `http://127.0.0.1:8188`, a variável `COMFYUI_HOME` apontando para a pasta da
> instalação, os modelos citados já baixados e os seus próprios workflows em JSON. Este repositório não traz modelos nem
> workflows prontos. Tempos e uso de VRAM são referência de quem escreveu a receita, não medições desta publicação.
>
> **Licença do modelo:** cada modelo tem a sua; confira se permite uso comercial antes de publicar o resultado.
>
> **Rosto ou voz de pessoa real:** só a sua ou de quem autorizou por escrito este uso. Não serve para simular fala, ato ou
> endosso de ninguém.

## Pipelines

### Pipeline A: Wan 2.2 S2V (qualidade max)
1. Imagem do avatar/mascot (foto frontal)
2. Áudio (voz sintetizada via TTS ou gravada)
3. Wan 2.2 S2V gera vídeo lip-sync 720p

Path: `${COMFYUI_HOME}/models/diffusion_models/wan22-s2v/`
Inclui: wav2vec2-large-xlsr-53-english (encoder áudio)

### Pipeline B: LivePortrait (mais rápido, lip-sync menos perfeito)
1. Foto frontal do avatar
2. Vídeo guia (qualquer pessoa falando como modelo)
3. LivePortrait transfere expressões + lip-sync

Path: `${COMFYUI_HOME}/models/liveportrait/` (5 partes)

## Decision
- Quer lip-sync perfeito + qualidade max? → Wan 2.2 S2V (~150s para 5s)
- Quer rápido + expressões naturais? → LivePortrait (~30s para 5s)

## TTS para voz
O texto pode vir de qualquer modelo de linguagem. Para o áudio sintetizado, as opções são:
- **Coqui TTS** (open source, instalar separado) — qualidade boa
- **ElevenLabs API** (cloud, qualidade max)
- **Audio gravado real** (melhor opção sempre que possível)

## Workflow ComfyUI
- Custom node: ComfyUI-LivePortrait (instalar via Manager)
- Custom node Wan-S2V (instalar via Manager se necessário)

## Template chamada via API

```python
# Via ComfyUI API (após criar workflow JSON)
workflow["s2v_node"]["inputs"]["image"] = "mascote-frontal.png"
workflow["s2v_node"]["inputs"]["audio"] = "narracao.wav"
workflow["s2v_node"]["inputs"]["prompt"] = "speaking enthusiastically to the camera"
```
