---
name: "pdf-design"
description: "Gera documentos PDF com qualidade de design profissional via HTML+CSS+WeasyPrint. Reports, propostas, playbooks, SOWs, ebooks."
version: "1.0.0"
owner_squad: "infra-ops"
megabrain_tier: "Tier1"
context: conversation
agent: general-purpose
user-invocable: true
argument-hint: "[tipo: report|proposta|playbook|sow|ebook]"
---

# PDF Design Skill

> **Auto-Trigger:** Quando usuario pede para gerar PDF, criar documento PDF, exportar como PDF com design
> **Keywords:** "gerar pdf", "gerar um pdf", "criar pdf", "criar um pdf", "documento pdf", "exportar pdf", "weasyprint", "pdf design"
> **Prioridade:** MÉDIA
> **Tools:** Write, Bash, Read

> **Gerar documentos PDF com qualidade de design profissional -- nao "AI slop".**

---

## Quando Usar Esta Skill

Use sempre que precisar criar documentos PDF que exigem:
- Layout profissional (reports, propostas, playbooks, SOWs, ebooks)
- Design visual de qualidade (nao generico)
- Tipografia intencional
- Hierarquia visual clara

## Quando NAO Ativar

- Manipulacao tecnica de PDFs existentes (merge, split, extracao)
- Leitura de PDFs (usar Read tool)
- Screenshots ou capturas de tela
- Documentos simples que nao precisam de design (usar Markdown)

---

## Arquitetura de Geracao

```
CONTEUDO (Markdown/Texto)
        |
        v
TEMPLATE HTML + CSS (Estrutura + Tipografia + Layout)
        |
        v
WEASYPRINT (HTML -> PDF)
        |
        v
PDF FINAL (Alta Fidelidade)
```

**Por que HTML+CSS + WeasyPrint?**
- Controle total sobre tipografia, grids, cores
- CSS moderno (flexbox, grid, custom properties)
- Suporte a @page, @media print, page-break
- Fontes customizadas via @font-face
- Resultado consistente e profissional

---

## PRINCIPIOS DE DESIGN -- CRITICO

### A Regra de Ouro: Nao Seja Generico

O maior erro e criar documentos que parecem "feitos por IA" -- templates genericos, cores sem personalidade, tipografia previsivel.

**NUNCA USE:**
- Inter, Roboto, Arial, system fonts (sao o "Arial do AI")
- Gradientes roxos em fundo branco (cliche de SaaS)
- Layouts simetricos previsiveis sem tensao visual
- Cores distribuidas igualmente sem hierarquia
- Bordas arredondadas genericas em tudo

**SEMPRE BUSQUE:**
- Fontes com personalidade que servem ao contexto
- Paletas intencionais com dominancia clara + acentos precisos
- Assimetria controlada, espaco negativo generoso
- Uma escolha memoravel que define o documento

---

### 1. TIPOGRAFIA -- O Fundamento

Tipografia e 80% do design de documentos. Acerte isso e o resto segue.

#### Pareamento de Fontes

```
DISPLAY (Titulos)          BODY (Corpo)
-----------------          -------------
Instrument Serif    --->   Instrument Sans
Young Serif         --->   Work Sans
Gloock              --->   DM Mono
Crimson Pro         --->   IBM Plex Sans
Bricolage Grotesque --->   IBM Plex Serif
```

**Regras:**
- Maximo 2 familias por documento (3 se incluir monospace para codigo)
- Display font = personalidade, impacto
- Body font = legibilidade, neutralidade elegante
- Contraste de peso: Display em 600-700, Body em 400-500

#### Escala Tipografica

Use uma escala matematica, nao numeros aleatorios:

```css
/* Escala 1.25 (Major Third) -- Elegante, contida */
--text-xs:   0.64rem;   /* 10.24px */
--text-sm:   0.8rem;    /* 12.8px */
--text-base: 1rem;      /* 16px */
--text-lg:   1.25rem;   /* 20px */
--text-xl:   1.563rem;  /* 25px */
--text-2xl:  1.953rem;  /* 31.25px */
--text-3xl:  2.441rem;  /* 39px */
--text-4xl:  3.052rem;  /* 48.83px */

/* Escala 1.333 (Perfect Fourth) -- Mais dramatica */
--text-xs:   0.563rem;
--text-sm:   0.75rem;
--text-base: 1rem;
--text-lg:   1.333rem;
--text-xl:   1.777rem;
--text-2xl:  2.369rem;
--text-3xl:  3.157rem;
--text-4xl:  4.209rem;
```

