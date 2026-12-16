# Task: Extract Figma Deep (3-Tier)

> **Agente:** style-extractor (Iris)
> **Padrão:** 3-Tier Token Architecture
> **Output:** `catalogs/{projeto}/` — 4 arquivos catalogados
> **Checklist:** `figma-extraction-certification.md`

---

## Objetivo

Extração profunda e certificada de um arquivo Figma, produzindo um catálogo de 4 artefatos que permitem replicação fiel, uso como referência criativa e geração de imagens com DNA visual preciso. Segue a arquitetura 3-Tier.

---

## Inputs

```yaml
inputs:
  figma_url: ""                    # URL completa do arquivo Figma
  project_name: ""                 # Nome do projeto para organizar o catálogo
  target_frames: []                # Node IDs ou nomes dos frames a analisar ([] = todos)
  target_format: ""                # Formato primary de output (9:16 | 16:9 | 1:1 | any)
  extraction_focus: "full"         # full | colors-only | composition-only | typography-only
```

---

## Pipeline de Extração

### FASE 0: Setup e Identificação do Tier

```
DETECTAR disponibilidade do Figma MCP
  ├── mcp__figma__ disponível? → TIER 1 (API)
  ├── URL pública + Playwright? → TIER 2 (Screenshot)
  └── Nenhum? → TIER 3 (Manual com user input)

CRIAR pasta: catalogs/{project_name}/
INICIAR: figma-extraction-certification.md para este projeto
```

---

### FASE 1: TIER 1 — Foundation Tokens (PRIMITIVOS)

*Extrair valores absolutos sem semântica — a "matéria-prima" do estilo.*

#### 1A: Color Primitives

**TIER 1 (Figma API):**
```
mcp__figma__get_file_nodes → extrair todas as fills e strokes
→ Mapear: backgrounds, primários, accents, textos, gradientes
→ Resultado: valores hex exatos + opacidades + blend modes
```

**TIER 2 (Screenshot):**
```
playwright__screenshot → capturar frame em alta resolução
→ Análise visual: identificar zonas de cor por área
→ Estimativa: hex aproximado marcado com "~"
→ Temperatura e saturação: classificação visual
```

**Output no catalog:**
```yaml
color_primitives:
  backgrounds:
    base: "#050508"           # Tier1: exato | Tier2: ~hex
    elevated: "#0A0A12"
    card: "#111118"
  primary_family: { ... }
  accent_cold: { ... }
  accent_warm: { ... }
  text: { ... }
  gradients: [ ... ]
```

#### 1B: Typography Primitives

**TIER 1:** `mcp__figma__get_file_styles → text styles → family, weight, size, tracking, line-height`

**TIER 2:** Análise visual — identificar fonte por forma das letras, peso pela espessura visual

```yaml
typography_primitives:
  families:
    primary: "Inter"
    display: "Bebas Neue"
  weights_used: [300, 700, 900]
  sizes:
    display: "48px"
    h1: "32px"
    label: "12px"
  tracking:
    label: "0.15em"
    display: "-0.02em"
```

#### 1C: Spacing & Layout Primitives

**TIER 1:** `mcp__figma__get_file_nodes → width, height, padding, gap, x, y de cada frame`

**TIER 2:** Medir proporções relativas na screenshot

```yaml
spacing_primitives:
  frame_dimensions: { width: 1080, height: 1920 }
  aspect_ratio: "9:16"
  text_zone_top_pct: 10       # % do topo reservado para texto
  text_zone_bottom_pct: 12    # % do rodapé reservado para texto
  subject_position:
    vertical_center_pct: 35   # rosto em ~35% da altura
    horizontal: "center"
    scale_pct: 55             # ocupa ~55% da altura total
```

---

### FASE 2: TIER 2 — Semantic Tokens (INTENÇÃO)

*Dar significado aos primitivos — o "porquê" de cada elemento.*

#### 2A: Lighting Semantic

Analisar cada frame e classificar:

```yaml
lighting_semantic:
  style: "rim-split"
  source_primary:
    direction: "left"
    color_ref: "accent_cold.default"   # → token do Tier 1
    temperature_k: 5600
    intensity: "hard"
  source_secondary:
    direction: "right"
    color_ref: "accent_warm.glow"
    temperature_k: 2800
    intensity: "medium"
  separation:
    rim_light: true
    rim_color_ref: "accent_cold.glow"
    background_separation: "clear"
  shadows: "dramatic"
  bloom: "medium"
  catchlights: "teal-point"
```

#### 2B: Composition Semantic

