# Task: Extract Figma Style

> **Agente:** style-extractor (Iris)
> **Tipo:** Extraction (Figma design analysis)

## Objetivo

Extrair elementos visuais de designs criados no Figma e traduzir em Style DNA para inspirar gerações de imagens originais. Baseado no workflow de extração do design-system squad, adaptado para o contexto de geração de imagens.

## Pre-conditions

- Screenshot ou export do design Figma disponível (PNG/SVG)
- OU URL de arquivo Figma público (via embed)
- Formato de output target definido

## Input Methods

### Method 1: Screenshot/Export (Recomendado)
- Export direto de frames do Figma como PNG
- Captura de tela de componentes específicos
- Melhor controle sobre o que é analisado

### Method 2: Figma URL (Público)
- Frame embeddable via URL pública
- Captura automática via Playwright (se disponível)

## Extraction Protocol

### Step 1: Receber Input

```
FIGMA INPUT
━━━━━━━━━━━━━━━━━━━━━━
Source: {screenshot | figma_url}
File: {path ou URL}
Target Format: {portrait | cover | thumbnail}
Focus Area: {full-frame | component | section}
```

### Step 2: Design Token Extraction

Analisar o design Figma e extrair tokens visuais:

```
DESIGN TOKENS
━━━━━━━━━━━━━━━━━━━━━━
COLORS:
  Background: {hex} — {nome}
  Primary Text: {hex} — {nome}
  Secondary Text: {hex} — {nome}
  Accent: {hex} — {nome}
  Surface/Card: {hex} — {nome}
  Gradients: {tipo e cores}

TYPOGRAPHY:
  Headings: {família, peso, tamanho}
  Body: {família, peso, tamanho}
  Accent/Display: {família, peso, tamanho}
  Style: {clean-modern | editorial | bold-impact | elegant}

SPACING & LAYOUT:
  Grid: {type, columns, gutter}
  Padding: {tight | comfortable | generous}
  Density: {compact | normal | spacious}

EFFECTS:
  Shadows: {none | subtle | medium | dramatic}
  Borders: {none | thin | medium | bold}
  Blur: {none | subtle | glass-morphism}
  Overlays: {none | gradient | solid | texture}
```

### Step 3: Visual Pattern Analysis

Identificar padrões visuais que se traduzem em geração de imagens:

```
VISUAL PATTERNS
━━━━━━━━━━━━━━━━━━━━━━
Overall Aesthetic:
  Style: {minimalist | bold | luxurious | playful | corporate | editorial}
  Era: {modern | retro | futuristic | timeless}
  Market Position: {premium | professional | casual | underground}

Photo Treatment (se presente no design):
  Filter: {none | warm | cool | desaturated | high-contrast}
  Crop Style: {tight | medium | wide | circular | masked}
  Overlay: {none | gradient | color-wash | duotone}

Compositional Rules:
  Hierarchy: {clear | subtle | flat}
  Balance: {symmetric | asymmetric | dynamic}
  White Space: {minimal | balanced | generous}
```

### Step 4: Traduzir para Style DNA

Mapear tokens e padrões do Figma para o schema de Style DNA:

```
FIGMA → STYLE DNA TRANSLATION
━━━━━━━━━━━━━━━━━━━━━━

Figma Colors → DNA Palette
  Background + Text → Temperature & Contrast
  Accent + Gradients → Saturation & Accent color

Figma Typography → DNA Typography Hints
  Font family + weight → Style & Weight
  Layout position → Placement

Figma Layout → DNA Composition
  Grid + Spacing → Layout type & Negative space
  Hierarchy → Subject position & Scale

Figma Effects → DNA Lighting & Mood
  Shadows + Overlays → Lighting intensity & Shadows
  Overall aesthetic → Primary mood & Tone
```

### Step 5: Gerar Style DNA Profile

Produzir Style DNA Profile completo no formato padrão (ver extract-style-dna.md).

### Step 6: Gerar Relatório

```
📐 FIGMA STYLE EXTRACTION REPORT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Source: {figma_file/screenshot}
Design: "{nome do design/frame}"
Extracted: {timestamp}

DESIGN TOKENS EXTRACTED:
  Colors: {N} tokens
  Typography: {N} styles
  Effects: {N} patterns

STYLE DNA TRANSLATION:
  Palette: {resumo}
  Composition: {resumo}
  Lighting: {resumo}
  Mood: {resumo}

PROMPT KEYWORDS:
  Positive: "{keywords}"
  Negative: "{keywords}"

ORIGINALITY NOTES:
  O design Figma serve como referência de ESTILO VISUAL.
  A imagem gerada terá composição e conteúdo próprios.
  Elementos de marca (logos, texto específico) são EXCLUÍDOS.

Status: ✅ Ready for Muse
```

## Design System Integration

Se o design pertence a um Design System documentado:

1. Verificar se há tokens já documentados (evitar re-extração)
2. Priorizar tokens oficiais sobre tokens inferidos
3. Manter consistência com o DS se o output for para a mesma marca

## Limitations

- **NÃO** extrai código ou implementação técnica
- **NÃO** clona layouts pixel-a-pixel
- **NÃO** reproduz elementos de marca protegidos
- **FOCO** é exclusivamente na essência visual para geração de imagens

## Post-conditions

- Design tokens extraídos e documentados
- Style DNA Profile gerado
- Prompt keywords prontos para Muse
- Relatório de extração salvo
