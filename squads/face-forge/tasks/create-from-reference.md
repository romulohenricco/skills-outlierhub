# Task: Create From Reference

> **Agente:** style-extractor (Iris) → prompt-artist (Muse) → forge-lead (Vulcan)
> **Tipo:** Creative Pipeline (reference-inspired generation)

> **Rosto de pessoa real:** só usar a foto da própria pessoa que está pedindo ou de quem autorizou por escrito o uso da imagem; sem autorização, gerar a cena sem rosto identificável.

## Objetivo

Gerar imagem ORIGINAL inspirada em referencias visuais. Pipeline completo: Iris extrai Style DNA → Muse cria prompt SCDS criativo → Muse executa via Gemini → Lens valida qualidade + originalidade.

## Pre-conditions

- Pelo menos 1 Style DNA Profile extraido (via extract-style-dna, extract-youtube-thumb, ou extract-figma-style)
- Imagem de rosto disponivel (referencia facial)
- Formato de output definido
- GEMINI_API_KEY configurada

## Creative Pipeline Flow

```
REFERENCIAS (input)
  |-- Thumbnail YouTube -> Iris extrai Style DNA
  |-- Design Figma -> Iris extrai Style DNA
  |-- Imagem qualquer -> Iris extrai Style DNA
  +-- Catalogo existente -> Muse usa como base
          v
     STYLE DNA (cores, composicao, iluminacao, mood)
          v
     MUSE (criatividade) -> SCDS Prompt ORIGINAL inspirado no DNA
          v
     MUSE (execucao) -> Gera via Gemini (face-aware)
          v
     LENS -> QA (fidelidade + originalidade)
```

## Execution Steps

### Step 1: Intake — Receber referencias e face

```
CREATIVE INTAKE
Face Reference: {path_to_face_image}
Style References:
  [1] {style_dna_profile_1} (weight: XX%)
  [2] {style_dna_profile_2} (weight: XX%)

Output Format: {portrait | cover | thumbnail}
Engine: Gemini Pro (quality) | Gemini Flash (speed)
Creative Freedom: {faithful | balanced | experimental}
```

**Creative Freedom Levels:**
| Nivel | Descricao | Desvio do DNA |
|-------|-----------|--------------|
| faithful | Seguir DNA de perto, resultado previsivel | < 20% |
| balanced | Inspirar-se no DNA, adicionar toque criativo | 20-50% |
| experimental | Usar DNA como ponto de partida, liberdade total | 50%+ |

### Step 2: Iris — Consolidar Style DNA

Se multiplas referencias, combinar DNAs:

```
CONSOLIDATED STYLE DNA
Sources Combined: {N} references
Final Palette: {hex colors with weights}
Final Composition: {layout from best source}
Final Lighting: {style from most impactful source}
Final Mood: {hybrid mood}
Prompt Additions: {consolidated keywords}
Engine Hints: {Gemini SCDS mapping}
```

### Step 3: Muse — Craft SCDS Prompt

Muse recebe o Style DNA consolidado e cria prompt ORIGINAL usando SCDS:

```
MUSE CREATIVE PROCESS
Input: Style DNA Profile + Format + Creative Freedom

Process:
  1. Absorver DNA visual (paleta, mood, iluminacao)
  2. Estruturar via SCDS: [SUBJECT][SETTING][STYLE][TECHNICAL]
  3. ADICIONAR elementos criativos proprios (nao presentes no DNA)
  4. Calibrar negative prompt face-aware
  5. Selecionar engine (Gemini Pro vs Flash)

Output:
  [SUBJECT]: "{sujeito com contexto facial}"
  [SETTING]: "{ambiente inspirado no DNA}"
  [STYLE]: "{estilo visual original}"
  [TECHNICAL]: "{aspect ratio, resolucao}"
```

**REGRA CRITICA:** Muse NUNCA copia prompt de referencia. Sempre cria prompt original que INCORPORA a essencia do DNA.

### Step 4: Muse — Gerar via Gemini

Muse executa a geracao via Gemini, depois da confirmacao do usuario:
- Task: generate-image-gemini.md
- Provider: Gemini Native (primary) → OpenRouter (fallback)
- Model: Pro (covers/portraits) ou Flash (thumbnails/exploration)

### Step 5: Lens — QA + Originality Check

QA padrao (quality-check.md) MAIS verificacao de originalidade:

```
ORIGINALITY ASSESSMENT
Reference Similarity: {low | medium | high}
  |-- Palette Match: {XX}%
  |-- Composition Match: {XX}%
  |-- Overall Vibe Match: {XX}%
  +-- Direct Copy Elements: {none | list}

Verdict:
  ORIGINAL — Inspirado mas claramente diferente
  TOO SIMILAR — Reduzir creative freedom nivel
  COPY — Regenerar com prompt mais divergente
```

**Thresholds:**
- Similarity < 40%: ORIGINAL (ideal)
- Similarity 40-60%: Aceitavel se Creative Freedom = faithful
- Similarity > 60%: TOO SIMILAR, ajustar prompt e regenerar
- Elementos copiados diretamente: COPY, rejeitar

### Step 6: Iterate or Deliver

```
Se ORIGINAL -> Entregar resultado final
Se TOO SIMILAR -> Muse ajusta prompt via PRIO (mais criatividade) -> Regenerar
Se COPY -> Iris revisa DNA (mais abstrato) -> Muse recria -> Regenerar
```

## Multi-Reference Example

```
CREATIVE BRIEF EXAMPLE

Face: rosto-autorizado.jpg
References:
  [1] MrBeast thumbnail (60%) — cores vibrantes, expressao impactante
  [2] Figma dark UI (25%) — elegancia, paleta escura, tipografia bold
  [3] Retrato editorial (15%) — iluminacao profissional, composicao clean

Output: YouTube Thumbnail
Engine: Gemini Flash (1K)
Creative Freedom: balanced

-> Iris combina DNAs -> paleta dark+vibrante, composicao impactante, iluminacao editorial
-> Muse cria SCDS prompt original
-> Muse gera via Gemini Flash
-> Lens valida: 30% similarity com referencias = ORIGINAL
```

## Post-conditions

- Imagem gerada e salva (PNG)
- Style DNA Profile referenciado no output
- Originality assessment PASS
- Quality check PASS (via Lens)
- Metadata em generation-log.yaml linkando output -> referencias -> DNA
