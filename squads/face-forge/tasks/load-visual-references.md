# Task: Load Visual References

## Metadata
```yaml
id: load-visual-references
agent: forge-lead
version: 2.0.0
category: preparation
depends_on: [detect-visual-pattern]
```

## Purpose
Carregar referencias visuais do catalogo detectado e prepara-las para enriquecimento de prompts SCDS via Gemini.

## Pre-conditions
```yaml
required:
  - detect-visual-pattern.pattern_detected == true
  - detect-visual-pattern.confidence >= 0.60
  - detect-visual-pattern.visual_refs.catalog_path exists
```

## Input
```yaml
pattern_name: string           # "estilo_fogo" | "estilo_teal"
catalog_path: string           # "catalogs/estilo-fogo/"
reference_map_path: string     # Path to reference-map.yaml
format: string                 # "capa_curso" | "thumbnail" | "portrait"
subject: string | null         # Nome do sujeito (se identificado)
user_face_image: path | null   # Imagem de rosto fornecida pelo usuario
```

## Execution Steps

### Step 1: Load Reference Map
```bash
# Carregar mapeamento de referencias do catalogo
cat {catalog_path}/references/reference-map.yaml
```

### Step 2: Select Appropriate References

#### 2.1 Select Style Reference
```yaml
# Baseado no formato e padrao
style_selection:
  estilo_fogo:
    capa_curso: "ef-fire-backlight"
    capa_principal: "ef-x-graphic-capa"
    thumbnail_youtube: "ef-fire-backlight"
    modulo: "ef-module-portrait"

  estilo_teal:
    capa_curso: "et-teal-amber-bilateral"
    thumbnail_youtube: "et-teal-amber-bilateral"
    modulo: "et-module-colagem"
```

#### 2.2 Select Face Reference
```yaml
# Baseado no sujeito identificado
face_selection:
  sujeito_exemplo:
    estilo_fogo: "sujeito-exemplo-ef"
    estilo_teal: "sujeito-exemplo-et"

  # Se sujeito nao identificado mas face fornecida
  user_provided:
    action: "use_user_face"
    note: "Usuario forneceu imagem de rosto"
```

### Step 3: Resolve Reference Files

```yaml
# Para cada referencia selecionada:
resolve_reference:
  - id: "{ref_id}"
    file_path: "{catalog_path}/references/{type}/{file}"
    exists: check_file_exists()

    # Ordem de prioridade para URL/base64
    url_resolution:
      1: "reference_map.{ref_id}.url"        # URL publica (preferido)
      2: "convert_to_base64(file_path)"       # base64 fallback
      3: "upload_to_temp_hosting(file_path)"  # Upload temporario

    status: ready | pending | error
```

### Step 4: Prepare Prompt Enrichment for Gemini

```yaml
# Enriquecimento para SCDS prompt
gemini_enrichment:
  # Keywords do catalogo para adicionar ao prompt
  prompt_additions:
    - "{keyword_1}"       # Ex: "fire backlight from below"
    - "{keyword_2}"       # Ex: "amber rim light #FF8800"

  # Keywords para negative prompt
  prompt_exclusions:
    - "{forbidden_1}"     # Ex: "teal" (no Estilo Fogo)
    - "{forbidden_2}"     # Ex: "bilateral split"

  # Face reference (para face-swap via PiAPI depois)
  face_reference:
    image_path: "{face_ref_path}"
    source: "catalog" | "user_provided"

  # Style DNA hints
  style_hints:
    palette: "{hex colors}"
    mood: "{mood keywords}"
    lighting: "{lighting style}"
```

### Step 5: Load Prompt Overrides

```yaml
# Carregar keywords do pattern_registry
prompt_overrides:
  pattern: "{pattern_name}"

  always_include:
    # Do pattern_registry.yaml
    - "{keyword_1}"
    - "{keyword_2}"

  always_exclude:
    # Negative prompt additions
    - "{forbidden_keyword_1}"
    - "{forbidden_keyword_2}"
```

## Output Format

```yaml
visual_references_loaded:
  status: success | partial | failed
  pattern: string

  # Style reference
  style_ref:
    enabled: boolean
    ref_id: string | null
    file_path: string | null
    url: string | null

  # Face reference
  face_ref:
    enabled: boolean
    ref_id: string | null
    file_path: string | null
    source: "catalog" | "user_provided"

  # Modificadores de prompt (para SCDS)
  prompt_additions:
    - string[]  # Keywords para adicionar ao positive prompt

  prompt_exclusions:
    - string[]  # Keywords para adicionar ao negative prompt

  # Engine hint
  engine_hint:
    model: "gemini-3-pro-image" | "gemini-2.5-flash-image"
    aspect_ratio: "16:9" | "1:1" | "3:4"
    resolution: "2K"   # "1K" com gemini-2.5-flash-image

  # Metadata
  catalog_used: string
  references_loaded: number
  fallback_used: boolean
  warnings: string[]
```

## Handling Missing Files

```yaml
missing_file_handling:
  file_not_found:
    action: "warn_and_continue"
    warning: "Reference file not found: {file_path}. Using semantic prompts."
    fallback: "use_prompt_library_instead"

  no_refs_available:
    action: "fallback_to_semantic"
    warning: "No visual references available. Using component catalog."
    next_step: "build-prompt-from-catalog"
```

## Example Output

### Successful Load (Estilo Fogo Capa)
```yaml
visual_references_loaded:
  status: success
  pattern: "estilo_fogo"

  style_ref:
    enabled: true
    ref_id: "ef-fire-backlight"
    file_path: "catalogs/estilo-fogo/references/style/ef-fire-style.png"

  face_ref:
    enabled: true
    ref_id: "sujeito-exemplo-ef"
    source: "catalog"

  prompt_additions:
    - "fire backlight from below #FF6030"
    - "amber rim light #FF8800"
    - "near-black background"
    - "ember particles"

  prompt_exclusions:
    - "teal"
    - "cyan"
    - "blue light"
    - "bilateral split"

  engine_hint:
    model: "gemini-3-pro-image"
    aspect_ratio: "16:9"
    resolution: "2K"

  catalog_used: "catalogs/estilo-fogo/"
  references_loaded: 2
  fallback_used: false
  warnings: []
```

## Next Steps

1. Se `status: success` -> Passar para `craft-prompt` com refs
2. Se `status: partial` -> Usar refs disponiveis + prompt library
3. Se `status: failed` -> Fallback completo para prompt library

## Integration Notes

- Esta task **enriquece** o contexto para as tasks seguintes
- O output e usado em `generate-via-api.md` para injetar refs no SCDS prompt
- Se refs nao disponiveis, NAO bloqueia - faz fallback graceful
- Face reference e usada para face-swap via PiAPI (se necessario)