#### Line Height & Spacing

```css
/* Titulos: mais apertado */
h1, h2, h3 { line-height: 1.1 - 1.2; }

/* Corpo: mais respiracao */
p, li { line-height: 1.5 - 1.7; }

/* Espaco entre paragrafos */
p + p { margin-top: 1em; }

/* Espaco antes de headings */
h2, h3 { margin-top: 2em; }
```

---

### 2. COR -- Intencao, Nao Decoracao

#### Estrutura de Paleta

```
DOMINANTE (70%)     |  SECUNDARIA (25%)  | ACENTO (5%)
Background, corpo   |  Headers, boxes    | CTAs, links
Neutro ou suave     |  Complementar      | Contraste
```

#### Paletas Recomendadas

```css
/* EXECUTIVE DARK -- Propostas B2B, SOWs */
--bg-primary: #0A0A0B;
--bg-secondary: #141416;
--text-primary: #FAFAFA;
--text-secondary: #A1A1A6;
--accent: #D4AF37;        /* Ouro */
--accent-subtle: #1C1A14;

/* EDITORIAL LIGHT -- Reports, Playbooks */
--bg-primary: #FDFCFB;
--bg-secondary: #F5F3EF;
--text-primary: #1A1A1A;
--text-secondary: #666666;
--accent: #C41E3A;        /* Vermelho editorial */
--accent-subtle: #FFF5F5;

/* TECH MINIMAL -- Documentacao, Specs */
--bg-primary: #FFFFFF;
--bg-secondary: #F8F9FA;
--text-primary: #111827;
--text-secondary: #6B7280;
--accent: #2563EB;        /* Azul tech */
--accent-subtle: #EFF6FF;

/* WARM PREMIUM -- Ebooks, Guias */
--bg-primary: #FAF8F5;
--bg-secondary: #F0EBE3;
--text-primary: #2D2A26;
--text-secondary: #78716C;
--accent: #B45309;        /* Ambar */
--accent-subtle: #FEF3C7;
```

---

### 3. LAYOUT & ESPACAMENTO -- Respiracao

#### Sistema de Espacamento (8px base)

```css
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
--space-12: 3rem;     /* 48px */
--space-16: 4rem;     /* 64px */
--space-24: 6rem;     /* 96px */
```

#### Margens de Pagina

```css
@page {
    size: A4;
    margin: 2.5cm 2cm 2.5cm 2cm;  /* Generoso, profissional */

    @bottom-center {
        content: counter(page);
        font-size: 9pt;
        color: var(--text-secondary);
    }
}

/* Para documentos premium, margens ainda maiores */
@page premium {
    margin: 3cm 2.5cm;
}
```

#### Grid e Alinhamento

```css
/* Conteudo em coluna unica com maximo confortavel */
.content {
    max-width: 65ch;  /* Ideal para leitura */
    margin: 0 auto;
}

/* Duas colunas para comparacoes */
.two-col {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--space-8);
}

/* Sidebar para callouts */
.with-sidebar {
    display: grid;
    grid-template-columns: 1fr 280px;
    gap: var(--space-12);
}
```

---

### 4. HIERARQUIA VISUAL -- Guiar o Olho

O leitor deve saber instantaneamente:
1. O que e mais importante (titulo)
2. Como o conteudo esta organizado (secoes)
3. Onde estao as informacoes-chave (destaques)

#### Tecnicas de Hierarquia

```css
/* CONTRASTE DE PESO */
h1 { font-weight: 700; }
h2 { font-weight: 600; }
p  { font-weight: 400; }

/* CONTRASTE DE COR */
h1, h2 { color: var(--text-primary); }
p      { color: var(--text-secondary); }
.meta  { color: var(--text-tertiary); }

/* CONTRASTE DE ESPACO */
h1 { margin-bottom: var(--space-8); }
h2 { margin-top: var(--space-16); margin-bottom: var(--space-4); }

/* ELEMENTOS DE DESTAQUE */
.callout {
    background: var(--accent-subtle);
    border-left: 3px solid var(--accent);
    padding: var(--space-4) var(--space-6);
}

.key-metric {
    font-size: var(--text-3xl);
    font-weight: 700;
    color: var(--accent);
}
```

---

### 5. ELEMENTOS VISUAIS -- Com Proposito

#### Linhas e Divisores

