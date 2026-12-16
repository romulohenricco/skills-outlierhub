# STORY-SQUADS-POR-TEMA — Squads e skills por tema

**Status:** InReview — conteúdo montado e conferido; falta a revisão de quem mantém o repositório
**Origem:** pedido do mantenedor do repositório, 2026-12-16 — reunir aqui as skills, os agentes e os squads de 16 temas e devolver o endereço de cada pasta
**Executor:** @dev (sessão Claude Code) · push/PR: somente @devops

## Story

Como operador do Mega Brain, quero encontrar por tema os squads e as skills de copywriting, pesquisa, SEO e GEO, auditoria de
anúncios, conteúdo, ETL, media buyer, spy, storytelling, extração de design, distribuição, marketing, design, carrossel, vídeo e
audiovisual, para usar cada um pela sua porta de entrada, sabendo o que ele precisa e o que falta.

## Decisões

- **Seleção:** entram 21 squads e 27 skills prontas. Duplicatas, pastas vazias, material sem direito de publicação
  e conteúdo interno ficaram fora.
- **Layout:** squads em `squads/`, skills em `.claude/skills/` e subagentes em `.claude/agents/{squad}--{agente}.md`, o mesmo padrão
  do `copy-squad`.
- **Portas:** cada squad ganha uma skill com o próprio nome. O registro fica em `.claude/skills/skill-registry.yaml`.
- **Neutralização:** nomes de clientes, pessoas da equipe, caminhos de máquina e marcas internas viraram exemplos genéricos.
- **Textos de terceiros:** livros, transcrições e cursos não acompanham o pacote. Créditos e licenças estão em
  `THIRD_PARTY_NOTICES.md`.
- **Agentes com nome de pessoas:** ficam como personas inspiradas nos métodos dos autores. As frases são paráfrases ou falas
  curtas atribuídas ao autor, com aviso no topo de cada arquivo, e o kit que ensinava a recriar novas pessoas não entrou.
- **Aprovação humana:** publicar, enviar mensagem, apagar contato e mexer em verba de anúncio ficam como proposta até a pessoa
  aprovar. Nos servidores da Meta do `media-buyer-squad`, criar já ativo, ativar, arquivar, mudar verba e enviar evento do pixel, mesmo de teste,
  exigem confirmação explícita.
- **Modelos e APIs:** versões, endereços e nomes de modelos que tinham saído do ar foram trocados pelos que constavam nas páginas
  oficiais em 2026-12-16. Nenhuma chamada paga foi feita para testar.
- **Clickmax:** as skills oficiais têm repositório e licença próprios. O catálogo aponta para o plugin, sem copiar o conteúdo.
- **Nome `workflow-copy`:** a skill se chamava `copy-workflow`. O validador do `copy-squad` reserva o prefixo `copy-` para as skills
  dele, por isso o nome mudou.

## Acceptance Criteria

1. AC1 — Os 16 temas aparecem em `docs/catalogo/README.md`, com link para cada pasta, forma de chamar, requisitos e cuidados.
2. AC2 — Os 21 squads têm porta em `.claude/skills/{squad}/SKILL.md`, com propósito, entradas, procedimento, saída, exemplo e
   "Quando NÃO Ativar".
3. AC3 — Os 95 subagentes passam no `agent_namespace_validator.py`.
4. AC4 — O registro de skills aponta para os arquivos novos e o total confere com o número de entradas.
5. AC5 — Nenhum segredo, caminho absoluto de máquina, e-mail ou telefone real, nome de cliente ou documento interno nos arquivos
   novos.
6. AC6 — Os arquivos citados e ausentes encontrados na varredura estão listados em `docs/catalogo/pendencias.md`.
7. AC7 — Os testes e o validador do `copy-squad` continuam passando.
8. AC8 — YAML e JSON novos são válidos pelas regras do `validate.yml`.

## Tasks

- [x] Inventário e triagem por tema
- [x] Neutralização e conferência de nomes, caminhos e segredos
- [x] Portas, subagentes e registro
- [x] Catálogo, pendências e avisos de terceiros
- [x] Checagens automáticas (tabela abaixo)
- [x] Revisão independente e correções
- [ ] Revisão de quem mantém o repositório
- [x] Um pedido de teste por squad, dentro do Claude Code
- [ ] Uso com chaves e serviços pagos reais

