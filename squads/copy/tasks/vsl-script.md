---
task: VSL Script Task - Video Sales Letter
responsável: @copy-chief
responsavel_type: Agente
atomic_layer: Content
Entrada: |
  - briefing e objetivo comercial
  - contexto de oferta, avatar, canal e provas disponíveis
  - restrições, assets e referências existentes
Saída: |
  - entregável definido por esta task, alinhado ao framework descrito no corpo
  - premissas, lacunas de contexto e próximos passos quando houver
Checklist:
  - [ ] Confirmou inputs mínimos antes de executar
  - [ ] Seguiu o framework e a ordem descritos na task
  - [ ] Registrou entregável, premissas e bloqueios sem inventar contexto
Domain: Tactical
pre_condition: |
  - briefing, oferta, canal e contexto mínimo carregados
  - restrições e assets necessários confirmados antes da execução
post_condition: |
  - entregável principal registrado com critérios de revisão e próximo passo explícito
  - handoff, bloqueio ou decisão comercial documentados quando aplicável
performance: |
  - sla_target: "PT24H"
  - error_handling: "registrar bloqueio, atualizar handoff e escalar para @copy-chief"
---

# VSL Script Task - Video Sales Letter

## Purpose

Criar scripts completos de Video Sales Letter (VSL) usando a metodologia 3X Formula, associada a Jon Benson, com estrutura de 9 passos, hooks de alta conversão, e técnicas avançadas de storytelling e persuasão em vídeo.

---

## Tier 0: Diagnostic Questions

Antes de criar qualquer VSL, responda estas perguntas diagnósticas:

```yaml
tier_0_diagnosis:

  product_clarity:
    - Qual é o produto/serviço sendo vendido?
    - Qual é o preço exato e modelo de pagamento?
    - Qual é a transformação/resultado prometido?
    - Quem é o avatar específico (detalhado)?

  vsl_strategy:
    - Qual a duração ideal? (5, 10, 15, 20, 30 minutos)
    - Qual formato? (text-on-screen, presenter, hybrid, animated)
    - Onde será usado? (landing page, ads, webinar follow-up)
    - Qual o ticket? (low <$100, mid $100-500, high $500+)

  messaging_foundation:
    - Qual é a BIG IDEA/mecanismo único?
    - Qual é a história de origem do apresentador?
    - Quais provas sociais temos disponíveis?
    - Quais são as 3 principais objeções?

  competitive_landscape:
    - O que o avatar já tentou antes?
    - Por que essas soluções falharam?
    - O que torna esta solução diferente?
    - Qual é o "inimigo comum"?
```

---

## Inputs

```yaml
required:
  - product_name: "Nome do produto/serviço"
  - product_description: "O que é e o que entrega"
  - target_avatar: "Público-alvo detalhado"
  - main_problem: "Dor principal que resolve"
  - big_idea: "O mecanismo único ou descoberta"
  - price: "Preço do produto"
  - target_duration: "5 | 10 | 15 | 20 | 30 minutos"

optional:
  - origin_story: "História de origem do apresentador"
  - testimonials: "Depoimentos disponíveis"
  - guarantee: "Tipo de garantia"
  - urgency: "Elementos de urgência/escassez"
  - bonuses: "Lista de bônus com valores"
  - vsl_format: "text_on_screen | presenter | hybrid | animated"
  - copywriter_style: "benson | kern | kennedy"
  - tone: "emocional | racional | misto"
  - visual_notes: "Se incluir indicações visuais (true/false)"
```

---

## Why VSLs Convert Higher

### Statistics and Data

```yaml
vsl_vs_text_performance:
  conversion_rate_increase: "{{dado com fonte}}"
  time_on_page: "10-30 min vs 2-3 min"
  average_conversion:
    text_page: "1-2%"
    vsl: "4-10%+"

psychology:
  passive_consumption: "Watching < Reading (less effort)"
  emotional_transmission: "Voice carries emotion text cannot"
  retention: "95% retain video vs 10% text"
  trust_building: "Presenter creates face-to-face effect"
```

### Jon Benson's Method

- **3X Formula** - método de VSL associado a Jon Benson
- **VSL em texto na tela** - formato simples, lido em voz alta

---

## VSL Formats

### Format 1: Text-on-Screen (Benson Original)

```yaml
text_on_screen:
  description: "Texto aparece na tela sincronizado com narração"

  advantages:
    - "Barato para produzir"
    - "Sem necessidade de apresentador"
    - "Fácil de testar/iterar"
    - "Funciona para qualquer nicho"
    - "Previne que pulem conteúdo"

  disadvantages:
    - "Pode parecer datado"
    - "Não demonstra produto fisicamente"
    - "Menor confiança que face-to-camera"

  best_for:
    - "Infoprodutos"
    - "Suplementos"
    - "Cursos digitais"
    - "Testes de novas ofertas"
    - "Orçamento limitado"

  production_specs:
    - "PowerPoint/Keynote/Canva slides"
    - "Texto preto/branco em fundo contrastante"
    - "Narração profissional"
    - "Música de fundo sutil (opcional)"
    - "2-3 linhas por slide máximo"
```

### Format 2: Presenter-Led

```yaml
presenter_led:
  description: "Apresentador na câmera entregando o script"

  advantages:
    - "Maior fator de confiança"
    - "Conexão pessoal"
    - "Pode demonstrar produto"
    - "Visual moderno, profissional"

  disadvantages:
    - "Caro para produzir"
    - "Difícil de iterar"
    - "Apresentador precisa ser compelling"

  best_for:
    - "Ofertas high-ticket ($2k+)"
    - "Marcas pessoais"
    - "Coaching/consultoria"
    - "Serviços B2B"

  production_specs:
    - "Iluminação e áudio profissional"
    - "Teleprompter ou memorizado"
    - "Múltiplos ângulos de câmera"
    - "B-roll e cutaways"
```

### Format 3: Hybrid

```yaml
hybrid:
  description: "Mix de apresentador, text-on-screen, e B-roll"

  structure:
    - "Apresentador para intro/story/close"
    - "Text-on-screen para dados/mecanismos"
    - "B-roll para testimoniais/resultados"

  advantages:
    - "Melhor dos dois mundos"
    - "Mantém variedade de engajamento"
    - "Maior valor de produção"

  best_for:
    - "Medium a high-ticket"
    - "Produtos físicos"
    - "Demos de software/SaaS"
```

