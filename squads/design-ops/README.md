# Design Ops

Squad de design system: tokens, fundamentos, componentes-base, acessibilidade, extração de `DESIGN.md` a partir de
uma URL e auditoria de consistência.

- **Agente de entrada:** `design-chief` (`agents/design-chief.md`)
- **Porta:** `/design-ops`

## O que dá para fazer

| Objetivo | Por onde começar |
|---|---|
| Extrair o sistema visual de um site para um `DESIGN.md` | `scripts/extract-from-url/` (veja o README da pasta) ou a skill `/design-md` |
| Criar ou ajustar tokens | `tasks/ds-extract-tokens.md`, `templates/ds-tokens-schema-tmpl.yaml`, `templates/ds-tokens-defaults-tmpl.yaml` |
| Construir componentes | `tasks/ds-build-component.md`, `tasks/ds-compose-molecule.md` |
| Migrar um design system estático para Next.js, Tailwind v4 e shadcn/ui | `workflows/ds-static-to-dynamic-migration.yaml` |
| Auditar consistência e dívida visual | `tasks/ds-ops-audit.md`, `workflows/audit-only.yaml`, `workflows/critical-eye.yaml` |
| Conferir acessibilidade | `tasks/a11y-audit.md`, `checklists/dops-accessibility-wcag-aa.yaml`, `checklists/dops-a11y-release-gate.yaml` |
| Extrair tokens de um arquivo Figma seu | `tasks/f1-ingest-figma-tokens.md`, `scripts/figma-extract-tokens.cjs` |

## Estrutura

| Pasta | Conteúdo |
|---|---|
| `tasks/` | Procedimentos, um por arquivo |
| `workflows/` | Sequências de tarefas com critérios de passagem |
| `checklists/` | Conferências de qualidade, acessibilidade e movimento |
| `data/` | Guias, registros e vocabulário (índice em `data/README.md`) |
| `rules/` | Regras que as tarefas aplicam |
| `templates/` | Modelos de arquivo e de relatório |
| `scripts/` | Utilitários em Node; `extract-from-url/` é o mais completo |

## Requisitos

- Node 18 ou mais novo e as dependências do `package.json` do repositório (`axios`, `cheerio`, `turndown`, `yaml` e
  `js-yaml`). Scripts opcionais pedem `ajv`, `typescript`, `playwright` ou `puppeteer`, que você instala se for usá-los.
- Para o extrator, um provedor de modelo: veja a tabela em `scripts/extract-from-url/README.md`.
- Os scripts que recebem `--business` leem contratos em `workspace/businesses/<slug>/L2-tactical/design/`. Essa pasta
  é sua e não vem no repositório. Sem ela, esses scripts informam que o contrato não foi encontrado.
- `scripts/load-context.cjs` também precisa de `workspace/_system/config.yaml` e de
  `workspace/businesses/<slug>/design-system/config.yaml` com o campo `source.repo_root` preenchido.
- O extrator chama o Claude Code só com as ferramentas de leitura e escrita de arquivos (`--tools`), e só dentro da pasta
  da extração, porque o texto do site analisado entra no prompt. Um site público também não consegue fazer o extrator
  buscar endereços da sua rede local.

## Limites desta publicação

- Guias montados a partir de prompts de sistema de outros produtos não foram publicados. Por isso não há aqui o ciclo de
  criação de protótipo em HTML nem a composição de página. Para isso, use as skills `frontend-design`, `ui-ux-pro-max` e
  `taste-skill`.
- Especificações extraídas de arquivos Figma privados também ficaram fora; as tarefas `f1-*` e `f2-*` geram as suas.
- Algumas tarefas citam pesquisas internas (`docs/research/…`) que não acompanham o repositório. São referência de origem,
  não pré-requisito.
- Os aplicativos em `apps/…` (`apps/design-starter`, `apps/brandbook`, `apps/exemplo-ds`) não acompanham o repositório: troque
  pelos do seu projeto. O registro de componentes (`workspace/ui/registry.json`) também é seu; as tarefas que montam
  componentes em cadeia param sem ele.

## Créditos

- Extrator de `DESIGN.md`: Alan Nicolas ([@oalanicolas](https://x.com/oalanicolas)).
- Especificação `DESIGN.md`: [google-labs-code/design.md](https://github.com/google-labs-code/design.md), Apache-2.0.
- Vocabulário de `data/design-mappings.yaml` e modelo de `templates/design-generation-prompt-tmpl.md`: adaptados de
  [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills), Apache-2.0.
- Catálogo externo opcional: [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md).
