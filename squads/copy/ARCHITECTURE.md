# Copy Squad - Arquitetura Atômica

## Overview

Esta squad usa **arquitetura atômica**: agentes tendem a cores compactos, e frameworks, voz e perfis são carregados sob demanda de arquivos externos.

**25 agentes de copy** organizados em 5 tiers (0-3 + Tool), mais 2 papéis operacionais (`launch-owner` e `copy-ops-worker`), conforme definido no manifesto `squad.yaml` v4.0.0 e espelhado em `config.yaml` por compatibilidade.

## IMPORTANTE: Loading é Manual

Quando um agente referencia `load: frameworks/kennedy/10-rules.yaml`, você precisa fazer um **Read manual** desse arquivo.

**Não existe carregamento automático.** O `load:` é uma diretiva de documentação que indica qual arquivo usar.

### Exemplo de Uso

```
1. Ativar agente: @dan-kennedy
2. Usar comando: *urgency
3. Agente indica: "load: frameworks/kennedy/urgency-engineering.yaml"
4. VOCÊ faz: Read squads/copy/frameworks/kennedy/urgency-engineering.yaml
5. Agente aplica framework ao seu caso
```

## Estrutura de Arquivos

```
squads/copy/
├── agents/              # Agentes core (300-500 linhas cada)
│   ├── gary-halbert.md
│   ├── eugene-schwartz.md
│   ├── dan-kennedy.md
│   └── ... (27 arquivos)
│
├── frameworks/          # Frameworks por copywriter (60 arquivos)
│   ├── kennedy/         # 10 frameworks Dan Kennedy
│   │   ├── 10-rules.yaml
│   │   ├── urgency-engineering.yaml
│   │   ├── guarantee-architecture.yaml
│   │   └── ...
│   ├── schwartz/        # 10 frameworks Eugene Schwartz
│   │   ├── five-levels-of-awareness.yaml
│   │   ├── five-stages-of-sophistication.yaml
│   │   └── ...
│   └── ... (outros copywriters)
│
├── voice/               # DNA de voz (6 arquivos)
│   ├── kennedy.yaml
│   ├── schwartz.yaml
│   └── ...
│
├── data/minds/          # Voz e raciocínio por agente (23 pastas)
│   └── {agent}/
│       ├── voice_dna.yaml
│       └── thinking_dna.yaml
│
├── reference/           # Guias de apoio
│
├── tasks/               # Tasks específicas de copy
├── workflows/           # Workflows de produção
└── checklists/          # Checklists de qualidade
```

## Tier System

Source of truth: `squad.yaml` v4.0.0 (`config.yaml` permanece como mirror de compatibilidade)

### Tier 0 — Foundation / Diagnóstico

Mestres clássicos que definem os fundamentos da persuasão e consciência de mercado.

| Agente | Especialidade |
|--------|---------------|
| claude-hopkins | Scientific Advertising & Tested Methods |
| eugene-schwartz | Five Levels of Awareness & Sophistication |
| robert-collier | Mental Conversation Analysis |

### Tier 1 — Masters / Direct Response

Mestres do direct response, com método publicado para vendas diretas.

| Agente | Especialidade |
|--------|---------------|
| gary-halbert | The Boron Letters & Direct Mail |
| gary-bencivenga | Persuasion Engineering |
| david-ogilvy | Brand Direct Response |
| clayton-makepeace | Visceral Copy & Emotional Amplification |
| parris-lampropoulos | Fascinations & Bullets (700-to-100) |
| john-carlton | Simple Writing System |
| jim-rutz | Magalogs & Direct Mail |
| david-deutsch | Direct Mail & Sales Letters |

### Tier 2 — Systematizers / Frameworks

Copywriters que criaram sistemas e frameworks replicáveis.

| Agente | Especialidade |
|--------|---------------|
| dan-kennedy | Magnetic Marketing & No B.S. |
| todd-brown | E5 Method & Big Idea |
| jeff-walker | Product Launch Formula (PLF) |
| alex-hormozi | Offer Creation & Grand Slam Offers (livro $100M Offers) |
| frank-kern | Intent-Based Branding & Mass Control |
| stefan-georgi | RMBC Method |
| russell-brunson | Funnels & Book Launch Systems |

### Tier 3 — Specialists / Digital Era

Especialistas em canais digitais específicos (email, social, content).

| Agente | Especialidade |
|--------|---------------|
| jon-benson | Video Sales Letters (VSL) |
| dan-koe | Digital Writing & One-Person Business |
| andre-chaperon | Soap Opera Sequences |
| ben-settle | Daily Email & Infotainment |
| ry-schwartz | Email Copywriting & Sequences |

### Tool — Quality & Orchestration

| Agente | Função |
|--------|--------|
| copy-chief | Orchestrator / Quality Review |
| joe-sugarman | Triggers & Quality Analysis Tool |

**Total: 25 agentes ativos** (3 Tier 0 + 8 Tier 1 + 7 Tier 2 + 5 Tier 3 + 2 Tool = 25)

## Benefícios da Arquitetura Atômica

1. **Agentes menores**: Mais fácil de manter e entender
2. **Frameworks reutilizáveis**: Mesmo framework usado por múltiplos agentes
3. **Separação de concerns**: Persona, metodologia e voz em arquivos próprios
4. **Evolução independente**: Atualizar framework ou perfil sem tocar no agente core

## Trade-offs

1. **Loading manual**: Requer Read explícito dos frameworks
2. **Mais arquivos**: 60+ arquivos vs. 25 agentes monolíticos
3. **Curva de aprendizado**: Entender a estrutura leva tempo

## Métricas de Redução

| Agente | Antes | Depois | Redução Real* |
|--------|-------|--------|---------------|
| dan-kennedy | 2,796 linhas | 314 linhas + deps | ~73% |
| eugene-schwartz | 2,134 linhas | 350 linhas + deps | ~70% |
| copy-chief | 1,500 linhas | 280 linhas + deps | ~75% |

*Redução real considera agente + frameworks + voice + phrases + authority

---

*Arquitetura v4.0 - Config Sync & Documentation Alignment*
*Última atualização: 2026-02-06*
