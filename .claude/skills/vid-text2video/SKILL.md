---
name: vid-text2video
description: Geração de vídeo qualidade máxima a partir só de prompt textual usando Wan 2.2 T2V-A14B (MoE, ativa 28GB) no ComfyUI. Melhor modelo open-source de text-to-video atualmente. Use quando o usuário pedir vídeo de qualidade final, T2V (text to video), produção de cliente, hero video, ou priorizar qualidade sobre velocidade.
---

# 🎬 SKILL: Video Text-to-Video (Wan 2.2 T2V-A14B)

> **Requisitos:** ComfyUI rodando em `http://127.0.0.1:8188`, a variável `COMFYUI_HOME` apontando para a pasta da
> instalação, os modelos citados já baixados e os seus próprios workflows em JSON. Este repositório não traz modelos nem
> workflows prontos. Tempos e uso de VRAM são referência de quem escreveu a receita, não medições desta publicação.
>
> **Licença do modelo:** cada modelo tem a sua; confira se permite uso comercial antes de publicar o resultado.

## Objetivo

Gerar vídeo **5-10 segundos** em **720p ou 1080p** com **qualidade máxima open-source atual** usando Wan 2.2 T2V-A14B (MoE 14B, ativa 28GB por inference). Mais lento que LTX (`vid-fast`) e Mochi (`vid-shortform`), mas qualidade superior.

## Quando usar

- **Hero video** pra landing page, campanha, lançamento
- **Conteúdo final** que vai pro cliente — qualidade > velocidade
- **Composições complexas** — múltiplos sujeitos, câmera move, lighting consistente
- **Antes de comprometer cloud APIs** (Runway/Veo custam $$ por geração)

## Quando NÃO usar

- Iteração rápida de prompts → `vid-fast` (LTX, 50s vs 8min)
- Animar foto/imagem específica → `vid-image2video` (Wan 2.2 I2V mantém o sujeito)
- Avatar falando lip-sync → `vid-talking-head` (Wan 2.2 S2V + LivePortrait)
- 9:16 vertical otimizado → `vid-shortform` (Mochi/Wan2GP)

## Modelo

| Componente | Valor |
|------------|-------|
| Modelo | Wan 2.2 T2V-A14B (MoE) |
| Path | `${COMFYUI_HOME}/models/diffusion_models/wan22/T2V-A14B/` |
| Tamanho disco | 117.5 GB |
| VRAM peak | ~28 GB ativos (MoE) |
| Resolução | 720p nativo, 1080p via upscale |
| Duração max | 81 frames (5s a 16fps; 8s a 10fps) |
| FPS nativo | 16fps |

## Workflow ComfyUI

Workflow base: `${COMFYUI_HOME}/user/default/workflows/wan22-t2v-a14b.json`

Nodes essenciais:
```
WanDiffusionModelLoader → T2V-A14B (MoE)
T5XXLLoader → t5xxl_fp16.safetensors
T5TextEncode (pos/neg) → prompt + negative
WanEmptyLatentVideo → width=1280, height=720, frames=81, fps=16
KSampler → steps=50, cfg=6.0, sampler=uni_pc, denoise=1.0
WanVAEDecode → wan_vae.safetensors
SaveAnimatedMP4 → codec=h264, crf=18, fps=16
```

## Procedimento

1. **Validar ComfyUI + VRAM**: `curl http://127.0.0.1:8188 → 200` e `nvidia-smi` confirmar ≥28 GB free
2. **Parar Ollama modelos** se VRAM apertada: `curl -X POST http://127.0.0.1:11434/api/generate -d '{"model":"X","keep_alive":0}'` pra cada modelo carregado
3. **Carregar workflow base** Wan 2.2 T2V
4. **Substituir prompt** no T5TextEncode (positive) — Wan responde bem a prompts longos/detalhados
5. **Ajustar duração**: frames = `min(target_seconds * 16, 81)`
6. **POST /prompt** → polling `/history/{prompt_id}` a cada 30s
7. **Output** em `${COMFYUI_HOME}/output/wan22_t2v_*.mp4`

## Prompt structure (recomendado pelo paper Wan)

```
[shot type] [subject] [action] [environment], [lighting], [camera movement], [style/quality]
```

Exemplos:
```
Wide shot, a golden retriever running through a sunlit meadow,
late afternoon golden hour lighting, slow camera dolly forward,
cinematic, 35mm film grain, 8k quality
```

```
Close-up product shot, a wireless headphone rotating slowly on a marble pedestal,
studio lighting with key from upper left, shallow depth of field,
clean white background, premium commercial style
```

## Tempo estimado

| Resolução | Frames | Steps | Tempo |
|-----------|--------|-------|-------|
| 720p (1280×720) | 81 (5s) | 50 | ~6-8min |
| 720p (1280×720) | 81 (5s) | 30 | ~4-5min |
| 1080p via upscale | — | +SUPIR | +3-5min |

## Output esperado

```
=== WAN 2.2 T2V GENERATION ===

Prompt:     "{prompt resumido}"
Resolução:  1280×720
Duração:    5s (81 frames @ 16fps)
Steps:      50
CFG:        6.0
Tempo gen:  6m 42s
VRAM peak:  27.4 GB
Saída:      ${COMFYUI_HOME}/output/wan22_t2v_00023_.mp4
URL:        http://127.0.0.1:8188/view?filename=wan22_t2v_00023_.mp4
```

## Otimizações

- **VRAM tight**: usar T2V dense 5B (TI2V-5B, 29 GB total) em vez do A14B se 28 GB livre é desafio
- **Velocidade**: steps 30 (-30% tempo) sacrifica pouco quality, steps 20 começa a degradar
- **Qualidade max**: steps 60 + cfg 7.0 + 1080p direto (mas precisa 30+ GB VRAM)

## Notas

- Wan 2.2 entende PT-BR razoavelmente, mas EN funciona melhor — traduzir prompt antes
- Negativos importantes: `"static, motionless, distorted, low quality, watermark, text"`
- Pra produção em batch, criar fila de prompts no ComfyUI (queue size 5+)
- Quando aspect 9:16 quiser qualidade max em vez de Mochi → forçar `width=720, height=1280` aqui (não nativo do modelo, mas funciona com qualidade boa)
