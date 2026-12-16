# 🌐 Translate Squad

> Squad especializado em tradução profissional com base em teoria da tradução, otimização de tokens e contextualização cultural.

## Overview

O Translate Squad combina métodos publicados da teoria da tradução com agentes funcionais para otimização de tokens e adaptação cultural. Ideal para tradução de documentação técnica, livros, código, comandos Mega Brain, e qualquer conteúdo que precise de tradução de alta qualidade.

## Capabilities

- ✅ **Tradução EN ↔ PT-BR** (extensível para qualquer par de idiomas)
- ✅ **Otimização de tokens** para contextos AI/LLM
- ✅ **Contextualização cultural** (não apenas tradução literal)
- ✅ **Localização de software** (UI, strings, documentação técnica)
- ✅ **Avaliação de qualidade** sistemática (TQA Model)
- ✅ **Consistência terminológica** via corpus

## Agent Hierarchy

### 🎯 Orchestrator

| Agent | Role |
|-------|------|
| `translate-chief` | Recebe requisições e roteia para especialista apropriado |

### 🏛️ Tier 0: Foundational (Framework Decision)

| Agent | Framework | Use When |
|-------|-----------|----------|
| `eugene-nida` | Dynamic vs Formal Equivalence | Decidir abordagem: foco no leitor ou no texto fonte |
| `hans-vermeer` | Skopos Theory | Definir propósito da tradução (objetivo > fidelidade) |

### 🎓 Tier 1: Masters (Strategy)

| Agent | Framework | Use When |
|-------|-----------|----------|
| `christiane-nord` | Text Analysis + Loyalty | Análise sistemática antes de traduzir |
| `lawrence-venuti` | Domestication vs Foreignization | Decidir estratégia cultural (adaptar vs preservar) |
| `mona-baker` | Corpus Linguistics | Consistência terminológica, projetos grandes |

### 🔧 Tier 2: Specialists (Execution)

| Agent | Framework | Use When |
|-------|-----------|----------|
| `juliane-house` | TQA Model | Avaliação de qualidade de tradução |
| `anthony-pym` | Localization/i18n | Software, UI strings, documentação técnica |

### ⚡ Functional Agents

| Agent | Role |
|-------|------|
| `token-optimizer-validator` | Otimização de tokens para contextos LLM |
| `cultural-bridge-orchestrator` | Adaptação cultural para PT-BR |

## Quick Start

```bash
# Ativar o squad
@translate-chief

# Ou ativar agente específico
@eugene-nida    # Para decidir equivalência
@anthony-pym    # Para localização de software
```

## Common Workflows

### 1. Tradução de Documentação Técnica

```
1. @translate-chief → Recebe requisição
2. @hans-vermeer → Define skopos (propósito)
3. @eugene-nida → Define equivalência (dynamic para docs)
4. @anthony-pym → Executa localização
5. @token-optimizer-validator → Otimiza tokens
6. @juliane-house → Valida qualidade
```

### 2. Tradução de Marketing (Cultural)

```
1. @translate-chief → Recebe requisição
2. @lawrence-venuti → Decide domestication strategy
3. @cultural-bridge-orchestrator → Adapta culturalmente
4. @juliane-house → Valida qualidade
```

### 3. Tradução de Livro/Conteúdo Literário

```
1. @christiane-nord → Análise textual completa
2. @eugene-nida → Define abordagem de equivalência
3. @mona-baker → Garante consistência terminológica
4. @juliane-house → Avaliação de qualidade TQA
```

## Key Concepts

### Equivalência (Nida)
- **Dynamic**: Foco no efeito no leitor (naturalidade)
- **Formal**: Foco na fidelidade ao texto fonte

### Skopos (Vermeer)
- O **propósito** da tradução determina as estratégias
- Funcionalismo: o que funciona para o objetivo é correto

### Domestication vs Foreignization (Venuti)
- **Domestication**: Adaptar para parecer nativo
- **Foreignization**: Preservar estranheza cultural

### Localization (Pym)
- Localização ≠ Tradução
- Locale = Idioma + Cultura + Economia
- Internacionalização (i18n) primeiro, depois localização (l10n)

### TQA Model (House)
- Overt vs Covert translation
- Análise de registro: Field, Tenor, Mode
- Identificação sistemática de mismatches

## Token Optimization

O `token-optimizer-validator` oferece:

- Análise de token count (antes/depois)
- Técnicas de compressão PT-BR específicas
- Validação de preservação de significado
- Relatório de otimização com métricas

**Exemplo:**
```
Original: "Você é um agente especializado que tem como objetivo..."
Optimized: "Agente especializado em..."
Reduction: 60%
```

## Cultural Bridge (PT-BR)

O `cultural-bridge-orchestrator` garante:

- Referências culturais adaptadas (Super Bowl → Brasileirão)
- Datas/números no formato brasileiro
- Tom apropriado para o público brasileiro
- Diferenciação PT-BR vs PT-PT

## Files Structure

```
squads/translate/
├── README.md                          # This file
├── config.yaml                        # Squad configuration
├── agents/
│   ├── translate-chief.md             # Orchestrator
│   ├── eugene-nida.md                 # Tier 0
│   ├── hans-vermeer.md                # Tier 0
│   ├── christiane-nord.md             # Tier 1
│   ├── lawrence-venuti.md             # Tier 1
│   ├── mona-baker.md                  # Tier 1
│   ├── juliane-house.md               # Tier 2
│   ├── anthony-pym.md                 # Tier 2
│   ├── token-optimizer-validator.md   # Functional
│   └── cultural-bridge-orchestrator.md # Functional
├── data/
│   └── minds/                         # DNA extraction files
│       ├── eugene-nida_dna.yaml
│       ├── hans-vermeer_dna.yaml
│       ├── christiane-nord_dna.yaml
│       ├── lawrence-venuti_dna.yaml
│       ├── mona-baker_dna.yaml
│       ├── juliane-house_dna.yaml
│       └── anthony-pym_dna.yaml
└── tasks/
    └── (translation tasks)
```

## Sources

| Agent | Primary Source |
|-------|----------------|
| Eugene Nida | Toward a Science of Translating (1964) |
| Hans Vermeer | Skopos Theory (1978) |
| Christiane Nord | Text Analysis in Translation (1988) |
| Lawrence Venuti | The Translator's Invisibility (1995) |
| Mona Baker | In Other Words (1992) |
| Juliane House | TQA Model (1977, 1997, 2015) |
| Anthony Pym | The Moving Text (2004) |

---

*Squad Version: 1.0.0*
*Created: 2026-02-04*
*Total Agents: 10 (1 orchestrator + 7 inspired by published methods + 2 functional)*
