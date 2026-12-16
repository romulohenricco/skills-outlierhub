# Template: Portrait Split Teal-Gold

> **Categoria:** Módulo Individual / Portrait Cinematográfico
> **Referência Figma:** https://www.figma.com/design/SEU_FILE_ID/Seu-Arquivo?node-id=0-1
> **Frame de Referência:** Capas de módulo com retrato
> **Formato Base:** Vertical 9:16 (1080×1920) — adaptável

---

## Essência Visual

Portrait cinematográfico limpo onde o sujeito é o elemento central absoluto. O fundo é dividido diagonalmente entre um polo frio (teal/azul) e um polo quente (âmbar/dourado), criando profundidade e dinamismo sem precisar de múltiplas cenas. Um elemento aspiracional opcional (carro, relógio, cidade) aparece no plano médio de forma orgânica. Estilo editorial premium — menos elementos, mais impacto.

**Emoção central:** "Autoridade silenciosa. Quem sabe, não precisa gritar."

---

## Style DNA

### Paleta de Cores

| Elemento | Cor | Hex | Uso |
|----------|-----|-----|-----|
| Background base | Preto-grafite | `#080810` | Bordas e zonas escuras |
| Polo frio (esquerda) | Teal profundo | `#0A3D4A` | Metade esquerda do background |
| Polo quente (direita) | Âmbar queimado | `#7A4010` | Metade direita do background |
| Glow frio | Teal brilhante | `#00C0DC` | Rim light esquerdo, reflexo |
| Glow quente | Dourado luminoso | `#E8951A` | Contraluz direito, glow de separação |
| Sujeito | Tom natural | — | Sem color grading pesado na pele |
| Elemento aspiracional | Neutro frio | `#C8D8E0` | Carro, relógio — dessaturado sutilmente |

**Temperatura:** 50% fria / 50% quente — equilíbrio perfeito de tensão visual
**Saturação:** Baixa no sujeito, média nos backgrounds, alta nos glows
**Contraste:** Alto — silhueta claramente separada do fundo

---

### Composição

```
┌─────────────────────────┐
│  MÓDULO N               │  ← Label topo, letra espaçada fina (8% altura)
│  ╔═══╗   ╔═══╗         │
│  ║TAL║   ║WAR║         │  ← Background: teal esq. | gold dir. (divisão diagonal)
│  ║   ║   ║   ║         │
│      [SUJEITO]          │  ← Sujeito centralizado, busto a 3/4 do frame
│      Olhar lateral      │    Olha para cima ou diagonal (aspiracional)
│      ou para câmera    │
│                         │
│  [Elemento aspiracional]│  ← Opcional: carro, relógio, objecto de status
│   Plano médio/baixo    │    Em teal dessaturado, não compete
│                         │
│  Nome do Módulo         │  ← Bold branco, bottom 10%
└─────────────────────────┘
```

**Regras de composição:**
- Sujeito ocupa 60-70% da largura e 55-65% da altura
- Divisão de fundo: diagonal suave ou vertical no centro
- Elemento aspiracional no terço inferior — nunca no topo
- Olhar do sujeito: para câmera (engajamento) ou levemente acima (aspiração)
- Rosto sempre no terço superior da imagem

---

### Iluminação

| Parâmetro | Valor |
|-----------|-------|
| Estilo | Split bilateral frio/quente |
| Fonte esquerda | Teal frio, 5600K, moderada intensidade |
| Fonte direita | Âmbar quente, 2800K, moderada-alta intensidade |
| Fill | Muito leve — preservar sombras |
| Rim traseiro | Halo dourado fino separando o sujeito do fundo |
| Sombras | Presentes mas não opressivas |
| Catchlights | Visíveis nos olhos — ponto de luz teal preferível |

**Efeito característico:** O rosto tem dois "lados" — lado frio e lado quente. Nenhum domina. A tensão é a mensagem.

---

### Tipografia

| Elemento | Especificação |
|----------|---------------|
| Label de módulo | Sans-serif ultralight, tracking 0.4em, uppercase, branco 50% opacidade |
| Nome do módulo | Sans-serif semibold, branco puro, 2 linhas max, corpo grande |
| Posição | Top 6-10% (label) + Bottom 8-12% (nome) |
| Background text | Sem box, sem sombra — contraste pelo fundo escuro |

---

### Textura e Fundo

- **Base:** Gradiente diagonal de `#0A3D4A` (esq.) para `#7A4010` (dir.) sobre `#080810`
- **Bokeh natural:** Blur suave de cidade noturna, marina ou ambiente urbano
- **Sem elementos complexos** — a força está na simplicidade do split
- **Vignetagem:** Suave nas bordas para isolar o sujeito