```yaml
composition_semantic:
  layout_type: "multi-layer-collage"    # ou "centered-portrait", "split", etc.
  depth_layers: 4
  layers:
    - order: 1
      type: "background"
      description: "Ambiente aspiracional — marina/cidade noturna"
      blend_mode: "normal"
      opacity_range: "60-80%"
    - order: 2
      type: "subject-secondary"
      description: "Cenas narrativas e personagens secundários"
      blend_mode: "normal"
      opacity_range: "70-90%"
    - order: 3
      type: "subject-primary"
      description: "Sujeito principal — nítido, sem blend"
      blend_mode: "normal"
      opacity_range: "100%"
    - order: 4
      type: "overlay"
      description: "Glitch teal, scan lines, efeitos digitais"
      blend_mode: "screen"
      opacity_range: "20-40%"
  negative_space: "minimal"
  framing: "medium"
  special_elements:
    - "glitch-overlay-teal"
    - "ui-mockup-floating"
    - "scan-lines-horizontal"
    - "particle-embers"
```

#### 2C: Mood Semantic

```yaml
mood_semantic:
  primary: "powerful"
  energy_level: "high"
  tone: "luxurious"
  era: "modern-futuristic"
  market_position: "premium"
  emotional_intent: "Esse cara está num nível diferente. Eu preciso chegar lá."
  visual_references:
    - "Dune — poster cinematográfico"
    - "Cyberpunk editorial"
    - "Lifestyle tech entrepreneur"
```

---

### FASE 3: TIER 3 — Component Tokens (CONSUMO)

*Traduzir tokens em artefatos diretos para geração.*

#### 3A: Prompt Library

Para cada formato de output, gerar prompt específico:

```yaml
prompt_library:
  base_style_descriptor: >
    teal electric rim light, warm amber backlight, dark cinematic background,
    multi-layer depth, premium smart casual, photorealistic 4k

  by_format:
    9_16_vertical:
      positive: "..."  # prompt completo
      negative: "..."
      params: { resolution: "1080x1920", steps: 35, cfg: 7.5, sampler: "dpmpp_2m_karras" }

    16_9_horizontal:
      positive: "..."
      negative: "..."
      params: { resolution: "1920x1080", steps: 35, cfg: 7.5 }

    youtube_thumb:
      positive: "..."
      negative: "..."
      params: { resolution: "1280x720", steps: 25, cfg: 8.0 }

    1_1_square:
      positive: "..."
      negative: "..."
      params: { resolution: "1024x1024", steps: 30, cfg: 7.0 }

    story_4_5:
      positive: "..."
      negative: "..."
      params: { resolution: "1080x1350", steps: 30, cfg: 7.0 }

  pipeline_recommendation: "ACE++ Portrait"  # melhor para este estilo
  fallback_pipeline: "PuLID-Flux II"
```

#### 3B: Anti-Patterns Catalog

```yaml
anti_patterns:
  - element: "Fundo claro ou branco"
    why_wrong: "Elimina o contraste que define o estilo"
    correction: "Background sempre < 20% luminosidade"

  - element: "Iluminação flat (uma fonte só)"
    why_wrong: "Perde o split cool/warm que é a assinatura visual"
    correction: "Sempre bilateral: teal esq + âmbar dir"

  # ... mais anti-patterns
```

---

### FASE 4: Geração dos 4 Artefatos de Output

```
APÓS extração completa → certificação aprovada:

catalogs/{project_name}/
├── token-catalog.yaml      ← 3-tier completo (Foundation + Semantic + Component)
├── style-dna-profile.md    ← Versão human-readable do DNA
├── prompt-library.yaml     ← Todos os prompts por formato
└── replication-guide.md    ← Guia completo de replicação fiel
```

---

### FASE 5: Certificação

Executar `figma-extraction-certification.md`:

```
Score ≥ 8.0 → CERTIFIED → catalogos salvos → notificar Muse
Score 6-7.9 → PARTIAL  → catalogos salvos com flags → notificar Muse com ressalvas
Score < 6.0 → FAIL     → tentar upgrade de tier ou solicitar input adicional
```

---

## Outputs Gerados

### 1. `token-catalog.yaml`
Token catalog completo em 3 tiers. Fonte de verdade técnica do projeto.

### 2. `style-dna-profile.md`
Documento human-readable com toda a análise visual, seções por elemento, exemplos visuais em ASCII e tabelas de referência.

### 3. `prompt-library.yaml`
Biblioteca de prompts prontos para todos os formatos. Plug-and-play para geração.

### 4. `replication-guide.md`
Guia passo a passo para replicar o estilo fielmente, incluindo:
- Setup de iluminação
- Composição em camadas
- Paleta exata
- Tipografia
- Efeitos especiais
- Checklist de qualidade

---

## Post-conditions

- [ ] `catalogs/{project_name}/` criado com 4 arquivos
- [ ] `token-catalog.yaml` certificado (score ≥ 6.0)
- [ ] Iris notifica Muse: "DNA certificado, pronto para geração"
- [ ] Template referenciado nos templates de estilo relevantes
