# Catalogs — Face Forge Squad

Catálogos de DNA visual extraídos de referências Figma.
Cada projeto tem 4 artefatos certificados seguindo o padrão 3-Tier.

> Nenhum catálogo vem com este repositório. A pasta descreve a estrutura; os catálogos nascem da sua própria extração.

---

## Estrutura

```
catalogs/
├── README.md                          ← Este arquivo
└── {project-name}/
    ├── token-catalog.yaml             ← Fonte de verdade técnica (3-tier)
    ├── style-dna-profile.md           ← DNA completo human-readable
    ├── prompt-library.yaml            ← Prompts prontos por formato
    ├── replication-guide.md           ← Guia de replicação fiel
    └── references/                    ← 🆕 REFERÊNCIAS VISUAIS DIRETAS
        ├── reference-map.yaml         ← Mapeamento de refs para APIs
        ├── sref/                      ← Style references (--sref MJ)
        │   └── {style-name}.png
        ├── cref/                      ← Character references (--cref MJ)
        │   └── {subject-name}.png
        ├── controlnet/                ← ControlNet images (Flux)
        │   ├── pose/
        │   ├── depth/
        │   └── canny/
        └── ip-adapter/                ← IP-Adapter images (Flux)
```

### 🆕 Sistema de Referências Visuais (v5.0)

O workflow agora detecta **padrões conhecidos** automaticamente e carrega **referências visuais diretas**. No Gemini, que é o motor deste
squad, a referência entra como imagem anexada. Os tipos abaixo só servem se você também usar Midjourney ou Flux por fora:

| Tipo | Ferramenta | Uso |
|------|-----------|-----|
| `--sref` | Midjourney/LegNext | Copia estilo visual (paleta, mood, composição) |
| `--cref` | Midjourney/LegNext | Mantém personagem consistente entre gerações |
| ControlNet | fal.ai/Flux | Controle preciso de pose/profundidade |
| IP-Adapter | fal.ai/Flux | Transferência de estilo + face |

**Fluxo Automático:**
```
Input do usuário → Detectar padrão → Carregar refs visuais → Gerar no Gemini (referência anexada e palavras-chave no prompt)
```

---

## Projetos Catalogados

Nenhum ainda. Os exemplos do squad usam dois nomes fictícios, `estilo-fogo` e `estilo-teal`:
crie catálogos com esses nomes ou troque-os pelos seus em `data/pattern-registry.yaml` e `config/intent-map.yaml`.

---

## Como Adicionar um Projeto

```bash
# Ativar extração profunda
@iris *extract-figma-deep

# Informar:
# figma_url: "https://www.figma.com/design/..."
# project_name: "nome-do-projeto"
```

Ou via workflow:
```bash
@forge-lead *workflow figma-deep-extraction
```

---

## Usar um Catalog na Geração

Templates em `templates/` referenciam catalogs via campo `figma_catalog_ref`.
Quando presente, Iris carrega automaticamente o catalog antes de gerar.

```yaml
# Em qualquer template
figma_catalog_ref: catalogs/estilo-teal/token-catalog.yaml
```

---

## 3-Tier Architecture

Cada `token-catalog.yaml` segue o padrão 3-Tier:

| Tier | Conteúdo | Blocos no catálogo |
|------|----------|-------------------|
| **TIER 1 — Foundation** | Cores, tipografia, espaçamento em valores absolutos | `color_primitives`, `typography_primitives` |
| **TIER 2 — Semantic** | Iluminação, composição, mood com intenção declarada | `lighting_semantic`, `composition_semantic` |
| **TIER 3 — Component** | Prompts prontos, adaptações por formato, anti-patterns | `prompt_library`, `format_adaptations` |

---

## Precisão por Tier de Extração

| Tier | Método | Precisão | MCP Necessário |
|------|--------|----------|----------------|
| TIER 1 | Figma API | ~100% | `mcp__figma__` ❌ não configurado |
| TIER 2 | Screenshot + análise | ~60% | `mcp__playwright__` (conferir no seu ambiente) |
| TIER 3 | Manual | ~30% | nenhum |

> **Para habilitar Tier 1:** `@devops *add-mcp framelink-figma-mcp`

---

## Validade dos Catalogs

Catalogs certificados são válidos por **30 dias**.
Se o Figma foi modificado, re-executar extração.
Campo `next_extraction_date` em `token-catalog.yaml` indica quando re-extrair.
