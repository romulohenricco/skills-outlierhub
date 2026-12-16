---
name: comfy-gen
description: Geração de imagem/vídeo via ComfyUI local (GPU NVIDIA) a partir de linguagem natural. Decide modelo (SDXL/Flux/HiDream/Wan 2.2/CogVideoX), monta workflow JSON, dispara via API HTTP. Use quando o usuário pedir para gerar imagem, vídeo, animação, foto, asset visual, ou design via prompt.
---

# 🎨 SKILL: ComfyUI Gen — Imagem/Vídeo via API

> **Requisitos:** ComfyUI rodando em `http://127.0.0.1:8188`, a variável `COMFYUI_HOME` apontando para a pasta da
> instalação, os modelos citados já baixados e os seus próprios workflows em JSON. Este repositório não traz modelos nem
> workflows prontos. Tempos e uso de VRAM são referência de quem escreveu a receita, não medições desta publicação.
>
> **Licença do modelo:** cada modelo tem a sua; confira se permite uso comercial antes de publicar o resultado.
>
> **Rosto ou voz de pessoa real:** só a sua ou de quem autorizou por escrito este uso. Não serve para simular fala, ato ou
> endosso de ninguém.

## Objetivo

Geração de assets visuais via ComfyUI local. Roteia para o modelo certo conforme a tarefa, monta workflow JSON e dispara via API HTTP `/prompt`.

## Quando ativar

- Usuário digitar `/comfy-gen` ou `*comfy-gen`
- Pedir "gera uma imagem de..."
- Pedir "faz um vídeo curto..."
- Solicitar foto produto, personagem, logo, poster
- Pedir animação, vídeo lip-sync, transformação foto→vídeo

## API ComfyUI

**Base URL:** `http://127.0.0.1:8188`

**Endpoints:**
- `POST /prompt` — submeter workflow JSON
- `GET /history/{prompt_id}` — buscar resultado
- `GET /view?filename=...` — baixar imagem/vídeo gerado
- `GET /system_stats` — VRAM, RAM, devices

## Decision tree — qual modelo

```
IMAGEM
├─ Genérica rápida (4 steps) → Flux Schnell
├─ Com TEXTO dentro (logo, placa) → SD 3.5 Large
├─ Qualidade MAX (fotorrealismo) → HiDream-I1 Full fp8
├─ Qualidade balanceada → HiDream-I1 Dev fp8
├─ Estilo asiático/anime → Lumina-Next
├─ Manter rosto consistente → SDXL + InstantID OU Flux + PuLID
├─ Style transfer de referência → SDXL + IP-Adapter
└─ MidJourney-like → Kolors

VÍDEO
├─ Texto → Vídeo qualidade max → Wan 2.2 T2V-A14B (MoE)
├─ Imagem → Vídeo qualidade max → Wan 2.2 I2V-A14B (MoE)
├─ Áudio → Lip-sync vídeo → Wan 2.2 S2V-14B
├─ Texto+Imagem → Vídeo dense → Wan 2.2 TI2V-5B (mais leve)
├─ Vídeo curto rápido → LTX-Video (10fps RT) ou Mochi
├─ Foto estática → animar (lip-sync) → LivePortrait
├─ Animação 2D simples → AnimateDiff Lightning
└─ SD 1.5 → vídeo curto → SVD-XT
```

## Workflows da sua marca (criar)

Pasta sugerida: `${COMFYUI_HOME}/user/default/workflows/sua-marca/`

| Arquivo | Modelo | Caso de uso |
|---------|--------|-------------|
| `produto-white-bg.json` | SDXL + IP-Adapter | Foto de produto (mockup, fundo branco) |
| `personagem-consistente.json` | Flux + PuLID | Mascote em várias cenas |
| `poster-com-texto.json` | SD 3.5 Large | Posters e flyers de eventos |
| `logo-design.json` | HiDream Full | Logo, identidade visual |
| `wan-i2v-produto.json` | Wan 2.2 I2V | Animar foto produto/mascot |
| `talking-avatar.json` | Wan 2.2 S2V + LivePortrait | Avatar falando |

