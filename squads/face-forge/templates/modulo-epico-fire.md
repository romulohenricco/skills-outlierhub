# Template: Módulo Épico Fire

> **Categoria:** Capas de Módulo / Série de Conteúdo Épico
> **Referência Figma:** https://www.figma.com/design/SEU_FILE_ID/Seu-Arquivo?node-id=0-1
> **Frame de Referência:** Capas de módulo (dark fire — orange/amber/red)
> **Formato Base:** Vertical 9:16 (1080×1920) — adaptável

---

## Essência Visual

Capas de módulo com estética de pôster de filme épico/sci-fi. Backgrounds com atmosfera de fogo, lava, explosão ou cenários pós-apocalípticos em tons laranja-âmbar-vermelho intensos. Figuras em silhueta ou ação dramática. Cada módulo é uma "cena" de um universo narrativo maior. Menos sobre o instrutor, mais sobre o tema/missão do módulo.

**Emoção central:** "Isso é mais que um curso. É uma missão."

---

## Style DNA

### Paleta de Cores

| Elemento | Cor | Hex | Uso |
|----------|-----|-----|-----|
| Background escuro | Preto-bordô | `#080205` | Zonas de sombra profunda |
| Fogo primário | Laranja queimado | `#C84010` | Elemento de fogo/lava dominante |
| Fogo secundário | Âmbar brilhante | `#F5820A` | Picos de chama, glow |
| Fogo terciário | Vermelho profundo | `#7A1008` | Sombras quentes, atmosfera |
| Silhueta/sujeito | Preto silhueta | `#101010` | Figura em contra-luz |
| Partículas | Dourado quente | `#FFB020` | Brasas, partículas de fogo flutuando |
| Neblina atmosférica | Vermelho-laranja 20% | semi-transparente | Profundidade atmosférica |

**Temperatura:** Quente extremo — 90% tons quentes, 10% sombra fria
**Saturação:** Alta nos elementos de fogo, silhueta desaturada (preta)
**Contraste:** Extremo — silhueta preta contra fundo de fogo brilhante

---

### Composição

```
┌─────────────────────────┐
│  MÓDULO N               │  ← Label topo, letra espaçada, branco ou laranja claro
│                         │
│  [Partículas/brasas]    │  ← Partículas de fogo flutuando (20% topo)
│                         │
│  ══════════════════     │  ← Horizonte de fogo / lava / explosão
│                         │
│     [SILHUETA ou]       │  ← Figura humana ou objeto temático
│     [SUJEITO EM AÇÃO]   │    Em contraluz, 40-50% da altura
│                         │
│  [Cenário épico]        │  ← Ambiente de fundo: ruínas, espaço, subterrâneo
│  [Fogo / lava / glow]   │    Ocupa 50-60% do frame total
│                         │
│  Nome do Módulo         │  ← Branco ou laranja claro, bold
└─────────────────────────┘
```

**Variações de cena por tema de módulo:**
- **Negócios/Dinheiro:** Personagem sobre cofre gigante ou vault
- **Vendas:** Personagem em corredor iluminado com chamas
- **Estratégia:** Personagem olhando de cima para a cidade em chamas
- **Tecnologia:** Robô ou máquina em ambiente industrial-fire
- **Mindset:** Personagem emergindo do fogo/escuridão

---

### Iluminação

| Parâmetro | Valor |
|-----------|-------|
| Estilo | Contraluz total (backlight) |
| Fonte principal | Fundo luminoso de fogo — sujeito em silhueta |
| Rim light | Anel de fogo/laranja ao redor da silhueta |
| Fill frontal | Zero — escuridão total na frente do sujeito |
| Atmosfera | Névoa quente com partículas de luz |
| Bloom | Alto — fontes de luz com bloom laranja/dourado |

**Efeito característico:** Sujeito totalmente em silhueta OR sujeito levemente iluminado pelo reflexo do fogo (30% luminosidade), criando mistura misterio/épico.

---

### Tipografia

| Elemento | Especificação |
|----------|---------------|
| Label de módulo | Sans-serif ultralight ou regular, tracking 0.3em, uppercase |
| Cor do label | Branco 70% OU laranja claro `#FFB870` |
| Nome do módulo | Sans-serif bold, branco puro ou laranja quase branco |
| Efeito opcional | Glow sutil laranja atrás do texto |
| Posição | Top 6-10% + Bottom 8-12% |

---

### Textura e Fundo

- **Elemento primário:** Fogo, lava, explosão, brasas — fotorealista ou CGI alta qualidade
- **Partículas:** Brasas flutuando levemente upward, 20-40 partículas visíveis
- **Fumaça:** Véus de fumaça escura criando profundidade
- **Neblina atmosférica:** Cor laranja-vermelha a 15-30% de opacidade
- **Bokeh de fogo:** Pontos de luz desfocados ao redor da cena

---

### Expressão do Sujeito