### Format 4: Animated

```yaml
animated:
  description: "Animação e motion graphics com narração"

  advantages:
    - "Visualmente engaging"
    - "Explica conceitos complexos"
    - "Sem necessidade de apresentador"
    - "Único/memorável"

  best_for:
    - "Produtos SaaS"
    - "Soluções técnicas"
    - "Vídeos explicativos"
```

---

## VSL Duration by Price Point

### Matching Length to Offer

```yaml
duration_matrix:

  low_ticket_under_100:
    duration: "5-10 minutos"
    structure: "Compacta, direta"
    focus: "Prova rápida, close rápido"
    example: "E-book $27, mini-curso $47"

  mid_ticket_100_500:
    duration: "15-25 minutos"
    structure: "Framework completo"
    focus: "Story + mecanismo + prova"
    example: "Curso $297, programa $497"

  high_ticket_500_2000:
    duration: "30-45 minutos"
    structure: "Story estendida, prova profunda"
    focus: "Construção de relacionamento, objeções"
    example: "Mentoria $997, programa premium $1997"

  premium_2000_plus:
    duration: "45-60+ minutos"
    structure: "Estilo webinar"
    focus: "Educação + venda"
    example: "High-ticket $5k+, mastermind"
```

---

## Jon Benson's 9-Step VSL Framework

### Overview

```
┌──────────────────────────────────────────────────────────────────┐
│                   9-STEP VSL FRAMEWORK (BENSON)                  │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  STEP 1: BIG IDEA / MECANISMO                                   │
│  └── O conceito único que faz tudo funcionar                    │
│                                                                  │
│  STEP 2: HOOK (0-60 segundos)                                   │
│  └── Parar o scroll, criar curiosidade                          │
│                                                                  │
│  STEP 3: PROBLEM AMPLIFICATION                                   │
│  └── Fazer sentir a dor profundamente                           │
│                                                                  │
│  STEP 4: ORIGIN STORY                                           │
│  └── Conexão através de vulnerabilidade                         │
│                                                                  │
│  STEP 5: MECHANISM REVEAL                                        │
│  └── Por que funciona (credibilidade)                           │
│                                                                  │
│  STEP 6: PROOF STACK                                            │
│  └── Eliminar dúvidas com evidências                            │
│                                                                  │
│  STEP 7: SOLUTION REVEAL                                        │
│  └── Apresentar o produto/oferta                                │
│                                                                  │
│  STEP 8: OFFER STACK                                            │
│  └── Valor irresistível                                         │
│                                                                  │
│  STEP 9: CLOSE                                                  │
│  └── Triple close + CTA                                         │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

---

## Step 1: The Big Idea / Mechanism

### What It Is

A BIG IDEA é o conceito único, a descoberta ou mecanismo que torna seu produto diferente de tudo que o avatar já tentou.

### Examples

```yaml
big_idea_examples:

  health:
    weak: "Perca peso com dieta e exercício"
    strong: "O 'Loophole da Resistência à Insulina' que faz seu corpo queimar gordura 24h por dia"

  business:
    weak: "Aprenda marketing digital"
    strong: "O 'Método 3H' que gera [RECEITA_MENSAL_EXEMPLO] com apenas 3 horas por semana de trabalho"

  relationships:
    weak: "Melhore seu relacionamento"
    strong: "O 'Protocolo de Reconexão de 7 Dias' que salvou 2.347 casamentos à beira do divórcio"
```

### Big Idea Template

```markdown
## BIG IDEA

"O [NOME PROPRIETÁRIO DO MECANISMO] que permite
[AVATAR] conseguir [RESULTADO DESEJADO]
sem [OBJEÇÃO COMUM 1] ou [OBJEÇÃO COMUM 2]."

Por que funciona:
- [RAZÃO CIENTÍFICA/LÓGICA 1]
- [RAZÃO CIENTÍFICA/LÓGICA 2]
- [RAZÃO CIENTÍFICA/LÓGICA 3]

Por que ninguém fala sobre isso:
- [RAZÃO - indústria, ignorância, interesse]
```

---

## Step 2: The Hook (First 60 Seconds)

### Hook Statistics

```yaml
hook_data:
  attention_span: "8 segundos médios"
  decision_point: "Primeiros 5-10 segundos"
  drop_off: "50% saem nos primeiros 30s se não houver hook"

critical_elements:
  - "Pattern interrupt (inesperado)"
  - "Relevância (fala com eles)"
  - "Curiosidade (quer saber mais)"
  - "Promessa (benefício claro)"
```

### 8 Hook Formulas

```yaml
hook_formulas:

  1_bold_claim:
    formula: "O que vou compartilhar vai [RESULTADO BOLD]"
    example: |
      "O que vou compartilhar nos próximos 12 minutos
      ajudou 47.392 pessoas a perder em média 23kg
      em apenas 6 semanas."
    best_for: "Resultados comprovados com números"

  2_question_hook:
    formula: "Você já [FRUSTRAÇÃO RELATÁVEL]?"
    example: |
      "Você já sentiu que não importa qual dieta tenta,
      o peso sempre volta? E se eu te dissesse que
      o problema não é a dieta?"
    best_for: "Dores emocionais comuns"

  3_enemy_hook:
    formula: "[AUTORIDADE/INDÚSTRIA] não quer que você saiba isso"
    example: |
      "A indústria de dietas tem escondido isso de você
      por décadas... porque se você soubesse, nunca
      mais compraria outro suplemento."
    best_for: "Narrativas de conspiração/revelação"

  4_discovery_hook:
    formula: "Eu descobri [COISA ESPECÍFICA] que [RESULTADO]"
    example: |
      "Eu recentemente descobri um ritual de 2 minutos
      que derrete gordura abdominal enquanto você dorme.
      E não, não é exercício."
    best_for: "Novidades, descobertas recentes"

  5_story_hook:
    formula: "Em [ANO], eu [SITUAÇÃO]... então algo mudou"
    example: |
      "Em 2019, eu estava 30kg acima do peso, pré-diabético,
      e tinha desistido de tudo... até que tropecei em algo
      que mudou minha vida completamente."
    best_for: "Stories pessoais de transformação"

  6_number_hook:
    formula: "[NÚMERO ESPECÍFICO] [PESSOAS] já [RESULTADO]"
    example: |
      "Mais de 127.000 pessoas já usaram este método
      para parar de fumar em menos de 7 dias.
      Sem remédios, sem patches, sem força de vontade."
    best_for: "Prova social massiva"

  7_warning_hook:
    formula: "Se você [FAZ X], precisa ver isso"
    example: |
      "Se você ainda está comendo grãos 'integrais saudáveis',
      você PRECISA ver isso antes da sua próxima refeição.
      O que vou mostrar pode salvar sua vida."
    best_for: "Alertas, urgência"

  8_myth_buster_hook:
    formula: "Tudo que te disseram sobre [TÓPICO] está errado"
    example: |
      "Tudo que você ouviu sobre construir músculo depois
      dos 40 está completamente errado. E posso provar
      em menos de 15 minutos."
    best_for: "Contrarian views, re-educação"