---

### Expressão do Sujeito

- **Olhar:** Direto à câmera OU levemente acima (4-5°) — expressão pensativa
- **Expressão:** Ponderativo, confiante, "eu estou processando algo maior"
- **Gesto opcional:** Queixo levemente apoiado na mão (thoughtful pose)
- **Roupa:** Escura e clean — t-shirt preta, camisa escura aberta, blazer
- **Detalhe de status:** Relógio premium visível no pulso (orgânico, não forçado)

---

## Adaptação por Formato

### Módulo Vertical 9:16 (1080×1920)
- Formato canônico — todas as instruções acima se aplicam integralmente

### Thumbnail YouTube 16:9 (1280×720)
- Recorte horizontal: pegar faixa do busto ao topo
- Manter o split teal/gold visível
- Adicionar texto de título à esquerda ou direita do rosto
- Elemento aspiracional fica no bottom — pode ser cortado

### Cover Horizontal 16:9 (1920×1080)
- Sujeito no terço direito do frame
- Split de fundo se estende horizontalmente
- Espaço esquerdo: título do curso em tipografia premium
- Elemento aspiracional no canto inferior esquerdo

### Portrait Square 1:1 (1024×1024)
- Recorte tight no busto e rosto
- Split de fundo comprimido — ainda visível nas laterais
- Sem espaço para texto — versão "profile picture premium"

### Portrait Vertical 2:3 (1024×1536)
- Formato ideal para este template — mantém todo o DNA
- Espaço para elemento aspiracional + texto

---

## Prompt Base (ComfyUI / Flux)

```
cinematic portrait of {subject}, dark background with diagonal teal-to-amber color split, cool blue-teal rim light from left, warm golden backlight from right, centered composition chest up, aspirational confident expression looking at camera or slightly upward, luxury lifestyle aesthetic, premium dark outfit, bokeh city background, subtle glow separation between subject and background, photorealistic 4k, editorial magazine quality, deep shadows with bilateral color lighting
```

**Prompt variante com objeto aspiracional:**
```
cinematic portrait of {subject}, dark background teal left warm gold right, cool rim light teal, warm backlight amber, luxury sports car in middle ground lower frame, desaturated vehicle blue-grey tones, direct confident eye contact or thoughtful chin rest pose, premium dark casual outfit, luxury watch visible on wrist, photorealistic 4k sharp, editorial quality
```

**Negative:**
```
flat lighting, bright background, white background, cartoonish, illustration, blurry, overexposed, amateur, cheap, stock photo, harsh frontal flash, monochrome, desaturated entirely, no separation between subject and background
```

**Parâmetros sugeridos:**
```yaml
resolution: 1080x1920
aspect_ratio: 9:16
steps: 30
cfg: 7.0
sampler: euler_a
denoise: 1.0
```

---

## Workflow de Uso

```
1. Fornecer foto do sujeito, com autorização de uso
2. @style-extractor (Iris) extrai DNA do frame Figma
   → Figma URL: https://www.figma.com/design/SEU_FILE_ID/Seu-Arquivo?node-id=0-1
   → Foco: split bilateral, elemento aspiracional
3. @prompt-artist (Muse) decide:
   → Com objeto aspiracional? → usar prompt variante
   → Sem objeto? → usar prompt base
4. @forge-lead (Vulcan) executa: PuLID-Flux II (melhor qualidade de imagem)
5. @qa-inspector (Lens) verifica split de cores e catchlights nos olhos
```

---

## Anti-patterns

| ❌ Proibido | ✅ Correto |
|------------|----------|
| Fundo monocromático | Sempre split frio/quente |
| Iluminação de um lado só | Bilateral obrigatório |
| Elemento aspiracional muito grande | Secundário, no plano médio/baixo |
| Expressão séria demais (agressiva) | Confiança pensativa, não raiva |
| Roupa colorida ou estampada | Dark & clean |
| Rosto no terço inferior | Rosto sempre no terço superior |
| Saturação excessiva no fundo | Background desaturado, glow pontual |

---

## Checklist de Qualidade

- [ ] Split teal-gold visível nos dois lados do fundo
- [ ] Rim light frio no contorno esquerdo do sujeito
- [ ] Contraluz dourado no lado direito
- [ ] Catchlight nos olhos (preferencialmente teal)
- [ ] Rosto nítido e no terço superior
- [ ] Elemento aspiracional (se usado) no plano médio inferior
- [ ] Expressão confiante e não forçada
- [ ] Texto legível nas zonas de topo e rodapé