## Runtime Probe (2026-12-16)

| Checagem | Como foi feita | Resultado |
|---|---|---|
| JSON | bloco "JSON integrity" de `.github/workflows/validate.yml` | 125 arquivos válidos |
| YAML | bloco "YAML integrity" do mesmo arquivo | 464 arquivos válidos; 541 fora da regra por serem conteúdo ou modelo |
| YAML, leitura completa | todos os `.yaml` e `.yml` do pacote | 0 com defeito |
| Segredos | `gitleaks` com o `.gitleaks.toml` do repositório | 0 achados |
| Dados pessoais e internos | busca por caminho de máquina, e-mail, telefone, IP, CPF ou CNPJ e nomes internos | 0 ocorrências |
| Subagentes | `agent_namespace_validator.py` | 95 conferidos, 0 erro |
| Registro de skills | caminhos, repetições e total de `skill-registry.yaml` | 207 entradas, 0 repetida, 0 skill nova de fora |
| Programas | `node --check`, compilação Python e `bash -n` | 209 arquivos, 0 erro de sintaxe |
| Validador do `copy-squad` | `python -I squads/copy-squad/scripts/validate_copy_squad.py` | 0 erro, 0 aviso |
| Testes do `copy-squad` | `pytest` nos 3 arquivos `tests/test_copy_squad*.py` | 258 passaram |
| Testes do extrator de `DESIGN.md` | `node --test` em `squads/design-ops/scripts/extract-from-url` | 523 passaram |

Além das checagens, os 21 squads e 4 das skills prontas receberam um pedido fictício cada, no Claude Code com o Sonnet 5.5, em uma
cópia do repositório sem chaves de API e sem remoto. Todos entregaram o arquivo pedido, e os defeitos que apareceram foram
corrigidos. O que depende de chave ou de serviço pago não foi executado.

## Limitações conhecidas

- Vários squads citam programas e documentos da engine de origem que não acompanham o repositório. A lista está em
  `docs/catalogo/pendencias.md`.
- `squads/copy/scripts/copy.sh` depende de `infrastructure/scripts/runner-lib/pipeline-bootstrap.sh`, que não acompanha o
  repositório, e por isso não roda.
- O validador próprio do `copy` (`scripts/validate-squad-config.py`) aponta 83 arquivos que não constam na configuração do squad e
  4 pastas de workspace que cada usuário cria. Já era assim na origem e não impede o uso.
- 64 blocos YAML dentro de arquivos de agente não abrem em um leitor estrito, quase sempre por texto solto depois de aspas. Já era
  assim na origem. O Claude Code lê esses arquivos como texto, e os pedidos de teste funcionaram.
- As skills de imagem e vídeo são receitas para ComfyUI: modelos e workflows em JSON ficam por conta de quem usa.
- `read-ai-harvester` usa um programa que já estava em `engine/`, mas que importa módulos ausentes no repositório.
- O registro de skills já tinha entradas sem arquivo correspondente. Elas não foram alteradas, e o bloco `compliance` também não.

## File List

- `docs/stories/STORY-SQUADS-POR-TEMA.md` (este arquivo)
- `docs/catalogo/README.md`, `docs/catalogo/pendencias.md`, `docs/catalogo/protocolos/ai-first-governance.md` (novos)
- `THIRD_PARTY_NOTICES.md` (novo)
- `squads/` (21 pastas novas)
- `.claude/skills/` (48 pastas novas: 21 portas e 27 skills)
- `.claude/agents/` (95 arquivos novos)
- `workspace/scripts/resolve-squad-workspace-readiness.cjs` (novo)
- `.claude/skills/skill-registry.yaml`, `README.md`, `.gitignore` (modificados)

## Change Log

| Data | Agente | Mudança |
|------|--------|---------|
| 2026-12-16 | @dev | Seleção por tema, neutralização, portas, subagentes, catálogo e avisos |
| 2026-12-16 | @dev | Correções da revisão independente |
| 2026-12-16 | @dev | Correções dos pedidos de teste: validadores, modelos e APIs |
