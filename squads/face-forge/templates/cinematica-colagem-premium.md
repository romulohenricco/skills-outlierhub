# Template: Cinematográfica Colagem Premium

> **Categoria:** Capa Principal / Capa de Curso
> **Referência Figma:** https://www.figma.com/design/SEU_FILE_ID/Seu-Arquivo?node-id=0-1
> **Frame de Referência:** Capa principal e primeiro módulo
> **Formato Base:** Vertical 9:16 (1080×1920) — adaptável

---

## Essência Visual

Composição cinematográfica em múltiplas camadas que transmite **autoridade, escala e aspiração**. O sujeito principal domina o topo da imagem como um protagonista de filme épico, enquanto cenas secundárias narrativas constroem o "universo" do curso abaixo. Elementos digitais/UI reforçam o contexto tech. A paleta fria + quente cria tensão visual que prende o olhar.

**Emoção central:** "Esse cara está no outro nível. Eu preciso chegar lá."

---

## Style DNA

### Paleta de Cores

| Elemento | Cor | Hex | Uso |
|----------|-----|-----|-----|
| Background base | Preto profundo | `#050508` | Canvas geral |
| Accent frio | Teal elétrico | `#00C8E8` | Rim light, efeitos glitch, UI |
| Accent quente | Âmbar dourado | `#F5A623` | Contraluz, glow direito |
| Neutro sujeito | Pele natural | — | Tom realista sem filtro agressivo |
| UI elements | Teal claro | `#4DD9F5` | Mockups, interfaces digitais |
| Gradiente texto | Branco puro | `#FFFFFF` | Títulos de módulo e nome do curso |

**Temperatura:** Fria dominante (60%) + quente pontual (40%)
**Saturação:** Média-alta nos accents, baixa na pele do sujeito
**Contraste:** Alto — fundos escuros vs. sujeito bem iluminado

---

### Composição

```
┌─────────────────────────┐
│  MÓDULO N               │  ← Label topo, letra espaçada fina (10-15% altura)
│                         │
│    [SUJEITO PRINCIPAL]  │  ← Ocupa 45-55% da altura total
│    Rosto no 1/3 sup.   │    Centrado ou levemente à esquerda
│    Olhar para câmera   │
│                         │
│  [Glitch / overlay]     │  ← Efeito digital sobre o sujeito (teal)
│  [Cena narrativa 1]     │  ← Personagens/cenas secundárias
│  [UI mockup lateral]    │  ← Screenshot de ferramenta ou interface
│                         │
│  [Cena narrativa 2]     │  ← Cena de fundo aspiracional (estrada, cidade, etc.)
│                         │
│  Nome do Módulo         │  ← Texto branco bold, 2 linhas max (bottom 10%)
└─────────────────────────┘
```

**Regras de composição:**
- Sujeito principal nunca abaixo do centro vertical
- Mínimo 3 camadas de profundidade (sujeito / cena / fundo)
- Borda esquerda: reservar 15% para efeito glitch/digital vertical
- Rosto sempre visível e nítido (90%+ da resolução)
- Sobreposição de imagens com blend mode: Screen ou Multiply

---

### Iluminação

| Parâmetro | Valor |
|-----------|-------|
| Estilo | Rim light + contraluz |
| Fonte principal | Lateral esquerda — teal frio (4000-5500K) |
| Fonte secundária | Lateral direita — âmbar quente (2700-3200K) |
| Intensidade | Alta — sombras definidas |
| Separação do fundo | Obrigatória — contorno luminoso visível |
| Sombras | Profundas no lado oposto à luz principal |

**Efeito característico:** Split lighting cool/warm — metade esquerda do rosto em teal, metade direita em dourado.

---

### Tipografia

| Elemento | Especificação |
|----------|---------------|
| Label de módulo | Sans-serif light, tracking 0.3-0.5em, uppercase, cor branca 60% opacidade |
| Nome do módulo | Sans-serif bold/semibold, branco puro, tamanho que caiba em 2 linhas |
| Nome do curso (capa) | Display ou sans-serif black, mistura de pesos (ex: "Formação" light + "Nome do Curso" bold) |
| Posição | Top 8-12% (label) + Bottom 8-12% (título do módulo) |
| Sem sombra | Contraste garantido pelo fundo escuro na área de texto |

---

### Textura e Fundo

- **Camada 0 (base):** Preto absoluto `#050508`
- **Camada 1:** Cenário de fundo — ambiente aspiracional (marina com yachts, cidade noturna, estrada noturna, skyline)
- **Camada 2:** Elementos digitais/UI flutuando — transparência 40-70%
- **Camada 3:** Sujeito principal — nítido, sem filtro pesado
- **Camada 4:** Efeitos de luz e glitch sobre tudo — linhas de scan, blur de movimento, halos de teal

**Texturas úteis:** Linhas de scan horizontal (retrotech), grade de perspectiva digital, partículas de luz

---

