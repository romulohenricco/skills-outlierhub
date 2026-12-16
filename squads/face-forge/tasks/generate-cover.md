# Task: Generate Cover (Netflix Style)

> **Rosto de pessoa real:** só usar a foto da própria pessoa que está pedindo ou de quem autorizou por escrito o uso da imagem; sem autorização, gerar a cena sem rosto identificável.

## Metadata
```yaml
id: generate-cover
agent: forge-lead
version: 3.0.0
category: generation
depends_on: [intake-questionnaire-v3]
```

## Purpose
Gerar capa 16:9 estilo Netflix/Curso com identidade facial preservada,
composicao cinematic e espaco para titulo overlay. Via Gemini.

## Pre-conditions
- Intake summary confirmado com formato "Capa Netflix"
- Imagem de referencia disponivel (se face swap necessario)
- GEMINI_API_KEY configurada

## Execution

### Step 1: Muse — Montar Prompt SCDS Cinematic
Referencia: `data/netflix-cover-anatomy.md`
1. Selecionar netflix_cover style preset (dark_dramatic, premium_course, hero_shot)
2. SCDS com foco em composicao widescreen
3. [TECHNICAL]: 16:9, 2K, espaco para texto no top 25%
4. Color grading: teal+orange, black+gold, etc
5. Iluminacao dramatica (Rembrandt, split, rim light)
6. Negative prompt cover-specific

### Step 2: Muse — Executar Geracao via Gemini
- Model: gemini-3-pro-image (qualidade maxima)
- Aspect ratio: 16:9
- Resolution: 2K. Com face swap no passo 3, use 1K: a PiAPI recusa imagem com 2048 px ou mais de lado, e o Pro cobra o mesmo
- Delega para: generate-image-gemini.md

### Step 3: Face Swap (se necessario)
- face-swap-cloud.md via PiAPI (~$0.02)

### Step 4: Lens — Quality Check (Criterios Capa)
- [ ] Color grading cinematic consistente
- [ ] Composicao widescreen funcional (sujeito em 1/3)
- [ ] Espaco para titulo overlay no top 25%
- [ ] Mood dramatico evidente
- [ ] Rosto reconhecivel mesmo em composicao ampla
- [ ] Sem artefatos na transicao rosto-cenario

### Step 5: Entregar Resultado
```
🔥 CAPA NETFLIX GERADA
━━━━━━━━━━━━━━━━━━━━━━━━━
• Engine: Gemini Pro
• Estilo: {estilo}
• Resolucao: {WxH} (16:9)
• Color Grading: {tipo}
• Quality Score: {score}/10

Espaco para overlay: ✅ Top 25% limpo para titulo
```

## Notas
- Para capas com MULTIPLAS pessoas: gerar cada rosto separadamente e compor
- Catalogos disponiveis: estilo_fogo, estilo_teal (auto-detect)

## Cost Estimate
| Component | Cost |
|-----------|------|
| Gemini Pro (2K, 16:9) | ~$0.13 |
| PiAPI face swap | ~$0.02 |
| **Total** | **~$0.15** |
