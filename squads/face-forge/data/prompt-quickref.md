# Face Forge - Prompt Quick Reference (v3.0 — Cloud Native)

> Referencia rapida para montagem de prompts SCDS. Engine: Gemini (Nano Banana).

---

## SCDS — Structured Creative Direction System

Todo prompt segue a estrutura SCDS:

```
[SUBJECT]: Foco principal — quem/o que
[SETTING]: Ambiente, tempo, atmosfera
[STYLE]: Estilo visual, mood, estetica
[TECHNICAL]: Aspect ratio, resolucao, necessidades especiais
```

**Extensoes Face Forge:**
```
[FACE_CONTEXT]: Contexto facial (se referencia disponivel)
[IDENTITY_HINTS]: Dicas de identidade (tracos distintivos)
```

---

## CAPAS DE CURSO (Netflix Style)

**Engine:** Gemini Pro (gemini-3-pro-image) | 16:9 | 2K

### Backgrounds
| Nome | Prompt Fragment | Mood |
|------|-----------------|------|
| Explosao | `explosive energy burst, particle effects, debris flying` | Impacto |
| Gradiente Drama | `dramatic gradient background, cinematic lighting` | Premium |
| Cidade Noturna | `night cityscape, neon lights, cyberpunk atmosphere` | Tech |
| Tempestade | `stormy sky, lightning bolts, dramatic clouds` | Transformacao |
| Fumaca | `dramatic smoke effects, volumetric fog` | Misterio |
| Cosmos | `cosmic space background, nebula, stars` | Visao |

### Poses
| Nome | Prompt Fragment | Use Case |
|------|-----------------|----------|
| Heroi Frontal | `heroic frontal pose, confident stance, looking at camera` | Autoridade |
| Poder Lateral | `powerful side profile, dramatic angle, 3/4 view` | Determinacao |
| Mentor | `wise mentor pose, thoughtful expression, slight smile` | Guia |
| Visionario | `visionary pose, looking upward, inspired expression` | Futuro |

### SCDS Template Capa
```
[SUBJECT]: {sujeito}, {pose}
[SETTING]: {background}, {efeitos}
[STYLE]: {color_grade}, cinematic composition, dramatic atmosphere, 8K
[TECHNICAL]: 16:9, 2K, space for title text at top 25%
```

---

## THUMBNAILS YOUTUBE

**Engine:** Gemini Flash (gemini-2.5-flash-image) | 16:9 | 1K

### Expressoes (Alto CTR)
| Nome | Prompt Fragment | Emocao |
|------|-----------------|--------|
| Surpresa | `surprised expression, wide eyes, open mouth` | Curiosidade |
| Determinacao | `determined expression, focused eyes, slight frown` | Valor |
| Chocado | `shocked expression, jaw dropped, disbelief` | Revelacao |
| Confiante | `confident smirk, knowing look, one eyebrow raised` | Insider |

### SCDS Template Thumbnail
```
[SUBJECT]: {sujeito} with {expressao}, face fills 40-60% of frame
[SETTING]: {background_vibrante}, clean, non-competing
[STYLE]: vibrant colors, high contrast, YouTube thumbnail style, ultra sharp
[TECHNICAL]: 16:9, 1K, space for bold text on right/left third
```

---

## PORTRAITS

**Engine:** Gemini Pro (gemini-3-pro-image) | 1:1 ou 3:4 | 2K

### SCDS Template Portrait
```
[SUBJECT]: professional portrait of {sujeito}, {estilo}
[SETTING]: {background}, {lighting}
[STYLE]: {retouching_level}, sharp focus, professional photography
[TECHNICAL]: 1:1, 2K
[FACE_CONTEXT]: {referencia facial se disponivel}
```

---

## NEGATIVE PROMPTS

### Universal
```
blurry, low quality, deformed, watermark, text, logo, signature,
jpeg artifacts, pixelated, oversaturated, underexposed
```

### Face-Aware
```
deformed face, extra fingers, mutated hands, poorly drawn face,
extra limbs, disfigured, ugly, bad anatomy, extra eyes,
uncanny valley, dead eyes, cross-eyed
```

### Portrait-Specific
```
busy background, cluttered, multiple people, bad crop,
harsh shadows on face, red eyes
```

### Cover-Specific
```
plain white background, boring composition, low contrast,
no drama, cheap looking, centered composition
```

### Thumbnail-Specific
```
muted colors, low contrast, small face, too much negative space,
boring expression, no energy
```

### Video-Specific
```
flickering, jittery, inconsistent lighting, morphing face,
temporal artifacts, frozen frames
```

---

## ENGINE REFERENCE

| Engine | Model | Best For | Cost | Aspect Ratios |
|--------|-------|----------|------|---------------|
| **Gemini Flash** | gemini-2.5-flash-image | Thumbnails, batch, exploration (1K only) | ~$0.04 | 1:1, 16:9, 9:16, etc |
| **Gemini Pro** | gemini-3-pro-image | Portraits, covers, final delivery | ~$0.13 | 1:1, 16:9, 9:16, etc |
| **Grok Imagine** | grok-imagine-video-1.5 | Text-to-video (5-10s) | ~$0.08/s | 16:9, 9:16 |
| **Kling O1** | fal-ai/kling-video/o1/image-to-video | Animate image to video | ~$0.11/s | same as the image |

### Provider Priority
```
Gemini Native (GEMINI_API_KEY) → OpenRouter (OPENROUTER_API_KEY)
```

### Resolution Guide
- **1K**: Exploration, drafts (cheapest)
- **2K**: Standard quality (recommended)
- **4K**: Final delivery only (most expensive)

---

## PIPELINE COSTS (100% Cloud)

| Formato | Engine | Face Swap | Total | Tempo |
|---------|--------|-----------|-------|-------|
| **Capa Netflix** | Gemini Pro ($0.13) | PiAPI ($0.02) | **$0.15** | ~10s |
| **Thumbnail YouTube** | Gemini Flash ($0.04) | PiAPI ($0.02) | **$0.06** | ~5s |
| **Portrait** | Gemini Pro ($0.13) | PiAPI ($0.02) | **$0.15** | ~10s |
| **Video 5s** | Grok Imagine ($0.40) | — | **$0.40** | alguns minutos |
| **Animation 5s** | Gemini + Kling ($0.69) | — | **$0.69** | alguns minutos |

Precos de 16/12/2026. A API do Gemini nao tem nivel gratuito para imagem.

### Batch Estimates
| Quantidade | Capas | Thumbs | Portraits |
|------------|-------|--------|-----------|
| 10 imagens | $1.50 | $0.60 | $1.50 |
| 50 imagens | $7.50 | $3.00 | $7.50 |

### Environment Variables
```bash
# Required
GEMINI_API_KEY=       # Gemini Native (images)

# Optional
XAI_API_KEY=          # Grok Imagine (video)
FAL_KEY=              # Kling O1 (animation) + upscale/bg removal
PIAPI_API_KEY=        # Face swap
OPENROUTER_API_KEY=   # Gemini fallback
```

---

## WORKFLOW RESUMIDO

```
1. INTAKE → formato (imagem/video), rosto, estilo
2. SCDS PROMPT → Muse estrutura [SUBJECT][SETTING][STYLE][TECHNICAL]
3. GENERATE → Muse executa via Gemini/Grok/Kling
4. FACE SWAP → PiAPI (se necessario)
5. QA → Lens valida (image ou video criteria)
6. DELIVER → entregar ou PRIO (refinar)
```

---

*Catalogo v3.0 — Face Forge Squad (100% Cloud — Gemini + Grok Imagine + Kling)*
