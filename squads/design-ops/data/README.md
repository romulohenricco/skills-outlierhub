# Dados do Design Ops — índice por categoria

Os arquivos ficam todos na raiz de `data/` para manter os caminhos que tarefas e workflows usam.

## Especificações

| Arquivo | Descrição |
|---|---|
| `design-tokens-spec.yaml` | Papéis semânticos mínimos de tokens |
| `component-index.json` | Registro de componentes shadcn/ui: uso, variantes e acessibilidade |
| `component-variants-taxonomy.yaml` | Taxonomia de variantes a partir de 9 design systems públicos |
| `ds-archetype.yaml` | Contrato do que todo design system precisa ter |
| `ds-core-catalog.yaml` | Catálogo do núcleo de componentes |
| `ds-page-types-registry.yaml` | Tipos de página, em formato legível por máquina |
| `critical-eye-scoring-rules.yaml` | Pontuação do Critical Eye |
| `internal-quality-chain.yaml`, `quality-gates.yaml` | Encadeamento de conferências |
| `style-fingerprints.yaml` | Sinais usados pelo extrator para reconhecer estilos |
| `regression-ds-set.yaml` | Sites usados como referência de regressão do extrator |
| `url-extract-prompt.txt` | Prompt do extrator de `DESIGN.md` |

## Guias

| Arquivo | Descrição |
|---|---|
| `typography-hierarchy-rules.md` | Hierarquia tipográfica |
| `spacing-rhythm-system.md` | Espaçamento e ritmo |
| `page-layout-framework.md`, `page-type-patterns.md` | Layout e padrões por tipo de página |
| `copy-to-layout-bridge.md` | Do texto para a hierarquia visual |
| `wcag-compliance-guide.md` | WCAG 2.2 |
| `high-retention-reading-guide.md` | Leitura e retenção |
| `motion-tokens-guide.md` | Movimento e animação |
| `anti-ai-look-patterns.md` | Sinais de página genérica e como evitar |
| `design-token-best-practices.md` | Boas práticas de tokens |
| `fluent2-design-principles.md` | Princípios do Fluent 2 |
| `atomic-design-principles.md`, `atomic-refactor-rules.md` | Atomic Design |
| `agentic-ds-principles.md`, `agentic-design-systems-guide.md` | Design system para agentes |
| `glass-effects-guide.md`, `video-backgrounds-guide.md` | Efeitos de vidro e fundo em vídeo |

## Mapeamentos e integração

| Arquivo | Descrição |
|---|---|
| `design-mappings.yaml` | Vocabulário de tradução de termos vagos (adaptado de stitch-skills, Apache-2.0) |
| `integration-patterns.md` | Integração com outros pacotes |
| `consolidation-algorithms.md` | Consolidação de padrões |
| `ds-reference-architectures.md` | Arquiteturas de referência |
| `w3c-dtcg-spec-reference.md` | Especificação W3C DTCG |
| `roi-calculation-guide.md` | Cálculo de retorno |
| `gemini-logo-guidelines.yaml` | Orientações para gerar logos com Gemini |
| `capability-tools.yaml` | Ferramentas que o squad usa |

Os arquivos que as tarefas `f1-*`, `f2-*` e `f3-*` geram a partir do seu Figma (`figma-tokens-raw.md`,
`base-component-specs.md`, `token-mapping-reference.md` e relatórios) não vêm no repositório.
