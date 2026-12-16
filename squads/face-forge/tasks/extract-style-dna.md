# Task: Extract Style DNA

> **Agente:** style-extractor (Iris)
> **Tipo:** Analysis (visual extraction)

## Objetivo

Analisar qualquer referência visual e extrair seu Style DNA — a essência visual abstrata que pode inspirar gerações originais.

## Pre-conditions

- Referência visual disponível (imagem, screenshot, URL)
- Formato de output desejado definido (retrato, capa, thumbnail)

## Input Types

| Tipo | Formato | Exemplo |
|------|---------|---------|
| Imagem local | PNG/JPG/WEBP | `./references/style-ref-01.png` |
| YouTube thumbnail | URL | `https://youtube.com/watch?v=...` |
| Figma export | PNG/SVG screenshot | Export de frame/componente |
| Website screenshot | PNG | Captura de tela de site/landing |

## Extraction Protocol

### Step 1: Receber e classificar referência

```
INPUT CLASSIFICATION
━━━━━━━━━━━━━━━━━━━━━━
Source: {image/youtube/figma/screenshot}
Resolution: {WxH}
Format target: {portrait/cover/thumbnail}
```

### Step 2: Análise de Paleta

Extrair cores dominantes usando decomposição visual:

```
PALETTE EXTRACTION
━━━━━━━━━━━━━━━━━━━━━━
Primary Colors (3-5):
  #XXXXXX (XX%) — {nome descritivo}
  #XXXXXX (XX%) — {nome descritivo}
  #XXXXXX (XX%) — {nome descritivo}

Secondary Colors (2-3):
  #XXXXXX — {nome descritivo}
  #XXXXXX — {nome descritivo}

Accent:
  #XXXXXX — {nome descritivo}

Temperature: {warm | neutral | cool}
Saturation: {low | medium | high | vibrant}
Contrast: {low | medium | high | extreme}
```

### Step 3: Análise de Composição

```
COMPOSITION ANALYSIS
━━━━━━━━━━━━━━━━━━━━━━
Layout: {centered | rule-of-thirds | golden-ratio | asymmetric}
Subject Position: {center | left-third | right-third}
Subject Scale: {XX}% of frame
Negative Space: {minimal | balanced | generous}
Depth: {flat | shallow | deep | layered}
Framing: {tight-crop | medium | wide | environmental}
```

### Step 4: Análise de Iluminação

```
LIGHTING ANALYSIS
━━━━━━━━━━━━━━━━━━━━━━
Style: {studio | natural | dramatic | cinematic | neon | golden-hour}
Direction: {front | side | back | rim | split}
Intensity: {soft | medium | hard | extreme}
Shadows: {minimal | natural | dramatic | noir}
Key-to-fill ratio: {low | medium | high}
```

### Step 5: Análise de Mood

```
MOOD ANALYSIS
━━━━━━━━━━━━━━━━━━━━━━
Primary Mood: {powerful | elegant | playful | serious | mysterious | energetic}
Energy: {calm | moderate | high | explosive}
Tone: {professional | casual | dramatic | luxurious | raw}
Era: {modern | retro | futuristic | timeless}
```

### Step 6: Typography Hints (se aplicável)

```
TYPOGRAPHY HINTS
━━━━━━━━━━━━━━━━━━━━━━
Style: {bold-sans | elegant-serif | handwritten | display}
Weight: {light | regular | bold | black}
Placement: {top | bottom | overlay | integrated}
Effect: {none | shadow | outline | glow}
```

### Step 7: Gerar Style DNA Profile

Consolidar todas as análises num Style DNA Profile completo.

### Step 8: Traduzir DNA em parâmetros de geração

```
PROMPT TRANSLATION
━━━━━━━━━━━━━━━━━━━━━━
Positive prompt additions:
  "{keywords extraídos do DNA para adicionar ao prompt}"

Negative prompt additions:
  "{keywords para evitar baseado no DNA}"

Sampling suggestions:
  CFG: {valor sugerido}
  Denoise: {valor sugerido}
  Style keywords: {lista de keywords de estilo}
```

## Combination Mode

Quando múltiplas referências são fornecidas:

1. Extrair Style DNA de cada referência individualmente
2. Comparar elementos lado a lado
3. Identificar o que é complementar vs conflitante
4. Resolver conflitos com base na preferência do usuário
5. Gerar DNA híbrido com proporções claras

```
HYBRID DNA PROFILE
━━━━━━━━━━━━━━━━━━━━━━
Sources:
  [1] thumbnail-youtube.png (40% weight)
  [2] figma-cover-design.png (35% weight)
  [3] reference-portrait.jpg (25% weight)

Combined Palette: {merge das 3 paletas}
Combined Composition: {from source [2] — melhor layout}
Combined Lighting: {from source [1] — mais impactante}
Combined Mood: {hybrid [1]+[3]}
```

## Post-conditions

- Style DNA Profile salvo e documentado
- Prompt keywords prontos para uso pelo Muse
- Originality validated (output deve ser INSPIRADO, não cópia)

## Originality Gate

**REGRA CRÍTICA:** O Style DNA deve ser abstrato o suficiente para que qualquer imagem gerada a partir dele seja ORIGINAL.

Checklist de originalidade:
- [ ] DNA contém apenas propriedades visuais abstratas (cores, mood, composição)
- [ ] Nenhum elemento específico da referência é copiado (logo, texto, pose exata)
- [ ] Prompt traduzido permite variação criativa
- [ ] Resultado final seria reconhecido como "estilo similar" mas não "cópia"
