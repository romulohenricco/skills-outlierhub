---
name: vid-photo-anim
description: Anima foto/retrato estática usando LivePortrait com vídeo driver — sincroniza expressão, lip-sync e movimento de cabeça do driver pra source. Diferente de Wan I2V (movimento livre baseado em prompt), LivePortrait é controle explícito por driver. Use quando o usuário pedir animar foto com vídeo guia, lip-sync, mascot falando texto pré-gravado, retrato com movimento específico.
---

# 🎭 SKILL: Video Photo Animation (LivePortrait)

> **Requisitos:** ComfyUI rodando em `http://127.0.0.1:8188`, a variável `COMFYUI_HOME` apontando para a pasta da
> instalação, os modelos citados já baixados e os seus próprios workflows em JSON. Este repositório não traz modelos nem
> workflows prontos. Tempos e uso de VRAM são referência de quem escreveu a receita, não medições desta publicação.
>
> **Licença do modelo:** cada modelo tem a sua; confira se permite uso comercial antes de publicar o resultado.
>
> **Rosto ou voz de pessoa real:** só a sua ou de quem autorizou por escrito este uso. Não serve para simular fala, ato ou
> endosso de ninguém.

## Objetivo

Animar uma **foto estática** (retrato/mascote/personagem) usando um **vídeo driver** que dita expressão facial, lip-sync, e movimento de cabeça. Output: vídeo onde o sujeito da foto reproduz EXATAMENTE o movimento do driver, mas com sua aparência.

## Quando usar

- **Mascote falando texto pré-gravado** (gravar áudio + driver de você falando → mascot reproduz)
- **Retrato histórico animado** (animar foto antiga com expressões)
- **Avatar consistente em vários takes** — driver garante consistência de movimento entre clipes
- **Lip-sync controlado** — quando o áudio já existe e precisa boca certa

## Quando NÃO usar

- Vídeo gerado do zero por prompt → `vid-text2video` (Wan 2.2 T2V)
- Animar foto com movimento livre (não controlado) → `vid-image2video` (Wan 2.2 I2V)
- Texto pra vídeo sem foto → `vid-talking-head` com Wan 2.2 S2V
- Vídeo curto qualquer → `vid-fast` (LTX)

## Modelo

| Componente | Valor |
|------------|-------|
| Modelo | LivePortrait (5 partes) |
| Path | `${COMFYUI_HOME}/models/liveportrait/` |
| Custom node | `ComfyUI-LivePortrait` (instalar via Manager) |
| VRAM | ~6 GB (leve!) |
| FPS output | match do driver (geralmente 30fps) |
| Resolução | 512×512 ou 1024×1024 (depende model variant) |

## Componentes (5 partes do modelo)

| Arquivo | Função |
|---------|--------|
| `appearance_feature_extractor.pth` | Extrai features visuais da foto source |
| `motion_extractor.pth` | Extrai motion features do driver video |
| `warping_module.pth` | Warp da source baseado em motion |
| `spade_generator.pth` | Gera frames finais |
| `stitching_retargeting_module.pth` | Smooth frame-to-frame stitching |

## Workflow ComfyUI

Workflow base: `${COMFYUI_HOME}/user/default/workflows/liveportrait-animate.json`

Nodes essenciais:
```
LoadImage (source) → foto estática 512×512 ou mais
LoadVideo (driver) → vídeo .mp4 com pessoa fazendo expressões/falando
LivePortraitProcessor (Kijai's node)
    inputs: source_image, driver_video
    outputs: animated_frames
VideoCombine → fps=30, format=mp4, codec=h264
```

## Procedimento

### Modo 1 — Foto + driver vídeo (controle total)

1. **Source**: foto frontal do mascot/personagem (resolução ≥512×512, rosto centralizado, fundo simples)
2. **Driver**: gravar vídeo seu (webcam) fazendo as expressões/falando o texto — duração = duração output
3. **Settings** no node LivePortrait:
   - `crop_factor`: 1.2-1.5 (quanto da face usar)
   - `lip_zero`: false (deixar lip-sync ativo)
   - `eye_retargeting`: true (sincroniza olhos)
4. **Render** — ~30s pra 5s de vídeo na RTX 5090

### Modo 2 — Foto + driver áudio (lip-sync de áudio puro)

LivePortrait clássico precisa vídeo driver. Pra lip-sync de áudio puro, **combinar com Wan 2.2 S2V**:
1. Use `vid-talking-head` com Wan 2.2 S2V (audio → video direto)
2. Ou gere driver video sintético de "alguém falando" via outro modelo, então use aqui

## Templates de uso

### Mascote narrando texto

```
1. Pegar foto frontal do mascot (${COMFYUI_HOME}/input/mascote-frontal.png)
2. Gravar driver: você lendo o texto numa webcam (5-15s)
3. Workflow LivePortrait → output mascot reproduzindo movimento
4. Combinar com áudio TTS via ffmpeg:
   ffmpeg -i mascot_anim.mp4 -i texto_tts.mp3 -c:v copy -c:a aac out.mp4
```

### Multi-take consistency

Pra 3 clipes do mesmo mascot com expressões diferentes:
1. Source: mesma foto pra todos
2. Drivers: 3 vídeos diferentes (sorrindo / sério / falando)
3. Renderizar todos → consistência visual GARANTIDA (sempre a mesma source)

## Tempo estimado

| Driver duração | Render time RTX 5090 |
|----------------|---------------------|
| 5s | ~30s |
| 10s | ~1min |
| 30s | ~3min |
| 60s | ~6min |

LivePortrait é dos modelos vídeo MAIS RÁPIDOS — 1:1 ou melhor que real-time.

## Output esperado

```
=== LIVEPORTRAIT ANIMATION ===

Source:     mascote-frontal.png (512×512)
Driver:     test_driver_5s.mp4 (5.2s @ 30fps)
Frames:     156
Tempo gen:  31.2s
VRAM peak:  5.8 GB
Saída:      ${COMFYUI_HOME}/output/liveportrait_00009_.mp4

Próx passo: combinar com áudio TTS via ffmpeg
```

## Limitações

- **Source precisa rosto frontal claro** — perfil/3⁄4 dá artefacts
- **Driver e source devem ter aspect ratio similar** — distorce se muito diferente
- **Não funciona com cartoon stylized extremo** — modelo treinado em rostos reais
- **Mãos/corpo não animam** — só face/cabeça/ombros próximos

## Combinação com outras skills

| Pipeline | Stack |
|----------|-------|
| Mascote falando texto | `/img-character` (cria mascot) → record driver → `/vid-photo-anim` → ffmpeg+TTS |
| Avatar realista falando | `/img-realism` → driver → `/vid-photo-anim` |
| Conteúdo educativo personagem fixo | `/img-character` (mesmo personagem) + N drivers + render batch |
| Talking head pure de áudio | usar `/vid-talking-head` em vez deste |