```css
hr {
    border: none;
    height: 1px;
    background: var(--text-secondary);
    opacity: 0.2;
    margin: var(--space-8) 0;
}

.section-header {
    border-bottom: 2px solid var(--accent);
    padding-bottom: var(--space-2);
}
```

#### Boxes e Cards

```css
.card {
    background: var(--bg-secondary);
    padding: var(--space-6);
    border-radius: 4px;
}

.card-elevated {
    box-shadow: 0 1px 3px rgba(0,0,0,0.08),
                0 4px 12px rgba(0,0,0,0.04);
}
```

#### Tabelas

```css
table {
    width: 100%;
    border-collapse: collapse;
}

th {
    text-align: left;
    font-weight: 600;
    font-size: var(--text-sm);
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--text-secondary);
    padding: var(--space-3) var(--space-4);
    border-bottom: 2px solid var(--text-primary);
}

td {
    padding: var(--space-3) var(--space-4);
    border-bottom: 1px solid rgba(0,0,0,0.06);
}
```

---

### 6. CAPAS E PAGINAS ESPECIAIS

#### Capa de Impacto

```css
.cover {
    page: cover;
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-height: 100vh;
    padding: var(--space-16);
}

@page cover {
    margin: 0;
    background: var(--bg-primary);
}

.cover-title {
    font-size: var(--text-4xl);
    font-weight: 700;
    line-height: 1.05;
    margin-bottom: var(--space-4);
}

.cover-subtitle {
    font-size: var(--text-xl);
    color: var(--text-secondary);
    font-weight: 400;
}

.cover-meta {
    margin-top: auto;
    font-size: var(--text-sm);
    color: var(--text-tertiary);
}
```

---

## PROCESSO DE CRIACAO

### 1. Definir Direcao Estetica

Antes de escrever codigo, responda:

- **Quem vai ler?** (Executivo C-level? Tecnico? Consumidor?)
- **Qual o tom?** (Autoritativo? Amigavel? Premium? Tecnico?)
- **Uma palavra que define o documento:** (Confianca? Inovacao? Clareza? Luxo?)

### 2. Escolher Paleta e Tipografia

Baseado no tom, selecione:
- 1 fonte display + 1 fonte body
- Paleta de 5 cores (dominante, secundaria, acento, texto, texto-secundario)

### 3. Estruturar o HTML Semanticamente

```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>/* CSS inline ou link */</style>
</head>
<body>
    <section class="cover">
        <h1 class="cover-title">Titulo do Documento</h1>
        <p class="cover-subtitle">Subtitulo contextual</p>
        <div class="cover-meta">
            <span>Empresa</span>
            <span>Data</span>
        </div>
    </section>

    <section class="content">
        <h2>Secao Principal</h2>
        <p>Conteudo...</p>
    </section>
</body>
</html>
```

### 4. Aplicar CSS com Intencao

Cada linha de CSS deve ter proposito. Pergunte:
- Isso melhora a legibilidade?
- Isso reforca a hierarquia?
- Isso serve ao tom do documento?

### 5. Gerar PDF via WeasyPrint

```python
from weasyprint import HTML, CSS

html = HTML(filename='documento.html')
css = CSS(filename='styles.css')

html.write_pdf(
    'documento.pdf',
    stylesheets=[css],
    optimize_size=('fonts', 'images')
)
```

---

## CHECKLIST FINAL

Antes de entregar, verifique:

- [ ] **Tipografia consistente** -- escala matematica aplicada
- [ ] **Hierarquia clara** -- olho sabe onde ir
- [ ] **Espacamento generoso** -- documento respira
- [ ] **Cores intencionais** -- paleta com proposito
- [ ] **Sem elementos orfaos** -- page breaks controlados
- [ ] **Metadados corretos** -- titulo, autor no PDF
- [ ] **Tamanho otimizado** -- fontes e imagens comprimidas

---

## ANTI-PADROES -- O QUE NUNCA FAZER

1. **Texto centralizado em paragrafos** -- Dificulta leitura
2. **Muitas cores competindo** -- Confunde hierarquia
3. **Fontes decorativas no corpo** -- Ilegivel
4. **Bordas em tudo** -- Visual amador
5. **Gradientes sem proposito** -- Grita "feito por IA"
6. **Sombras exageradas** -- Anos 2000 chamou
7. **Texto sobre imagem sem contraste** -- Ilegivel
8. **Margens apertadas** -- Claustrofobico
9. **Misturar 4+ fontes** -- Caos visual
10. **Ignorar page breaks** -- Titulos orfaos no fim da pagina
