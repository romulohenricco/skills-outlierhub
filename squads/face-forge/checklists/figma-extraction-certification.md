# Figma Extraction Certification Checklist

> **Agente:** style-extractor (Iris)
> **Padrão:** 3-Tier Token Architecture
> **Source of Truth:** `data/figma-token-catalog.yaml` (gerado neste processo)
> **Gate:** CERTIFIED antes de passar para Muse

---

## Método de Extração Usado

| Tier | Método | Precisão | Quando usar |
|------|--------|----------|-------------|
| **TIER 1** | Figma MCP / API (`mcp__figma__`) | 100% — tokens exatos | Sempre que MCP disponível |
| **TIER 2** | Playwright screenshot + análise visual | ~60% — valores estimados | Fallback quando sem MCP |
| **TIER 3** | Descrição manual | ~30% — aproximação | Último recurso |

**Marcar tier usado:** ☐ Tier 1 (API)  ☐ Tier 2 (Screenshot)  ☐ Tier 3 (Manual)

> ⚠️ **Tier 2 e 3**: Todos os valores estimados devem ser marcados com `~` no catalog.
> Exemplo: `primary: "~#00C8E8"` indica valor visual estimado, não confirmado.

---

## TIER 1: FOUNDATION TOKENS (PRIMITIVOS)

*Equivalente ao `TIER 1` da arquitetura 3-Tier — valores absolutos sem semântica.*

### 1.1 Paleta de Cores — Extração Completa

```yaml
# Formato esperado em figma-token-catalog.yaml
color_primitives:
  backgrounds:
    base: ""          # ex: "#050508"
    elevated: ""      # ex: "#0A0A12"
    card: ""          # ex: "#111118"

  primary_family:
    default: ""       # cor primária do projeto
    light: ""
    dark: ""
    muted: ""

  accent_cold:
    default: ""       # ex: "#00C8E8" teal
    glow: ""          # ex: "#4DD9F5"
    dim: ""

  accent_warm:
    default: ""       # ex: "#F5A623" amber
    glow: ""          # ex: "#FFB870"
    dim: ""

  text:
    primary: ""       # ex: "#FFFFFF"
    secondary: ""     # ex: "#CCCCCC"
    muted: ""         # ex: "#888888"

  gradients:
    - name: ""
      type: "linear | radial"
      from: ""
      to: ""
      angle: ""
```

**Checklist:**
- [ ] Mínimo 3 backgrounds extraídos
- [ ] Família primária completa (default + light + dark)
- [ ] Accent frio extraído (se presente)
- [ ] Accent quente extraído (se presente)
- [ ] Hierarquia de texto (primary/secondary/muted)
- [ ] Gradientes mapeados

### 1.2 Tipografia — Extração Completa

```yaml
# Formato esperado
typography_primitives:
  families:
    primary: ""       # ex: "Inter"
    display: ""       # ex: "Bebas Neue"
    secondary: ""     # ex: "Montserrat"

  weights_used: []    # ex: [300, 400, 600, 700, 900]

  sizes:
    display: ""       # ex: "48px"
    h1: ""            # ex: "32px"
    h2: ""            # ex: "24px"
    label: ""         # ex: "12px"
    body: ""          # ex: "16px"

  tracking:
    display: ""       # ex: "-0.02em"
    label: ""         # ex: "0.15em"
    body: ""          # ex: "0em"
```

**Checklist:**
- [ ] Família(s) tipográfica(s) identificada(s)
- [ ] Pesos utilizados listados
- [ ] Hierarquia de tamanhos documentada
- [ ] Letter-spacing dos elementos principais
- [ ] Line-height (se relevante para o output)

### 1.3 Espaçamento e Layout

```yaml
spacing_primitives:
  frame_dimensions:
    width: ""         # ex: "1080"
    height: ""        # ex: "1920"
    aspect_ratio: ""  # ex: "9:16"

  grid:
    columns: ""
    gutter: ""
    margin: ""

  padding:
    frame: ""         # ex: "40px 32px"
    text_zone_top: "" # % da altura para texto topo
    text_zone_bottom: "" # % da altura para texto rodapé

  subject_position:
    vertical_center: "" # % de onde está o rosto
    horizontal: "center | left-third | right-third"
    scale: ""         # % da altura total que o sujeito ocupa
```

**Checklist:**
- [ ] Dimensões exatas do frame
- [ ] Aspect ratio confirmado
- [ ] Zonas de texto (topo / rodapé) mapeadas
- [ ] Posição do sujeito documentada

---

## TIER 2: SEMANTIC TOKENS (USO)

*Equivalente ao `TIER 2` da arquitetura 3-Tier — tokens com intenção declarada.*

### 2.1 Iluminação Semântica

```yaml
lighting_semantic:
  style: ""           # "rim | split | backlight | studio | cinematic"

  source_primary:
    direction: ""     # "left | right | top | back | front"
    color_ref: ""     # referência ao token primitivo (ex: accent_cold.default)
    temperature_k: "" # ex: "5600"
    intensity: ""     # "soft | medium | hard | extreme"

  source_secondary:
    direction: ""
    color_ref: ""
    temperature_k: ""
    intensity: ""

  separation:
    rim_light: true | false
    rim_color_ref: ""
    background_separation: "clear | subtle | none"

  shadows: "minimal | natural | dramatic | noir"
  bloom: "none | subtle | medium | high"
```