```

### Hook Script Template

```markdown
## HOOK [00:00 - 01:00]

[VISUAL: Close no apresentador ou texto em tela]
[TOM: Intrigante, confiante]

"[HOOK FORMULA - escolha uma das 8 acima]"

[PAUSA: 2 segundos]

"Nos próximos [X] minutos, vou te mostrar:

✓ [PROMESSA 1 - resultado específico]
✓ [PROMESSA 2 - sem objeção comum]
✓ [PROMESSA 3 - em timeframe atrativo]

Mas primeiro, preciso te contar uma coisa que ninguém fala..."

[TRANSIÇÃO para Problem Amplification]
```

---

## Step 3: Problem Amplification

### The Pain Stack Technique

```yaml
pain_stack:

  level_1_surface:
    what: "O problema óbvio"
    example: "Você está acima do peso"

  level_2_daily:
    what: "Como afeta o dia a dia"
    example: "Acorda cansado, roupas não servem, evita espelhos"

  level_3_social:
    what: "Como outros percebem"
    example: "Os olhares, o julgamento, sentir-se invisível"

  level_4_future:
    what: "O que acontece se nada mudar"
    example: "Diabetes, doença cardíaca, morte precoce"

  level_5_identity:
    what: "Quem eles se tornaram"
    example: "Você se tornou alguém que não reconhece"
```

### Problem Amplification Script

```markdown
## PROBLEM AMPLIFICATION [01:00 - 06:00]

[VISUAL: B-roll de situações frustrantes ou texto emocional]
[TOM: Empático, não julgador]

"Se você está assistindo isso, provavelmente conhece bem essa sensação:

Você acorda de manhã, olha no espelho, e pensa... [PENSAMENTO NEGATIVO].

[PAUSA]

Talvez você já tenha tentado [SOLUÇÃO COMUM 1].
Funcionou por um tempo... mas depois? [RESULTADO NEGATIVO].

Ou talvez [SOLUÇÃO COMUM 2].
Mesma história. [FRUSTRAÇÃO].

E o pior é que cada vez que você tenta e falha,
uma vozinha na sua cabeça diz: '[CRENÇA LIMITANTE]'.

[TOM: Mais sério]

E se você não resolver isso agora, sabe o que acontece?

[CONSEQUÊNCIA 1 - curto prazo]
[CONSEQUÊNCIA 2 - médio prazo]
[CONSEQUÊNCIA 3 - longo prazo]

Mas aqui está a verdade que ninguém te conta:

O problema NÃO é [O QUE ELES PENSAM].
O problema REAL é [ROOT CAUSE]...

E foi exatamente isso que descobri depois de [EXPERIÊNCIA]."

[TRANSIÇÃO para Origin Story]
```

### "You" Language Density

Princípio do método de Jon Benson: não tenha medo de usar a palavra 'você' em excesso nem de quebrar regras de gramática.

**Densidade recomendada:** "Você" a cada 2-3 frases.

---

## Step 4: Origin Story

### Hero's Journey Simplified

```yaml
origin_story_structure:

  relatable_beginning:
    purpose: "Mostrar que você era como eles"
    elements:
      - "Mesmas lutas"
      - "Mesmas dúvidas"
      - "Mesmas tentativas falhas"
    tone: "Vulnerável, honesto"

  rock_bottom:
    purpose: "Ponto dramático baixo"
    elements:
      - "Momento/evento específico"
      - "Breaking point emocional"
      - "O que estava em jogo"
    tone: "Raw, emocional"

  catalyst:
    purpose: "O que triggou a mudança"
    elements:
      - "Descoberta inesperada"
      - "Conhecer alguém"
      - "Breakthrough de pesquisa"
    tone: "Pivotal, surpreendente"

  discovery:
    purpose: "A solução emergiu"
    elements:
      - "Testar e refinar"
      - "Primeiros resultados"
      - "Percepção de que poderia ajudar outros"
    tone: "Excitado, revelador"

  transformation:
    purpose: "Onde você está agora"
    elements:
      - "Resultados específicos alcançados"
      - "Nova identidade/vida"
      - "Missão de ajudar outros"
    tone: "Confiante, generoso"
```

### Origin Story Script Template

```markdown
## ORIGIN STORY [06:00 - 12:00]

[VISUAL: Fotos pessoais, antes/depois se disponível]
[TOM: Pessoal, íntimo]

"Deixa eu te contar como tudo começou...

[RELATABLE BEGINNING]
[X] anos atrás, eu estava exatamente onde você está agora.

Eu era [SITUAÇÃO RELATÁVEL].
Eu tentava [MÉTODOS COMUNS]... e falhava.
Eu acreditava que [CRENÇA LIMITANTE].

[PAUSA]

[ROCK BOTTOM]
Então veio o dia que mudou tudo.

Era [DATA/MOMENTO ESPECÍFICO].
[DESCREVER O MOMENTO DRAMÁTICO]
Eu me lembro de pensar: '[PENSAMENTO RAW]'.

Foi o fundo do poço.

[CATALYST]
Mas foi exatamente nesse momento que algo inesperado aconteceu.

[DESCREVER A DESCOBERTA]

No começo eu não acreditei. Mas...

[DISCOVERY]
Eu decidi testar. E os resultados foram [SURPRESA].