## Padrão de chamada (Python)

```python
import json, os, time
import requests

API = "http://127.0.0.1:8188"

# 1. Carregar workflow template
base = os.path.join(os.environ["COMFYUI_HOME"], "user/default/workflows/sua-marca")
with open(os.path.join(base, "produto-white-bg.json"), encoding="utf-8") as f:
    workflow = json.load(f)

# 2. Substituir prompt
workflow["6"]["inputs"]["text"] = "running shoe product photo, white background, studio lighting"

# 3. Submeter
r = requests.post(f"{API}/prompt", json={"prompt": workflow})
prompt_id = r.json()["prompt_id"]

# 4. Aguardar conclusão
while True:
    h = requests.get(f"{API}/history/{prompt_id}").json()
    if prompt_id in h:
        outputs = h[prompt_id]["outputs"]
        for node_id, out in outputs.items():
            if "images" in out:
                for img in out["images"]:
                    print(f"{API}/view?filename={img['filename']}&subfolder={img['subfolder']}&type={img['type']}")
        break
    time.sleep(1)
```

## Padrão de chamada (PowerShell)

```powershell
$workflow = Get-Content "$env:COMFYUI_HOME/user/default/workflows/sua-marca/produto-white-bg.json" -Raw | ConvertFrom-Json
$workflow.'6'.inputs.text = "running shoe product, white bg, studio lighting"

$body = @{ prompt = $workflow } | ConvertTo-Json -Depth 20
$r = Invoke-RestMethod -Uri 'http://127.0.0.1:8188/prompt' -Method POST -Body $body -ContentType 'application/json'
$promptId = $r.prompt_id

while ($true) {
    $h = Invoke-RestMethod "http://127.0.0.1:8188/history/$promptId"
    if ($h.$promptId) { break }
    Start-Sleep 1
}
```

## Antes de gerar — verificar

1. ComfyUI UP: `curl http://127.0.0.1:8188/` deve retornar 200
2. Modelo escolhido instalado em `${COMFYUI_HOME}/models/`
3. VRAM disponível: `curl http://127.0.0.1:8188/system_stats`

Se o ComfyUI estiver parado, iniciar a partir da pasta da instalação (`COMFYUI_HOME`):
```
python main.py --listen 127.0.0.1 --port 8188
```

## Output esperado

- Path do arquivo gerado em `${COMFYUI_HOME}/output/`
- Tempo de geração (segundos)
- Modelo usado + sampler + steps
- VRAM peak

Exemplo:
```
✅ Gerada: ${COMFYUI_HOME}/output/comfy_00042_.png
   Modelo: HiDream-I1 Full fp8
   Sampler: Euler, 28 steps
   Tempo: 18.4s | VRAM peak: 22.1 GB
```

## Tempo médio por modelo (RTX 5090, 1024x1024)

| Modelo | Steps | Tempo |
|--------|-------|-------|
| Flux Schnell | 4 | ~1.5s |
| SDXL | 25 | ~4s |
| SD 3.5 Large | 30 | ~7s |
| HiDream Fast | 4 | ~3s |
| HiDream Dev | 28 | ~12s |
| HiDream Full | 50 | ~22s |
| Wan 2.2 TI2V-5B (5s vídeo) | 50 | ~80s |
| Wan 2.2 T2V-A14B (5s vídeo) | 50 | ~180s |
| LTX-Video (5s vídeo) | 30 | ~25s |

## Custom nodes úteis

- **ComfyUI-Copilot** — descreve em natural language o que quer, ele monta workflow
- **WAS Node Suite** — 220 nodes para image processing
- **rgthree-comfy** — UI niceties (groups, mute)
- **ComfyUI-LivePortrait** — animação foto via vídeo guia

## Path workflows

Salvar workflows criados em: `${COMFYUI_HOME}/user/default/workflows/sua-marca/`

Compartilhar workflow gerado pelo ComfyUI (botão "Save" → "Workflow JSON").