**Checklist:**
- [ ] Estilo de iluminação classificado
- [ ] Fonte primária documentada (direção + cor + intensidade)
- [ ] Fonte secundária documentada (se presente)
- [ ] Rim light mapeado
- [ ] Classificação de sombras

### 2.2 Composição Semântica

```yaml
composition_semantic:
  layout_type: ""     # "centered | rule-of-thirds | golden-ratio | asymmetric | collage"
  depth_layers: 0     # número inteiro de camadas visuais distintas

  layers:
    - order: 1        # 1 = mais atrás
      type: ""        # "background | environment | subject | overlay | text"
      description: ""
      blend_mode: ""  # se hover, Screen/Multiply/etc.

  negative_space: ""  # "minimal | balanced | generous"
  framing: ""         # "tight-crop | medium | wide | environmental"

  special_elements: []  # ex: ["glitch-overlay", "ui-mockup", "particle-embers"]
```

**Checklist:**
- [ ] Tipo de layout classificado
- [ ] Número de camadas contadas
- [ ] Cada camada descrita (tipo + blend mode)
- [ ] Elementos especiais inventariados

### 2.3 Mood Semântico

```yaml
mood_semantic:
  primary: ""         # "powerful | elegant | playful | serious | mysterious | energetic"
  energy_level: ""    # "calm | moderate | high | explosive"
  tone: ""            # "professional | casual | dramatic | luxurious | raw"
  era: ""             # "modern | retro | futuristic | timeless"
  market_position: "" # "premium | professional | casual | underground"

  emotional_intent: "" # Uma frase descrevendo a emoção central
```

---

## TIER 3: COMPONENT TOKENS (OUTPUT)

*Equivalente ao `TIER 3` da arquitetura 3-Tier — tokens prontos para consumo no pipeline.*

### 3.1 Prompt Translation

```yaml
prompt_tokens:
  positive_keywords: []   # mínimo 12 keywords
  negative_keywords: []   # mínimo 6 keywords

  style_modifiers:
    quality: ""           # ex: "photorealistic 4k uhd"
    lighting_descriptor: "" # ex: "teal rim light left, warm amber backlight"
    composition_descriptor: "" # ex: "centered portrait chest up"
    mood_descriptor: ""   # ex: "confident direct gaze, cinematic atmosphere"

  pipeline_recommendation: "" # "InstantID | PuLID-Flux | ACE++"

  generation_params:
    resolution: ""
    aspect_ratio: ""
    steps: 0
    cfg: 0.0
    sampler: ""
```

### 3.2 Format Adaptations

```yaml
format_adaptations:
  9_16_vertical:
    width: 1080
    height: 1920
    composition_notes: ""

  16_9_horizontal:
    width: 1920
    height: 1080
    composition_notes: ""

  1_1_square:
    width: 1024
    height: 1024
    composition_notes: ""

  youtube_thumb:
    width: 1280
    height: 720
    composition_notes: ""
```

---

## Gate de Certificação

### Pontuação por Tier

| Tier | Peso | Itens | Score |
|------|------|-------|-------|
| Foundation (Tier 1) | 40% | Cores + Tipografia + Espaçamento | /10 |
| Semantic (Tier 2) | 35% | Iluminação + Composição + Mood | /10 |
| Component (Tier 3) | 25% | Prompt + Adaptações | /10 |
| **TOTAL** | | | **/10** |

### Decisão de Gate

| Score Total | Status | Ação |
|-------------|--------|------|
| ≥ 8.0 | ✅ **CERTIFIED** | Passar para Muse com token catalog completo |
| 6.0 – 7.9 | ⚠️ **PARTIAL** | Passar com flag de valores estimados documentados |
| < 6.0 | ❌ **FAIL** | Upgrade de tier (ex: Tier 2 → usar Figma API) ou re-extrair |

---

## Nota de Certificação (Obrigatória)

```yaml
# Incluir no topo do figma-token-catalog.yaml gerado
extraction_meta:
  file_name: ""
  figma_url: ""
  extracted_by: "iris"
  extraction_date: ""
  tier_used: ""
  completeness_score: 0.0
  estimated_values: []    # lista de campos com valor "~"
  confirmed_values: []    # lista de campos com valor exato
  certified: true | false
  ready_for_generation: true | false
```

---

## Recursos necessários (conferir no seu ambiente)

| Recurso | Status | Impacto |
|---------|--------|---------|
| `mcp__figma__` (API) | ❌ NÃO CONFIGURADO | Tier 1 impossível sem ele |
| `mcp__playwright__` | ✅ Disponível | Tier 2 operacional |
| `figma-token-catalog.yaml` | ✅ Template criado | Destino da extração |
| Handoff validators | ⚠️ Parcial | Checklist manual |

> **Ação necessária:** `@devops *add-mcp figma` para habilitar Tier 1
> Referência: `framelink-figma-mcp` ou Figma MCP oficial