Em [TIMEFRAME], eu [PRIMEIRO RESULTADO].
Em [TIMEFRAME MAIOR], eu [RESULTADO MAIOR].

As pessoas começaram a perguntar: 'O que você está fazendo?'

[TRANSFORMATION]
Hoje, [DESCREVER NOVA REALIDADE].

E percebi que tinha a obrigação de compartilhar isso.
Não porque eu quero vender algo...
Mas porque sei como é estar onde você está.

E sei que existe uma saída."

[TRANSIÇÃO para Mechanism]
```

### Vulnerability Balance

```yaml
vulnerability_guidelines:

  too_little:
    problem: "Parece fake, não relatável"
    example: "Tive um pequeno problema mas resolvi rápido"

  just_right:
    effect: "Constrói confiança e conexão"
    example: "Eu devia [VALOR], meu casamento estava por um fio e eu chorava pra dormir (modelo fictício: use só a sua história real)"

  too_much:
    problem: "Vira sobre você, não sobre eles"
    example: "[Trauma dump extensivo que domina o vídeo]"

  guideline: "Compartilhe o suficiente para conectar, depois volte para a HISTÓRIA DELES"
```

---

## Step 5: Mechanism Reveal

### What Makes Your Solution Different

```markdown
## MECHANISM REVEAL [12:00 - 16:00]

[VISUAL: Diagramas, animações simples, demonstrações]
[TOM: Autoritativo, confiante]

"Agora, você deve estar se perguntando:
'Ok, mas POR QUE isso funciona?'

Ótima pergunta. Deixa eu explicar.

A razão pela qual [SOLUÇÕES COMUNS] não funcionam é porque
elas atacam [SINTOMA], não [CAUSA RAIZ].

[EXPLICAR CAUSA RAIZ]

O que descobri é um conceito que chamo de [NOME PROPRIETÁRIO].

Funciona assim:

PASSO 1: [EXPLICAÇÃO SIMPLES]
Por que importa: [CONEXÃO COM RESULTADO]

PASSO 2: [EXPLICAÇÃO SIMPLES]
Por que importa: [CONEXÃO COM RESULTADO]

PASSO 3: [EXPLICAÇÃO SIMPLES]
Por que importa: [CONEXÃO COM RESULTADO]

[SE APLICÁVEL: BACKING CIENTÍFICO]
Isso não é só teoria. [ESTUDO/PESQUISA/EXPERT] confirmou que
[VALIDAÇÃO DO MECANISMO].

[TOM: Revelador]
É por isso que mesmo pessoas que [SITUAÇÃO DIFÍCIL]
conseguiram [RESULTADO] usando este método.

Não é mágica. É [CIÊNCIA/LÓGICA/SISTEMA]."

[TRANSIÇÃO para Proof]
```

---

## Step 6: Proof Stack

### Hierarchy of Proof

```yaml
proof_hierarchy:

  tier_1_highest:
    - "Depoimentos em vídeo (rosto na câmera)"
    - "Antes/depois com verificação"
    - "Endorsements de terceiros (mídia, experts)"

  tier_2_strong:
    - "Depoimentos escritos com fotos"
    - "Case studies com números específicos"
    - "Validação científica/expert"

  tier_3_supporting:
    - "Contagem de usuários/estatísticas"
    - "Anos no mercado"
    - "Certificações/credenciais"

  tier_4_implied:
    - "Qualidade de produção"
    - "Logos de marcas"
    - "Profissionalismo do site"
```

### Proof Script Template

```markdown
## PROOF STACK [16:00 - 20:00]

[VISUAL: Depoimentos, screenshots, logos]
[TOM: Factual, confiante]

"Agora, você não precisa acreditar em mim.
Veja o que [TIPO DE PESSOA] está dizendo:

[DEPOIMENTO 1 - VÍDEO IDEAL]
'[NOME]' era [SITUAÇÃO ANTES].
Depois de [TEMPO], [RESULTADO ESPECÍFICO].

[B-ROLL ou TEXT: Screenshot do depoimento]

E não foi só [ELE/ELA]...

[DEPOIMENTO 2]
'[NOME]' de [LOCAL] conseguiu [RESULTADO] em [TEMPO].

[DEPOIMENTO 3]
'[NOME]', [SITUAÇÃO ESPECÍFICA], agora [RESULTADO].

[PAUSA]

Na verdade, até agora, [NÚMERO] pessoas usaram este método.
E a taxa de sucesso é de [PORCENTAGEM].

[SE APLICÁVEL: VALIDAÇÃO EXTERNA]
Isso foi reconhecido por [MÍDIA/EXPERT/INSTITUIÇÃO]...

[VISUAL: Logos, screenshots de menções]

Mas o mais importante: funciona para pessoas REAIS,
com vidas REAIS, e desafios REAIS.

Pessoas exatamente como você."

[TRANSIÇÃO para Solution]
```

### Testimonial Structure

```yaml
testimonial_ideal_structure:
  before: "Antes de [PRODUTO], eu era [SITUAÇÃO ESPECÍFICA]..."
  doubt: "Eu estava cético porque [OBJEÇÃO ESPECÍFICA]..."
  decision: "Mas decidi tentar porque [RAZÃO]..."
  experience: "Em [TIMEFRAME], notei [RESULTADO ESPECÍFICO]..."
  after: "Agora eu [NOVA REALIDADE/RESULTADO]..."
  recommend: "Conto pra todo mundo porque [RAZÃO]..."
```

---

## Step 7: Solution Reveal

### Introducing the Product

```markdown
## SOLUTION REVEAL [20:00 - 22:00]

[VISUAL: Logo do produto, imagem principal]
[TOM: Generoso, excitado]

"E é exatamente por isso que criei [NOME DO PRODUTO].

[NOME DO PRODUTO] é [DESCRIÇÃO EM UMA FRASE].

É o sistema completo que te leva de [PONTO A] para [PONTO B]
sem [OBJEÇÃO 1], sem [OBJEÇÃO 2], em [TIMEFRAME].

Aqui está tudo que você recebe quando entra hoje..."

