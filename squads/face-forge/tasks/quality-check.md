# Task: Quality Check

> **Agente:** qa-inspector (Lens)
> **Tipo:** Validation

## Objetivo

Validar qualidade e fidelidade facial de imagens geradas usando critérios específicos por formato.

## Execution

### Step 1: Avaliar Critérios Universais

| Critério | Peso | Threshold | Check |
|----------|------|-----------|-------|
| Face Fidelity | 35% | >= 6/10 | Semelhança com referência |
| Artifact Free | 25% | >= 7/10 | Olhos, dentes, mãos, pele |
| Resolution/Sharpness | 15% | >= 6/10 | Nitidez adequada ao formato |
| Lighting | 10% | >= 5/10 | Consistência de iluminação |
| Composition | 15% | >= 5/10 | Enquadramento e composição |

### Step 2: Avaliar Critérios do Formato

**Portrait:** Foco no rosto, fundo limpo, expressão natural, iluminação studio
**Netflix Cover:** Color grading cinematic, composição widescreen, espaço para título
**Thumbnail:** Alto contraste, expressão forte, legibilidade em miniatura, cores vibrantes

### Step 3: Emitir Verdict

| Verdict | Condição | Ação |
|---------|----------|------|
| PASS | Score >= 7.0, nenhum abaixo do threshold | Aprovar |
| NEEDS_ADJUSTMENT | Score 5.0-6.9, ou 1 critério falhou | Recomendar ajustes |
| REJECT | Score < 5.0, ou face_fidelity < 6, ou 2+ falhas | Re-gerar com parâmetros ajustados |

## Output

Quality report com score, verdict e recomendações.
