# Task: Generate Thumbnail (YouTube)

> **Rosto de pessoa real:** só usar a foto da própria pessoa que está pedindo ou de quem autorizou por escrito o uso da imagem; sem autorização, gerar a cena sem rosto identificável.

## Metadata
```yaml
id: generate-thumbnail
agent: forge-lead
version: 3.0.0
category: generation
depends_on: [intake-questionnaire-v3]
```

## Purpose
Gerar thumbnail YouTube 16:9 de alto CTR, com cores vibrantes,
expressao forte e composicao eye-catching. Via Gemini.

## Execution

### Step 1: Muse — Montar Prompt SCDS CTR-Optimized
7 principios do thumbnail efetivo:
1. **Rosto grande** (40-60% da area): prompt inclui "close-up", "face fills frame"
2. **Alto contraste**: "high contrast", "vibrant colors"
3. **Expressao forte**: baseada no tipo de video (surpresa, confianca, etc)
4. **Cores vibrantes**: saturacao alta no prompt
5. **Espaco para texto**: composicao off-center para texto bold
6. **Legibilidade miniatura**: testar em 120x67px mentalmente
7. **Fundo simples**: nao compete com o rosto

### Step 2: Muse — Executar Geracao via Gemini
- Model: gemini-2.5-flash-image (rapido, custo-efetivo)
- Aspect ratio: 16:9
- Resolution: 1K (1344x768; o YouTube pede 1280x720)
- Gerar 3-5 variacoes
- Delega para: generate-image-gemini.md

### Step 3: Face Swap (se necessario)
- face-swap-cloud.md via PiAPI (~$0.02)

### Step 4: Lens — Quality Check (Criterios Thumbnail)
- [ ] Contraste alto para mobile
- [ ] Expressao facial impactante e clara
- [ ] Legibilidade em miniatura 120x67px
- [ ] Cores vibrantes e eye-catching
- [ ] Espaco para texto bold (se solicitado)
- [ ] Rosto ocupa 40-60% da area
- [ ] Fundo nao compete com o rosto

### Step 5: Entregar com Ranking por CTR potencial
```
🔥 THUMBNAILS GERADAS
━━━━━━━━━━━━━━━━━━━━━━━━━
• Engine: Gemini Flash
• Estilo: {estilo}
• Resolucao: 1344x768 (16:9; reduza para 1280x720 antes de subir)
• Variacoes: {N} geradas

Ranking por CTR potencial:
  🥇 thumb_003.png — Score: 9.2 (contraste alto, expressao forte)
  🥈 thumb_001.png — Score: 8.7 (boa composicao, cores vibrantes)
  🥉 thumb_002.png — Score: 7.9 (bom, mas contraste poderia ser maior)
```

## Dicas
- Gemini Flash e ideal para thumbnails: rapido + barato
- Para MrBeast style: cores neon, expressao chocada, ultra sharp
- Gerar 3-5 variacoes com diferentes expressoes

## Cost Estimate
| Component | Cost |
|-----------|------|
| Gemini Flash (1K, 16:9) x3 | ~$0.12 |
| PiAPI face swap x3 | ~$0.06 |
| **Total (3 variacoes)** | **~$0.18** |