[TRANSIÇÃO para Offer Stack]
```

---

## Step 8: Offer Stack

### Value Stack Psychology

```yaml
value_stack_principles:

  anchor_high:
    what: "Comece com itens de maior valor"
    why: "Define baseline de percepção"

  individual_values:
    what: "Atribua valor em R$ para cada componente"
    why: "Cria comparação tangível"

  justify_values:
    what: "Explique por que cada item vale aquele valor"
    why: "Torna valores críveis"

  calculate_total:
    what: "Some tudo visualmente"
    why: "Cria contraste massivo com preço"

  reveal_price_last:
    what: "Mostre investimento real por último"
    why: "Parece uma pechincha vs valor total"
```

### Offer Stack Script Template

```markdown
## OFFER STACK [22:00 - 27:00]

[VISUAL: Boxes visuais, checklists, valores]
[TOM: Generoso, justo]

"Deixa eu te mostrar tudo que está incluído:

┌─────────────────────────────────────────────────────────────────┐
│                    TUDO QUE VOCÊ RECEBE                         │
├─────────────────────────────────────────────────────────────────┤

📦 PROGRAMA PRINCIPAL: [NOME]
   [O que é / resultado que entrega]
   Valor: R$ [VALOR]

📦 MÓDULO 1: [NOME]
   [Descrição / resultado]
   Valor: R$ [VALOR]

📦 MÓDULO 2: [NOME]
   [Descrição / resultado]
   Valor: R$ [VALOR]

📦 MÓDULO 3: [NOME]
   [Descrição / resultado]
   Valor: R$ [VALOR]

───────────────────────────────────────────────────────────────────

MAS ESPERA... SE VOCÊ ENTRAR HOJE, TAMBÉM RECEBE:

🎁 BÔNUS #1: [NOME] (Apenas para quem entra hoje)
   [O que é / por que vale]
   Valor: R$ [VALOR]

🎁 BÔNUS #2: [NOME]
   [O que é / por que vale]
   Valor: R$ [VALOR]

🎁 BÔNUS #3: [NOME]
   [O que é / por que vale]
   Valor: R$ [VALOR]

═══════════════════════════════════════════════════════════════════

VALOR TOTAL: R$ [SOMA DE TUDO]

SEU INVESTIMENTO HOJE: R$ [PREÇO REAL]

VOCÊ ECONOMIZA: R$ [DIFERENÇA] ([X]%)
└─────────────────────────────────────────────────────────────────┘

[PAUSA]

'Mas e se não funcionar pra mim?'

Ótima pergunta. Por isso ofereço a Garantia [NOME]:

[DETALHES DA GARANTIA]

Isso significa: o risco é TODO MEU.
Se em [DIAS], por QUALQUER motivo, você não estiver satisfeito,
basta enviar um email e devolvemos 100% do seu investimento.

Sem perguntas. Sem burocracia."

[TRANSIÇÃO para Close]
```

---

## Step 9: The Close

### Triple Close Framework

```yaml
triple_close:

  logic_close:
    purpose: "Apelar para mente racional"
    technique: "Mostrar ROI, matemática, comparação de valor"

  fear_close:
    purpose: "O que perdem se não agirem"
    technique: "Future pacing negativo"

  urgency_close:
    purpose: "Criar razão para agir AGORA"
    technique: "Escassez legítima"
```

### Close Script Template

```markdown
## CLOSE [27:00 - 30:00]

[VISUAL: Botão de CTA visível, countdown se aplicável]
[TOM: Urgente mas sincero]

**CLOSE #1: LÓGICA**

"Vamos fazer a matemática:

Você está investindo R$ [PREÇO] para receber R$ [VALOR TOTAL] em valor.

Isso é um retorno de [X]x ANTES de implementar qualquer coisa.

Se isso te ajudar a conseguir [RESULTADO MÍNIMO], já pagou [X] vezes
o investimento.

A matemática faz sentido, não faz?

[PAUSA]

**CLOSE #2: MEDO**

Mas aqui está o que me preocupa...

O que acontece se você fechar essa página sem agir?

[PAUSA]

Daqui 6 meses, você está exatamente onde está agora.
Ainda lidando com [PROBLEMA].
Ainda frustrado com [DOR].
Ainda querendo [RESULTADO] mas não tendo.

Eu sei como isso é. Eu já estive aí.

A pergunta não é 'posso investir nisso?'
A pergunta é 'posso me dar ao luxo de NÃO investir?'

[PAUSA]

**CLOSE #3: URGÊNCIA**

E aqui está por que você precisa decidir AGORA:

⏰ [URGÊNCIA 1 - ex: Bônus X só hoje]
⏰ [URGÊNCIA 2 - ex: Preço sobe amanhã]
⏰ [URGÊNCIA 3 - ex: Vagas limitadas]

Essas condições são REAIS. Não é tática. É realidade.

**CTA FINAL**

Então aqui está o que fazer agora:

1️⃣ Clica no botão abaixo deste vídeo
2️⃣ Preenche o formulário simples
3️⃣ Você recebe acesso IMEDIATO a tudo

É isso. Em menos de 2 minutos, você está dentro.

E lembra: você tem a Garantia [NOME].
Zero risco. Toda a recompensa.

O botão está logo abaixo.

Clica agora.

Eu te vejo do outro lado."

[FIM]
```

---

## Copywriter Styles for VSL

### Style 1: Jon Benson (Recommended)

```yaml
benson_style:
  characteristics:
    - "Formato text-on-screen original"
    - "Emocionalmente driven"
    - "Conversacional, casual"
    - "Story-heavy"
    - "Vulnerabilidade relatável"

  content_ratio: "60% conteúdo / 40% oferta"

  best_for:
    - "Health/fitness"
    - "Make money online"
    - "Self-improvement"
    - "Produtos digitais"

  signature_techniques:
    - "3X Formula"
    - "Saturação de 'você'"
    - "Cliff-hanger transitions"
    - "Pausas dramáticas"
```

### Style 2: Frank Kern

```yaml
kern_style:
  characteristics:
    - "Laid back, casual"
    - "Quase anti-venda"
    - "Stories pessoais dominantes"
    - "Soft close"
    - "Autenticidade > polish"

  content_ratio: "70% conteúdo / 30% oferta"

  best_for:
    - "Coaching"
    - "Serviços B2B"
    - "Marcas pessoais"
    - "Audiências sofisticadas"

  signature_techniques:
    - "Pre-frame de 'não vou vender muito'"
    - "Histórias pessoais extensivas"
    - "Oferta como 'se fizer sentido'"