### Expressão do Sujeito

- **Olhar:** Direto para a câmera — contato visual com o espectador
- **Expressão:** Confiança calma — não arrogância, mas "eu sei o que estou fazendo"
- **Postura:** Ereto, levemente inclinado para frente (engajamento)
- **Roupa:** Smart casual premium — terno sem gravata, camisa aberta, blazer escuro
- **Pose:** Braços levemente abertos ou cruzados relaxados — nunca encolhido

---

## Adaptação por Formato

### Capa Principal Vertical 9:16 (1080×1920)
- Layout completo com todas as camadas
- Sujeito grande + cenas secundárias + cena de fundo
- Texto do curso centralizado na parte inferior

### Módulo Vertical 9:16 (1080×1920)
- Mesmo layout, sujeito pode ser diferente (guest, personagem do módulo)
- Label "MÓDULO N" no topo
- Nome do módulo no rodapé

### Thumbnail YouTube 16:9 (1280×720)
- Recortar na faixa horizontal central (sujeito + 1 cena de fundo)
- Manter rim light teal visível
- Adicionar texto de título em font grande à esquerda ou direita do sujeito
- Remover cenas narrativas complexas — simplificar para 2 camadas

### Cover Horizontal 16:9 (1920×1080)
- Sujeito posicionado no terço direito
- Espaço esquerdo para título do curso
- Manter paleta fria/quente
- Cena de fundo panorâmica ocupa tela toda

### Portrait Square 1:1 (1024×1024)
- Corte no busto (chest up)
- Sujeito centralizado
- Fundo simplificado: gradiente teal → preto
- Sem cenas narrativas secundárias

### Story Vertical 4:5 (1080×1350)
- Versão comprimida — sujeito + 1 cena de fundo apenas
- Texto de módulo bottom

---

## Prompt Base (ComfyUI / Flux)

```
cinematic photo collage portrait of {subject}, centered composition, teal electric rim light from left, warm amber backlight from right, dark black background #050508, cool-warm split lighting, multiple depth layers, city/marina environment blurred background, digital glitch overlay effects with cyan scan lines, confident direct eye contact, premium smart casual outfit dark blazer, ultra sharp 4k photorealistic, module cover vertical format, aspirational lifestyle, tech entrepreneur aesthetic, deep shadows, specular highlights on face
```

**Negative:**
```
cartoon, illustration, anime, low quality, blurry face, deformed, extra limbs, bad anatomy, watermark, text artifacts, oversaturated, flat lighting, amateur, bright background, white background, stock photo look, boring corporate
```

**Parâmetros sugeridos:**
```yaml
resolution: 1080x1920
aspect_ratio: 9:16
steps: 35
cfg: 7.5
sampler: dpmpp_2m_karras
denoise: 1.0
```

---

## Workflow de Uso

```
1. Fornecer foto do sujeito, com autorização de uso
2. @style-extractor (Iris) extrai DNA do frame Figma referenciado
   → Figma URL: https://www.figma.com/design/SEU_FILE_ID/Seu-Arquivo?node-id=0-1
   → Foco: tokens de cor, composição em camadas, efeitos de luz
3. @prompt-artist (Muse) combina DNA extraído + foto do sujeito
4. @forge-lead (Vulcan) executa no ComfyUI
   → Pipeline recomendado: ACE++ Portrait ou InstantID + IP-Adapter
5. @qa-inspector (Lens) valida fidelidade + originalidade
```

---

## Anti-patterns — O que NUNCA fazer

| ❌ Proibido | ✅ Correto |
|------------|----------|
| Fundo branco ou claro | Fundo sempre escuro #050508 |
| Iluminação flat (sem drama) | Sempre rim light teal + contraluz dourado |
| Sujeito pequeno no frame | Sujeito domina 45-55% da altura |
| Só uma camada de profundidade | Mínimo 3 camadas (sujeito / cena / fundo) |
| Expressão neutra/burocrática | Olhar direto, confiança calma |
| Cores saturadas no sujeito | Pele com tom natural, saturação nos accents |
| Texto centralizado em cima do rosto | Texto sempre top 12% ou bottom 12% |
| Roupa colorida chamativa | Peças escuras, neutras ou premium |

---

## Checklist de Qualidade

- [ ] Rosto do sujeito nítido e reconhecível
- [ ] Rim light teal visível no contorno
- [ ] Divisão cool/warm presente na iluminação
- [ ] Fundo suficientemente escuro (abaixo de 20% luminosidade)
- [ ] Mínimo 3 camadas de profundidade visíveis
- [ ] Texto legível sem comprometer o visual
- [ ] Resolução 1080×1920 mínimo para formato base (com face swap a imagem sai em 1K, menor que isso: amplie depois ou aceite o tamanho)
- [ ] Sem artefatos de IA visíveis (dedos, olhos, textura de pele)
- [ ] Contraste da cena secondary com o sujeito — eles não "competem"
