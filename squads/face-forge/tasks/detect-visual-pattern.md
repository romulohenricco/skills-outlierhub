# Task: Detect Visual Pattern

## Metadata
```yaml
id: detect-visual-pattern
agent: forge-lead
version: 1.0.0
category: detection
auto_run: true
```

## Purpose
Detectar padrões visuais conhecidos no input do usuário e determinar se referências visuais diretas devem ser usadas.

## Input
```yaml
user_input: string       # Mensagem/request do usuário
face_image: path | null  # Imagem de rosto (se fornecida)
reference_image: path | null  # Imagem de referência (se fornecida)
```

## Detection Algorithm

### Step 1: Load Pattern Registry
```bash
# Carregar registro de padrões conhecidos
cat squads/face-forge/data/pattern-registry.yaml
```

### Step 2: Analyze User Input

#### 2.1 Explicit Project Mention (Prioridade 1)
```yaml
check_explicit_mentions:
  estilo_fogo:
    patterns:
      - regex: "estilo[\\s-]*fogo"
      - exact: "estilo fogo"
    confidence_boost: 0.9

  estilo_teal:
    patterns:
      - regex: "estilo[\\s-]*teal"
      - exact: "estilo teal"
    confidence_boost: 0.9
```

#### 2.2 Subject Name Match (Prioridade 2)
```yaml
check_subject_names:
  sujeito_exemplo:
    patterns:
      - exact: "sujeito exemplo"
    confidence_boost: 0.8
    requires_context: true  # Precisa saber qual dos estilos
```

#### 2.3 Style Keywords Match (Prioridade 3)
```yaml
check_style_keywords:
  # Palavras do Estilo Fogo (quente)
  ef_style:
    keywords: ["fire", "fogo", "backlight", "explosao", "epic", "action", "gta", "x grafico"]
    min_matches: 2
    confidence_per_match: 0.15

  # Palavras do Estilo Teal (tech)
  et_style:
    keywords: ["teal", "bilateral", "tech", "premium", "glitch", "cyan", "scan-line"]
    min_matches: 2
    confidence_per_match: 0.15
```

#### 2.4 Format Keywords Match (Prioridade 4)
```yaml
check_format_keywords:
  capa_curso:
    keywords: ["capa", "cover", "netflix", "marvel", "curso", "modulo"]
    default_model: gemini-3-pro-image

  thumbnail_youtube:
    keywords: ["thumbnail", "thumb", "youtube", "miniatura"]
    default_model: gemini-2.5-flash-image

  portrait:
    keywords: ["portrait", "retrato", "headshot", "profile"]
    default_model: gemini-3-pro-image
```

### Step 3: Calculate Confidence Score

```javascript
function calculateConfidence(matches) {
  let score = 0;

  // Explicit project mention = 90%
  if (matches.explicit_project) {
    score = Math.max(score, 0.90);
  }

  // Subject + style keywords = 70-85%
  if (matches.subject_name && matches.style_keywords.length >= 2) {
    score = Math.max(score, 0.70 + (matches.style_keywords.length * 0.05));
  }

  // Only style keywords = 40-60%
  if (matches.style_keywords.length >= 2 && !matches.subject_name) {
    score = Math.max(score, 0.40 + (matches.style_keywords.length * 0.10));
  }

  // Only format = 30%
  if (matches.format_only) {
    score = Math.max(score, 0.30);
  }

  return Math.min(score, 1.0);
}
```

### Step 4: Determine Action

```yaml
confidence_actions:
  high:  # >= 90%
    action: "auto_load_visual_refs"
    user_confirmation: false
    message: null

  medium:  # 60-89%
    action: "suggest_visual_refs"
    user_confirmation: true
    message: |
      Detectei padrão similar a **{pattern_name}**.

      Características identificadas:
      {matched_keywords}

      Deseja usar as referências visuais desse estilo?
      - [Sim, usar refs visuais] → Anexa a imagem de referência do seu catálogo ao pedido do Gemini e soma as palavras-chave do estilo
      - [Não, personalizar] → Questionário completo
      - [Ver exemplos] → Mostra imagens do catálogo

  low:  # < 60%
    action: "fallback_to_intake"
    user_confirmation: false
    message: null
```

## Output Format

```yaml
detection_result:
  pattern_detected: boolean
  pattern_name: string | null      # "estilo_fogo" | "estilo_teal" | null
  confidence: number               # 0.0 - 1.0
  confidence_level: high | medium | low

  matched:
    explicit_project: string | null
    subject_name: string | null
    style_keywords: string[]
    format: string | null

  visual_refs:
    catalog_path: string | null    # "catalogs/estilo-fogo/"
    reference_map: string | null   # Path to reference-map.yaml
    auto_load: boolean

  prompt_overrides:
    always_include: string[]       # Keywords para adicionar
    always_exclude: string[]       # Keywords para excluir (negative)

  action:
    type: auto_load | suggest | fallback
    user_message: string | null
    next_step: string              # "load-visual-refs" | "intake"
```

## Examples

### Example 1: High Confidence (Explicit Mention)
```yaml
# Input: "Gera uma capa estilo Estilo Fogo com meu rosto"

detection_result:
  pattern_detected: true
  pattern_name: "estilo_fogo"
  confidence: 0.95
  confidence_level: high

  matched:
    explicit_project: "estilo fogo"
    style_keywords: ["capa"]
    format: "capa_curso"

  visual_refs:
    catalog_path: "catalogs/estilo-fogo/"
    auto_load: true

  prompt_overrides:
    always_include:
      - "fire backlight from below #FF6030"
      - "amber rim light #FF8800"
      - "near-black background"
    always_exclude:
      - "teal"
      - "cyan"
      - "bilateral"

  action:
    type: auto_load
    next_step: "load-visual-refs"
```

### Example 2: Medium Confidence (Style Keywords)
```yaml
# Input: "Thumbnail com fogo atrás, estilo épico"

detection_result:
  pattern_detected: true
  pattern_name: "estilo_fogo"
  confidence: 0.65
  confidence_level: medium

  matched:
    explicit_project: null
    style_keywords: ["fogo", "epico"]
    format: "thumbnail_youtube"

  action:
    type: suggest
    user_message: |
      Detectei padrão similar a **Estilo Fogo**.

      Características: fogo, estilo épico

      Usar referências visuais desse estilo?
    next_step: "await_confirmation"
```

### Example 3: Low Confidence (No Match)
```yaml
# Input: "Retrato profissional"

detection_result:
  pattern_detected: false
  pattern_name: null
  confidence: 0.30
  confidence_level: low

  matched:
    format: "portrait"

  action:
    type: fallback
    next_step: "intake"
```

## Integration Notes

1. **Esta task roda ANTES do intake** - para decidir se pré-preencher campos
2. **Não bloqueia o usuário** - se confiança baixa, vai direto para intake
3. **Salva decisão no contexto** - para uso nos steps subsequentes
4. **Log de decisão** - registra motivo para auditoria/melhoria

## Anti-Patterns

- NÃO assumir padrão sem evidência suficiente
- NÃO misturar características de padrões diferentes (um tem fogo, o outro tem teal)
- NÃO carregar refs visuais sem confirmar se arquivos existem
- NÃO ignorar preferência explícita do usuário
