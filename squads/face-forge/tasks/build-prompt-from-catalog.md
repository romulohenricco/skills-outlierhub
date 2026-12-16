# Task: Build Prompt from Catalog

## Metadata
```yaml
id: build-prompt-from-catalog
agent: prompt-artist
version: 2.0.0
category: generation
```

## Purpose
Construir prompts SCDS otimizados combinando componentes do catalogo para geracao via Gemini.

## Input
```yaml
output_type: capa_curso | thumbnail_youtube | portrait
subject: string  # Descricao do sujeito
style_preference: string  # Opcional: preferencias especificas
engine: gemini_pro | gemini_flash  # Engine alvo
```

## Execution Steps

### 1. Load Catalog
```bash
# Ler catalogo completo
cat squads/face-forge/data/component-catalog.yaml
```

### 2. Select Components Based on Output Type

#### Para `capa_curso`:
- [ ] Selecionar background apropriado ao mood desejado
- [ ] Escolher pose que transmita a mensagem
- [ ] Definir lighting que complemente o background
- [ ] Aplicar color grade consistente
- [ ] Adicionar effects se necessario

#### Para `thumbnail_youtube`:
- [ ] Escolher background de alto contraste
- [ ] Selecionar expressao de alto CTR
- [ ] Definir composicao (rule of thirds, central, etc.)
- [ ] Aplicar contrast booster

#### Para `portrait`:
- [ ] Definir estilo (corporate, lifestyle, editorial, etc.)
- [ ] Escolher angulo de camera
- [ ] Definir nivel de retouching
- [ ] Configurar lighting e background

### 3. Assemble SCDS Prompt

Use a estrutura SCDS do prompt-quickref.md:

**Capa Netflix:**
```
[SUBJECT]: {subject}, {pose}
[SETTING]: {background}, {effects}
[STYLE]: {color_grade}, cinematic composition, dramatic atmosphere, 8K
[TECHNICAL]: 16:9, 2K, space for title text at top 25%
```

**Thumbnail YouTube:**
```
[SUBJECT]: {subject} with {expression}, face fills 40-60% of frame
[SETTING]: {background_vibrante}, clean, non-competing
[STYLE]: vibrant colors, high contrast, YouTube thumbnail style, ultra sharp
[TECHNICAL]: 16:9, 1K, space for bold text on right/left third
```

**Portrait:**
```
[SUBJECT]: professional portrait of {subject}, {style}
[SETTING]: {background}, {lighting}
[STYLE]: {retouching_level}, sharp focus, professional photography
[TECHNICAL]: 1:1, 2K
```

### 4. Apply Engine-Specific Optimization

#### Gemini Pro (gemini-3-pro-image)
- Melhor para: portraits, covers, final delivery
- Otimizar: detalhes faciais, iluminacao complexa
- Custo: ~$0.13/img

#### Gemini Flash (gemini-2.5-flash-image)
- Melhor para: thumbnails, exploration, batch
- Otimizar: cores vibrantes, alto contraste
- Custo: ~$0.04/img

### 5. Add Negative Prompt

Incluir negative prompt apropriado do prompt-quickref.md:
- Universal + face-aware (sempre)
- portrait_specific, cover_specific, ou thumbnail_specific (por formato)

## Output Format
```yaml
prompt:
  scds:
    subject: "..."
    setting: "..."
    style: "..."
    technical: "..."
  positive: "..."  # SCDS compilado em prompt unico
  negative: "..."
engine:
  model: "gemini-3-pro-image" | "gemini-2.5-flash-image"
  aspect_ratio: "16:9" | "1:1" | "3:4"
  resolution: "2K"   # "1K" com gemini-2.5-flash-image
components_used:
  background: "nome_do_componente"
  pose: "nome_do_componente"
  lighting: "nome_do_componente"
  color_grade: "nome_do_componente"
  effects: []
```

## Example Output

```yaml
prompt:
  scds:
    subject: "confident tech entrepreneur in dark suit, heroic frontal pose looking at camera with determined expression"
    setting: "explosive energy burst background with particle effects and debris flying"
    style: "teal and orange color grading, cinematic composition, dramatic atmosphere, 8K"
    technical: "16:9, 2K, space for title text at top 25%"
  positive: |
    confident tech entrepreneur in dark suit, heroic frontal pose
    looking at camera with determined expression, explosive energy
    burst background with particle effects and debris flying,
    blue rim lighting with edge glow and cinematic backlight,
    teal and orange color grading hollywood blockbuster style,
    floating particles and lens flares, cinematic composition,
    8K, ultra detailed, professional photography, dramatic atmosphere
  negative: |
    blurry, low quality, deformed, watermark, text, logo,
    deformed face, extra fingers, bad anatomy, dead eyes,
    plain white background, boring composition, low contrast
engine:
  model: "gemini-3-pro-image"
  aspect_ratio: "16:9"
  resolution: "2K"
components_used:
  background: explosao
  pose: heroi_frontal
  lighting: rim_light_azul
  color_grade: teal_orange
  effects: [particulas, reflexos]
```

## Tips

1. **Consistencia visual**: Background, lighting e color grade devem ser harmonicos
2. **Menos e mais**: Nao sobrecarregue o prompt com muitos efeitos
3. **Ordem importa**: Coloque elementos mais importantes primeiro no [SUBJECT]
4. **Iteracao**: Use PRIO framework para refinar (analyze -> isolate -> variate -> select)
