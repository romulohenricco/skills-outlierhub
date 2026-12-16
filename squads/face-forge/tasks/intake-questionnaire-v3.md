# Task: Intake Questionnaire V3 (Cloud Native)

## Metadata
```yaml
id: intake-questionnaire-v3
agent: forge-lead
version: 4.0.0
category: intake
elicit: true
```

## Purpose
Coletar informacoes para o pipeline completo 100% cloud (Gemini + Grok Imagine + Kling + PiAPI).

## Questions

### Q1: Fonte do Rosto (OBRIGATORIO)
```yaml
question: "Como voce vai fornecer o rosto?"
options:
  - id: image
    label: "📷 Tenho uma imagem"
    action: "Upload da imagem"
    confirm: "É o seu rosto ou de alguém que autorizou por escrito este uso? (sim/não)"
    if_no: "Seguir sem rosto identificável"

  - id: no_face
    label: "🎨 Sem rosto (so cena)"
    action: "Pular face swap"
```

### Q2: Tipo de Output (OBRIGATORIO)
```yaml
question: "O que voce precisa?"
options:
  - id: image
    label: "🖼️ Imagem"
    sub_question: "Qual formato?"
    sub_options:
      - id: capa_curso
        label: "🎬 Capa Netflix/Curso"
        resolution: "16:9, 2K"
        engine: "Gemini Pro"
        base_cost: "$0.13"

      - id: thumbnail_youtube
        label: "📺 Thumbnail YouTube"
        resolution: "16:9, 1K"
        engine: "Gemini Flash"
        base_cost: "$0.04"

      - id: portrait
        label: "👤 Portrait"
        resolution: "1:1 ou 3:4, 2K"
        engine: "Gemini Pro"
        base_cost: "$0.13"

  - id: video
    label: "🎬 Video"
    sub_question: "Que tipo de video?"
    sub_options:
      - id: text_to_video
        label: "📝 Text-to-Video (criar do zero)"
        engine: "Grok Imagine (xAI)"
        duration: "5-10s"
        base_cost: "$0.40-0.80"
        requires: "XAI_API_KEY"

      - id: animate_image
        label: "🖼️→🎬 Animar imagem existente"
        engine: "Kling O1 (fal.ai)"
        duration: "3-5s"
        base_cost: "$0.34-0.56"
        requires: "FAL_KEY"
        note: "Pipeline: Gemini gera imagem → Kling anima"
```

### Q3: Estilo Visual
```yaml
question: "Como definir o estilo?"
options:
  - id: preset
    label: "🎨 Preset do catalogo"
    sub_options:
      portrait: [corporate, cinematic, editorial]
      netflix_cover: [dark_dramatic, premium_course, hero_shot]
      youtube_thumbnail: [high_contrast, reaction_face, authority]
      video_scene: [dramatic_intro, energy_reveal]

  - id: catalog_ref
    label: "📁 Referencia de catalogo existente"
    sub_options:
      - estilo_fogo: "fire backlight, epico"
      - estilo_teal: "teal bilateral, tech premium"

  - id: style_dna
    label: "👁️ Extrair Style DNA (Iris analisa referencia)"

  - id: custom
    label: "✏️ Descrever manualmente"
```

### Q4: Operacoes de Edicao (multi-select, so para imagens)
```yaml
question: "Quais edicoes aplicar apos gerar?"
condition: "output_type == 'image'"
multi_select: true
options:
  - id: none
    label: "Nenhuma (so geracao)"
    cost: "$0"

  - id: edit
    label: "✏️ Editar via prompt (Gemini)"
    cost: "+$0.13"

  - id: upscale
    label: "⬆️ Upscale para 4K"
    cost: "+$0.08-0.24"

  - id: background_removal
    label: "🗑️ Remover fundo"
    cost: "+$0.02"
    requires: "FAL_KEY"
```

### Q5: Face Swap
```yaml
question: "Configurar face swap?"
condition: "face_required == true AND output_type == 'image'"
options:
  - id: single
    label: "👤 Single face"
    api: "PiAPI"
    cost: "$0.02"

  - id: multi
    label: "👥 Multi-face"
    api: "PiAPI"
    cost: "$0.015"
```

### Q6: Quantidade
```yaml
question: "Quantas imagens/videos gerar?"
type: number
default: 1
max: 50
show_cost_estimate: true
```

## Summary Output
```yaml
intake_summary:
  face:
    source: image | no_face
    image_path: string | null

  output:
    type: image | video
    format: capa_curso | thumbnail_youtube | portrait | text_to_video | animate_image
    engine: string
    resolution: string

  style:
    method: preset | catalog_ref | style_dna | custom
    preset_id: string | null
    catalog_pattern: string | null
    custom_prompt: string | null

  editing_operations:
    - type: string
      params: object

  face_swap:
    enabled: boolean
    mode: single | multi

  quantity: number

  cost_estimate:
    generation: number
    editing: number
    face_swap: number
    total: number
```

## Cost Calculator
```yaml
# precos de 16/12/2026, em US$
generation_costs:
  capa_curso: 0.13          # Gemini Pro 2K
  thumbnail_youtube: 0.04   # Gemini Flash 1K
  portrait: 0.13            # Gemini Pro 2K
  text_to_video_5s: 0.40    # Grok Imagine
  text_to_video_10s: 0.80   # Grok Imagine
  animate_image_3s: 0.34    # Kling O1
  animate_image_5s: 0.56    # Kling O1

editing_costs:
  edit_gemini: 0.13
  upscale_4k: 0.24          # Gemini re-gen
  upscale_fal: 0.08         # fal.ai Topaz
  background_removal: 0.02

face_swap_costs:
  single: 0.02
  multi: 0.015
```

## Example Intakes

### Capa Netflix Simples
```yaml
format: capa_curso → Gemini Pro $0.13 + PiAPI $0.02 = $0.15
```

### Thumbnail YouTube x3
```yaml
format: thumbnail_youtube x3 → Gemini Flash $0.04 x3 + PiAPI $0.02 x3 = $0.18
```

### Video Animado (Pipeline Hibrido)
```yaml
format: animate_image → Gemini Pro $0.13 (gera PNG) + Kling $0.56 (anima) = $0.69
```

### Video Text-to-Video
```yaml
format: text_to_video_5s → Grok Imagine $0.40
```