```

### Style 3: Dan Kennedy

```yaml
kennedy_style:
  characteristics:
    - "Direto, sem enrolação"
    - "Urgência desde o início"
    - "Escassez pesada"
    - "CTA agressivo"
    - "Value stacking emphasis"

  content_ratio: "40% conteúdo / 60% oferta"

  best_for:
    - "Ofertas de resposta direta"
    - "Deals time-sensitive"
    - "Compradores experientes"

  signature_techniques:
    - "'Não é pra todo mundo'"
    - "Desqualificação ativa"
    - "Take it or leave it"
```

---

## Script Formatting Conventions

### Timestamps

```markdown
[00:00] - Início de seção
[00:30] - Timestamp específico
```

### Direction Notes

```markdown
[TOM: descrição] - Como falar
[PAUSA: Xs] - Pausas estratégicas
[ÊNFASE: palavra] - O que destacar
[VISUAL: descrição] - O que mostrar
[B-ROLL: descrição] - Cortes visuais
[MÚSICA: descrição] - Mudanças de música
```

### Transitions

```markdown
---TRANSIÇÃO---
[Descrição da transição]
---
```

---

## VSL Timing Guide by Duration

### 5-Minute VSL (Low Ticket)

```yaml
timing_5min:
  hook: "00:00-00:15"
  problem: "00:15-00:45"
  mechanism: "00:45-01:30"
  proof: "01:30-02:00"
  offer: "02:00-04:00"
  close: "04:00-05:00"
```

### 15-Minute VSL (Mid Ticket)

```yaml
timing_15min:
  hook: "00:00-01:00"
  problem: "01:00-03:30"
  origin_story: "03:30-06:30"
  mechanism: "06:30-08:30"
  proof: "08:30-10:30"
  offer: "10:30-13:30"
  close: "13:30-15:00"
```

### 30-Minute VSL (High Ticket)

```yaml
timing_30min:
  hook: "00:00-01:00"
  problem: "01:00-06:00"
  origin_story: "06:00-12:00"
  mechanism: "12:00-16:00"
  proof: "16:00-20:00"
  solution: "20:00-22:00"
  offer: "22:00-27:00"
  close: "27:00-30:00"
```

---

## Production Guidelines

### Audio Best Practices

```yaml
audio_guidelines:

  pacing:
    - "Mais lento que conversa normal"
    - "Pausas após pontos-chave"
    - "Variar ritmo para ênfase"

  tone_by_section:
    hook: "Energético, attention-grabbing"
    problem: "Empático, compreensivo"
    story: "Pessoal, vulnerável"
    mechanism: "Autoritativo, confiante"
    proof: "Factual, impressionado"
    offer: "Generoso, excitado"
    close: "Urgente, sincero"

  technical:
    - "Microfone profissional"
    - "Ambiente silencioso"
    - "Compressão leve, EQ"
    - "Volume consistente"
```

### Visual Best Practices (Text-on-Screen)

```yaml
visual_guidelines:

  typography:
    - "Fontes sans-serif (Arial, Helvetica)"
    - "Alto contraste"
    - "Grande o suficiente para mobile"
    - "2-3 linhas máximo por slide"

  timing:
    - "Palavras aparecem sincronizadas"
    - "Permitir tempo para ler"
    - "Destacar palavras-chave com cor/bold"

  pacing:
    - "Novo slide a cada 3-5 segundos"
    - "Pattern interrupt com layouts diferentes"
    - "Imagens/gráficos a cada 30-60 segundos"
```

---

## Output Deliverables

```yaml
deliverables:

  primary:
    - complete_script: |
        Script completo com todas as falas
        Timestamps por seção
        Notas de direção integradas

    - timing_guide: |
        Breakdown de tempo por seção
        Checkpoints de engajamento

  secondary:
    - hook_variations: |
        3-5 hooks alternativos para teste
        Diferentes fórmulas aplicadas

    - proof_script: |
        Scripts para depoimentos
        Estrutura sugerida para cases

    - direction_notes: |
        Compilado de notas visuais/tom
        Recomendações de produção

  optional:
    - slide_outline: |
        Títulos de todos os slides
        Estrutura visual sugerida

    - music_guide: |
        Recomendações de música por seção
        Mood board sonoro
```

---

## Quality Checklist

### Hook Checklist

```yaml
hook_checklist:
  - [ ] Prende atenção em <5 segundos?
  - [ ] Pattern interrupt presente?
  - [ ] Promessa específica e crível?
  - [ ] Curiosidade criada?
  - [ ] Relevante para avatar?
```

### Problem Checklist

```yaml
problem_checklist:
  - [ ] Avatar se identifica imediatamente?
  - [ ] Emoção é palpável?
  - [ ] Pain stack completo (5 níveis)?
  - [ ] Soluções falhas mencionadas?
  - [ ] Root cause revelado?
```

### Story Checklist

```yaml
story_checklist:
  - [ ] Vulnerabilidade real?
  - [ ] Arco claro (antes/crise/depois)?
  - [ ] Relatável para avatar?
  - [ ] Ponte para mecanismo?
```

### Mechanism Checklist

```yaml
mechanism_checklist:
  - [ ] Explicação clara e simples?
  - [ ] Nome proprietário criado?
  - [ ] Por que funciona explicado?
  - [ ] Diferenciação de alternativas?
```

### Proof Checklist

```yaml
proof_checklist:
  - [ ] Provas verificáveis?
  - [ ] Variedade de tipos?
  - [ ] Específicas (números, nomes)?
  - [ ] Distribuídas ao longo do vídeo?
```

### Offer Checklist

```yaml
offer_checklist:
  - [ ] Valor percebido > preço?
  - [ ] Cada componente com valor R$?
  - [ ] Bônus agregam valor?
  - [ ] Garantia remove risco?
  - [ ] Stack visual funciona?
```

### Close Checklist

```yaml
close_checklist:
  - [ ] Triple close presente?
  - [ ] Urgência legítima?
  - [ ] CTA claro e repetido?
  - [ ] Garantia reforçada?