Para este template, o sujeito frequentemente está em **silhueta** ou de costas:

- **Silhueta pura:** Figura de perfil ou de costas olhando para o fogo/horizonte
- **Ação épica:** Figura em pose dramática (braços abertos, de pé em altitude)
- **Se rosto visível:** Expressão determinada, olhando para longe (não câmera)
- **Escala:** Figura pequena vs. cenário enorme = sensação de epicidade

Para versões com rosto visível:
- Iluminação lateral de fogo — um lado laranja, outro em sombra
- Expressão: determinação, foco intenso, seriedade

---

## Adaptação por Formato

### Módulo Vertical 9:16 (1080×1920)
- Formato canônico — cena épica completa com todos os elementos

### Thumbnail YouTube 16:9 (1280×720)
- Recorte na faixa média — mostrar a cena de fogo + silhueta
- Adicionar título em amarelo/laranja bold na área clara do fundo
- Funciona bem com texto em áreas escuras (topo ou rodapé)

### Cover Horizontal 16:9 (1920×1080)
- Panorâmica da cena épica
- Silhueta posicionada no terço central ou direito
- Título do módulo/curso no lado oposto ao sujeito

### Portrait Square 1:1 (1024×1024)
- Cena de fogo como fundo
- Silhueta centralizada ou levemente deslocada
- Label de módulo no topo

### Story Vertical 4:5 (1080×1350)
- Versão comprimida do 9:16
- Focar no elemento de fogo e silhueta, cortar extremidades

---

## Prompt Base (ComfyUI / Flux)

**Versão silhueta (sem face swap):**
```
epic cinematic movie poster scene, dark dramatic landscape with intense fire and lava, silhouette of {subject_description} against blazing inferno background, deep shadows in foreground, orange amber red fire colors #C84010 #F5820A, burning embers floating upward, atmospheric smoke and haze, backlit rim of fire around silhouette, volumetric light through smoke, photorealistic 8k, vertical 9:16 format, module cover art, post-apocalyptic epic atmosphere
```

**Versão com sujeito visível (com face swap):**
```
epic cinematic portrait of {subject} lit by fire glow, dramatic fire environment background, intense orange-red fire lighting on one side, deep shadows on opposite side, molten lava or explosion in background, embers and smoke particles, determined intense expression, dark outfit, backlight rim of fire, photorealistic 4k, module cover vertical
```

**Negative:**
```
cool tones, blue sky, cheerful, bright daytime, flat lighting, soft gentle, pastel colors, cartoon, anime, illustration, amateur, low quality, blurry, overexposed, white background, corporate clean
```

**Parâmetros sugeridos:**
```yaml
resolution: 1080x1920
aspect_ratio: 9:16
steps: 35
cfg: 8.0
sampler: dpmpp_2m_karras
denoise: 1.0
```

---

## Workflow de Uso

```
1. Para silhueta: @prompt-artist (Muse) não precisa de foto de rosto
   → Descrever tipo de figura (homem de terno, figura anônima, etc.)

2. Para rosto visível: fornecer foto com autorização de uso
   @style-extractor (Iris) extrai DNA do frame Figma
   → Figma URL: https://www.figma.com/design/SEU_FILE_ID/Seu-Arquivo?node-id=0-1
   → Foco: módulos dark-fire (tons laranja/vermelho intensos)

3. @forge-lead (Vulcan) executa:
   → Silhueta: workflow base sem InstantID
   → Rosto visível: ACE++ Portrait (melhor para iluminação dramática)

4. @qa-inspector (Lens) verifica:
   → Rim de fogo visível na silhueta
   → Profundidade de campo e atmosfera
   → Partículas de brasa presentes
```

---

## Anti-patterns

| ❌ Proibido | ✅ Correto |
|------------|----------|
| Tons frios ou neutros | Sempre quente — laranja, âmbar, vermelho |
| Fundo limpo sem textura | Sempre fogo, fumaça, partículas |
| Figura totalmente iluminada | Silhueta ou iluminação lateral de fogo |
| Expressão relaxada ou sorridente | Determinação, seriedade, epicidade |
| Cena estática sem atmosfera | Partículas, fumaça, dinamismo |
| Escala humana > cenário | Cenário épico >> figura humana |
| Iluminação studio perfeita | Iluminação irregular de fogo orgânico |

---

## Checklist de Qualidade

- [ ] Paleta dominantemente quente (laranja/âmbar/vermelho)
- [ ] Partículas de brasa flutuando visíveis
- [ ] Rim de fogo ao redor da silhueta/sujeito
- [ ] Profundidade atmosférica com fumaça/neblina
- [ ] Contraste extremo silhueta/fundo de fogo
- [ ] Label de módulo legível no topo
- [ ] Nome do módulo legível no rodapé
- [ ] Resolução mínima 1080×1920 (com face swap a imagem sai em 1K, menor que isso: amplie depois ou aceite o tamanho)
- [ ] Sem artefatos visíveis