```

### Technical Checklist

```yaml
technical_checklist:
  - [ ] Timing dentro do target?
  - [ ] Som bem quando lido em voz alta?
  - [ ] Notas de direção úteis?
  - [ ] Formatação consistente?
```

---

## Metrics and Benchmarks

### Key Performance Indicators

```yaml
vsl_kpis:

  play_rate:
    benchmark: "60-80% de visitantes da página"
    optimization: "Thumbnail, auto-play testing"

  watch_time:
    benchmark: "50%+ devem assistir até a oferta"
    optimization: "Melhorar hook, story, engagement"

  conversion_rate:
    low_ticket: "3-10%"
    mid_ticket: "1-5%"
    high_ticket: "0.5-2%"
    optimization: "Testar oferta, garantia, preço"

  revenue_per_view:
    calculation: "(Conversões × Preço) / Total de Views"
    use: "Comparar versões de VSL"
```

### Split Test Priority

```yaml
split_test_priority:

  highest_impact:
    1: "Hook (primeiros 60 segundos)"
    2: "Oferta/preço/garantia"
    3: "Thumbnail/headline"

  medium_impact:
    4: "Elementos de story"
    5: "Proof/testimonials"
    6: "Sequência de close"

  lower_impact:
    7: "Styling visual"
    8: "Música de fundo"
    9: "Talent de voz"
```

---

## Common VSL Mistakes

### Mistakes to Avoid

```yaml
vsl_mistakes:

  weak_hook:
    problem: "Viewers saem antes da mensagem começar"
    fix: "Testar 5-10 hooks, usar pattern interrupt"

  length_mismatch:
    problem: "VSL de 45min para produto de $27"
    fix: "Adequar tamanho ao price point"

  features_over_benefits:
    problem: "Listar o que inclui vs o que ganham"
    fix: "Traduzir cada feature em resultado"

  no_proof:
    problem: "Claims sem evidência = ceticismo"
    fix: "Stack proof ao longo, não só em uma seção"

  weak_guarantee:
    problem: "Risco fica com o comprador"
    fix: "Garantia bold que remove todo risco"

  confusing_cta:
    problem: "Viewer não sabe o que fazer"
    fix: "Instrução cristalina, repetir frequentemente"

  poor_audio:
    problem: "Áudio ruim = desconfiança instantânea"
    fix: "Investir em mic de qualidade e gravação"
```

---

## Version History

```yaml
version: "2.2"
last_updated: "2026-12-16"
changelog:
  - "2.2: Complemento reescrito em paráfrase, sem citações nem números atribuídos a Jon Benson"
  - "2.1: Adicionados Snap Suggestion, herói relutante, quadrante de persuasão e loops de curiosidade"
  - "2.0: Reescrita completa com Jon Benson 9-Step Framework"
  - "2.0: Adicionado 8 hook formulas"
  - "2.0: Pain Stack technique integrado"
  - "2.0: Origin Story structure expandido"
  - "2.0: Triple Close framework detalhado"
  - "2.0: 3 copywriter styles (Benson, Kern, Kennedy)"
  - "2.0: Timing guides por duração"
  - "2.0: Production guidelines completos"
  - "2.0: Tier 0 diagnosis adicionado"
```

---

# ═══════════════════════════════════════════════════════════════════════════
# COMPLEMENTO: MÉTODO DE VSL ASSOCIADO A JON BENSON (PARÁFRASE)
# ═══════════════════════════════════════════════════════════════════════════

> Resumo do método em palavras próprias deste squad. Não há citação literal nem dado de resultado de Jon Benson
> aqui. Para números e histórias, use só os do seu cliente, com prova.

## Os fundamentos do formato

### De onde vem

Jon Benson é associado à popularização do Video Sales Letter a partir de meados dos anos 2000. O formato nasceu
simples: texto na tela, sem imagens, lido em voz alta.

O que isso ensina para o seu roteiro:

- Mensagem vem antes de acabamento. Slide simples com roteiro forte supera vídeo bonito com roteiro fraco.
- Escreva e teste em texto antes de investir em produção.
- O ganho sobre uma carta em texto depende da oferta, do público e do tráfego. Meça no seu caso; não prometa múltiplos.

---

### Sequência em 5 passos

Escreva em segmentos de slide: um fragmento de frase por vez. Fica mais fácil de redigir e de acompanhar.

```yaml
step_1_snap_suggestion:
  name: "Snap Suggestion Opening"
  timing: "0-30 segundos"
  purpose: "Interrupção de padrão que captura atenção imediatamente"
  instrucao: |
    Abra com um erro de padrão: algo que não combina com o que a pessoa espera.
    Mostre o diferencial da oferta nos primeiros 10 slides.
    Dê um motivo para continuar assistindo.

step_2_problem_amplification:
  name: "Problem Amplification"
  timing: "30 segundos - 3 minutos"
  purpose: "Aprofundar a dor com empatia, não com manipulação"
  instrucao: |
    Mostre que entende a dificuldade, com detalhes específicos.
    Descreva como a pessoa se sente hoje.
    Ela deve se sentir compreendida, não atacada.

step_3_reluctant_hero:
  name: "Reluctant Hero Story"
  timing: "3-8 minutos"
  purpose: "Criar proximidade por vulnerabilidade compartilhada"
  instrucao: |
    Conte a origem de alguém que não era diferente do público.
    Mostre o momento difícil antes da virada, em cenas visuais.
    Use somente a história real de quem fala.

step_4_solution_preview:
  name: "Solution Preview"
  timing: "8-12 minutos"
  purpose: "Mostrar o que é possível sem revelar tudo"
  instrucao: |
    Antecipe a transformação e mostre resultados reais e comprovados de clientes.
    Abra perguntas sobre o COMO e deixe a resposta para a oferta.

step_5_ethical_close:
  name: "Offer & Ethical Close"
  timing: "12-20 minutos"
  purpose: "Apresentar a oferta com urgência verdadeira"
  instrucao: |
    Apresente a oferta com clareza, some os itens de valor e inclua a garantia.
    Use limitações reais, nunca escassez inventada.
    Termine com uma única chamada para ação.
```

---

### 3X Formula: estrutura em 3 atos

```yaml
formula_3x:
  act_1_hook:
    name: "The Hook"
    duration: "Primeiros 20% da VSL"
    purpose: "Capturar atenção e criar desejo de assistir"
    elements:
      - "Snap suggestion (interrupção de padrão)"
      - "Grande promessa"
      - "Abertura do loop de curiosidade"
      - "Qualificação do público"
    principio: "A atenção se ganha ou se perde nos primeiros segundos."

  act_2_story:
    name: "The Story"
    duration: "60% do meio da VSL"
    purpose: "Construir proximidade, credibilidade e conexão emocional"
    elements:
      - "Jornada do herói relutante"
      - "Amplificação do problema"
      - "Momento da descoberta"
      - "Prévia da solução"
      - "Prova social integrada"
    principio: "A história faz boa parte da venda; não tenha pressa."

  act_3_close:
    name: "The Close"
    duration: "20% finais da VSL"
    purpose: "Converter quem assiste em comprador, com persuasão ética"
    elements:
      - "Apresentação da oferta"
      - "Soma de valor"
      - "Garantia"
      - "Urgência verdadeira"
      - "Chamada para ação"
      - "Ganchos de P.S."
    principio: "Deixe a decisão fácil e o próximo passo claro."
```

---

### Snap Suggestion: técnica de abertura

Uma interrupção de padrão logo no início tira a pessoa do piloto automático e faz com que ela preste atenção.

| Tipo | Padrão | Mecanismo |
|------|--------|-----------|
| Contradição | "E se tudo o que você sabe sobre [tema] estiver deixando você [pior]?" | Desafia crença existente |
| Promessa improvável | "Como eu [resultado real] usando [método inesperado]" | Parece bom demais, e a prova vem em seguida |
| Tabu | "O que o [setor] não costuma contar sobre [tema]" | Apelo do conhecimento pouco falado |
| Erro de padrão | "Vou explicar por que talvez você NÃO deva comprar isto" | Fala inesperada para um vendedor |
| Compressão de tempo | "Nos próximos 7 minutos, você vai descobrir..." | Prazo específico cria compromisso |

---

### Herói relutante: 5 momentos

As pessoas se conectam com quem já esteve onde elas estão, e não com heróis perfeitos.

```yaml
five_beats:
  beat_1_the_pit:
    name: "The Pit"
    purpose: "Mostrar o ponto mais baixo"
    instruction: "Seja específico. Detalhe gera credibilidade."
    exemplo_ilustrativo: "Eu devia dinheiro, estava sozinho e sem saúde"

  beat_2_the_struggle:
    name: "The Struggle"
    purpose: "Mostrar tentativas que falharam"
    instruction: "Liste o que foi tentado e não funcionou; de preferência, o mesmo que o público já tentou"

  beat_3_accidental_discovery:
    name: "The Accidental Discovery"
    purpose: "A virada parece não planejada"
    instruction: "A descoberta deve soar natural, não calculada"

  beat_4_transformation:
    name: "The Transformation"
    purpose: "Mostrar mudança gradual e crível"
    instruction: "Não faça parecer instantâneo: mostre o processo"

  beat_5_the_mission:
    name: "The Mission"
    purpose: "Por que você está compartilhando isso"
    instruction: "Ligue a missão a ajudar quem está onde você já esteve"
```

---

### Tempo e ritmo

**Por slide:**
- Novo slide a cada 3 a 5 segundos
- Interrupção de padrão a cada 30 a 60 segundos
- Imagem ou gráfico a cada 30 a 60 segundos

**Por seção (VSL de 15 a 20 min):**

| Seção | Timing | Propósito |
|-------|--------|-----------|
| Snap Suggestion | 0:00-0:30 | Gancho imediato |
| Problema | 0:30-3:00 | Amplificar a dor |
| História | 3:00-8:00 | Conectar pela vulnerabilidade |
| Prévia da solução | 8:00-12:00 | Criar desejo |
| Oferta e fechamento | 12:00-20:00 | Converter |

---

### Quadrante de persuasão: pesquisa antes do roteiro

```yaml
persuasion_quadrant:
  wants: "O que a pessoa deseja conscientemente?"
  needs: "O que ela realmente precisa (pode ser diferente do que deseja)?"
  fears: "O que tira o sono dela?"
  actions: "O que ela já tentou?"

  application_sequence:
    1: "Abra pelo que ela DESEJA"
    2: "Reconheça os MEDOS"
    3: "Valide o que ela já TENTOU"
    4: "Entregue o que ela PRECISA"
```

---

### Loops de curiosidade

Um loop aberto só se fecha para quem continua assistindo. Cinco tipos:

1. **Mistério:** "Já vou mostrar [item], mas antes..."
2. **Provocação:** "Uma única coisa fez toda a diferença..."
3. **Alerta:** "Antes de tentar isso, você precisa saber..."
4. **Contraste:** "Isto não tem nada a ver com [o que já tentaram]..."
5. **Bastidor:** "O que quase ninguém do [setor] comenta..."

**Aplicação:** abra 2 ou 3 loops no primeiro minuto, feche aos poucos e feche TODOS antes da chamada para ação.

---

### Técnicas de linguagem, com limite ético

| Técnica | Descrição | Exemplo |
|---------|-----------|---------|
| Comando embutido | Instrução dentro de uma frase | "LEMBRE-SE de garantir a sua cópia hoje" |
| Pressuposição | Suposição embutida | "Quando você começar a ver resultados..." |
| Projeção de futuro | Visualização | "Imagine-se daqui a 90 dias, diante do espelho..." |
| Sequência de acordo | Construir concordância | "Você já tentou dietas antes, não é?" |
| Ênfase | Destaque em palavras-chave | "A ÚNICA coisa que você precisa saber..." |

**Limite:** essas técnicas amplificam a mensagem. Não use para vender algo que não entrega valor.

---

### Regras de persuasão ética

1. Não prometa o que não pode entregar.
2. Use escassez real, nunca urgência falsa.
3. Conte histórias verdadeiras, com autorização de quem aparece nelas.
4. Fale da dor para ajudar, não para manipular.
5. Conecte-se aos valores da pessoa; não explore o medo.
6. O objetivo é servir, não só vender.
7. Todo número precisa de prova e, quando for resultado de cliente, do aviso de que não é típico nem garantido.

---

*Task Version: 2.2*
*Framework: VSL em 9 etapas, com complemento em paráfrase*
