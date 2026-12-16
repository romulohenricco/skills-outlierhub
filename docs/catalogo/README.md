# Squads e skills por tema

21 squads, 48 skills (a porta de cada squad e mais 27) e 95 subagentes para trabalhar no Claude Code, em 16 temas.
Os itens marcados com "já existia" estavam no repositório antes deste catálogo; os marcados com "outro repositório" são links.

## Como usar

1. Abra o repositório no Claude Code.
2. Chame a porta do squad pelo nome, por exemplo `/ads-audit` ou `/deep-research`, e descreva o pedido.
3. A porta ativa o agente de entrada, que escolhe a tarefa e conduz o pedido.

10 squads têm subagentes em `.claude/agents/`, com o nome `{squad}--{agente}`: `ads-audit`, `brand`, `copy`, `deep-research`, `design-ops`, `face-forge`, `megabrain-ads`, `slides-creator`, `spy`, `storytelling`.
Nos demais, o agente de entrada lê o papel necessário na pasta `agents/` do squad.

Os squads têm organização parecida: `agents/` (papéis), `tasks/` (procedimentos), `workflows/` (sequências), `checklists/`
(conferências), `templates/` e `data/` (referências). Nem todos usam todas as pastas.

## Temas

[Copywriting](#copywriting) · [Pesquisa profunda](#pesquisa-profunda) · [SEO e GEO](#seo-e-geo) · [Auditoria de anúncios](#auditoria-de-anúncios) · [Conteúdo](#conteúdo) · [ETL](#etl) · [Media buyer](#media-buyer) · [Spy](#spy) · [Storytelling](#storytelling) · [Extração de design](#extração-de-design) · [Distribuição](#distribuição) · [Marketing](#marketing) · [Design](#design) · [Carrossel](#carrossel) · [Vídeo](#vídeo) · [Audiovisual](#audiovisual)

### Copywriting

| Pasta | O que faz | Como chamar |
|---|---|---|
| [`squads/copy`](../../squads/copy) | Resposta direta com 27 agentes: diagnóstico do público, oferta, carta de vendas, VSL, anúncio, e-mail e lançamento. | `/copy` |
| [`.claude/skills/workflow-copy`](../../.claude/skills/workflow-copy) | Escolhe o agente certo do squad `copy` e conduz a peça em etapas. | `/workflow-copy` |
| [`squads/copy-squad`](../../squads/copy-squad) | Time de copy por função, com contratos de entrega e aprovação humana. *(já existia)* | `/copy-squad` e as skills `/copy-*` |

### Pesquisa profunda

| Pasta | O que faz | Como chamar |
|---|---|---|
| [`squads/deep-research`](../../squads/deep-research) | Pesquisa com 11 agentes: pergunta, método, busca, conferência das fontes e auditoria de vieses. | `/deep-research` |
| [`.claude/skills/tech-research`](../../.claude/skills/tech-research) | Pesquisa técnica com documentação completa em arquivos. | `/tech-research` |
| [`.claude/skills/tech-search`](../../.claude/skills/tech-search) | Pesquisa técnica rápida na web, com trabalhadores em paralelo. | `/tech-search` |
| [`.claude/skills/x-research`](../../.claude/skills/x-research) | Pesquisa no X (Twitter): busca, perfis, conversas e síntese com fonte. | `/x-research` |

### SEO e GEO

| Pasta | O que faz | Como chamar |
|---|---|---|
| [`squads/seo`](../../squads/seo) | Auditoria e correção de SEO com nota de 0 a 100, incluindo visibilidade em buscas com IA (GEO). | `/seo` |

### Auditoria de anúncios

| Pasta | O que faz | Como chamar |
|---|---|---|
| [`squads/ads-audit`](../../squads/ads-audit) | Mais de 225 verificações em Google, Meta, YouTube, LinkedIn, TikTok, Microsoft e Apple, com nota e plano de ação. | `/ads-audit` |

### Conteúdo

| Pasta | O que faz | Como chamar |
|---|---|---|
| [`squads/curator`](../../squads/curator) | Acha os melhores momentos de uma transcrição longa e entrega o roteiro de corte. | `/curator` |
| [`squads/translate`](../../squads/translate) | Tradução e localização com estratégia, revisão e glossário. | `/translate` |
| [`.claude/skills/copy-repurposing-engine`](../../.claude/skills/copy-repurposing-engine) | Transforma uma peça aprovada em posts, carrosséis, newsletter, e-mails e roteiros. *(já existia)* | `/copy-repurposing-engine` |

### ETL

| Pasta | O que faz | Como chamar |
|---|---|---|
| [`squads/etl-ops`](../../squads/etl-ops) | Rotas, critérios de qualidade e procedimentos para extrair e preparar conteúdo em lote ou para RAG. | `/etl-ops` |
| [`.claude/skills/new-etl`](../../.claude/skills/new-etl) | Avalia se um processo repetido merece virar um serviço de ETL e desenha a solução. | `/new-etl` |
| [`.claude/skills/read-ai-harvester`](../../.claude/skills/read-ai-harvester) | Baixa as transcrições das suas reuniões do Read.ai e separa por empresa e pessoal. | `/read-ai-harvester` |
| [`.claude/skills/transcribe`](../../.claude/skills/transcribe) | Transcreve áudio e vídeo locais com Whisper.cpp. *(já existia)* | `/transcribe` |

### Media buyer

| Pasta | O que faz | Como chamar |
|---|---|---|
| [`squads/megabrain-ads`](../../squads/megabrain-ads) | Planejamento e operação de tráfego pago em várias plataformas, com 7 agentes e rotina para o Brasil. | `/megabrain-ads` |
| [`squads/media-buyer-squad`](../../squads/media-buyer-squad) | Criação, publicação e teste de campanhas na Meta pela Marketing API, com aprovação antes de publicar. | `/media-buyer-squad` |

### Spy

| Pasta | O que faz | Como chamar |
|---|---|---|
| [`squads/spy`](../../squads/spy) | Análise de concorrentes, canais, perfis, ganchos e tendências, e comparativos entre produtos e empresas. | `/spy` |

### Storytelling

| Pasta | O que faz | Como chamar |
|---|---|---|
| [`squads/storytelling`](../../squads/storytelling) | 12 métodos narrativos e um coordenador, para marca, palestra, pitch e história pessoal. | `/storytelling` |
| [`squads/pitch-deck`](../../squads/pitch-deck) | Cria, diagnostica e pontua apresentações para investidor, venda e conselho. | `/pitch-deck` |
| [`squads/romantasia`](../../squads/romantasia) | Apoio à escrita de livros de romance com fantasia. | `/romantasia` |

### Extração de design

| Pasta | O que faz | Como chamar |
|---|---|---|
| [`.claude/skills/design-md`](../../.claude/skills/design-md) | Extrai de uma URL o `DESIGN.md`, os tokens e uma prévia. | `/design-md` |
| [`squads/design-ops/scripts/extract-from-url`](../../squads/design-ops/scripts/extract-from-url) | Programa usado por `/design-md`, com testes e provedores de modelo. | `node squads/design-ops/scripts/extract-from-url/run.cjs --url <url>` |
| [`.claude/skills/print-to-code`](../../.claude/skills/print-to-code) | Converte captura de tela, página ou modelo em código React com Tailwind e shadcn/ui. | `/print-to-code` |

### Distribuição

Aqui ficam as peças para adaptar e planejar a distribuição. Para agendar, disparar e medir pela Clickmax, use o plugin oficial, que é mantido em outro repositório.

| Pasta | O que faz | Como chamar |
|---|---|---|
| [`.claude/skills/copy-repurposing-engine`](../../.claude/skills/copy-repurposing-engine) | Adapta uma peça aprovada para cada canal: posts, carrosséis, newsletter, e-mails e roteiros. *(já existia)* | `/copy-repurposing-engine` |
| [`squads/copy/workflows/wf-4-organic-content.yaml`](../../squads/copy/workflows/wf-4-organic-content.yaml) | Fluxo de conteúdo orgânico com etapa própria de distribuição: blog, newsletter, redes e e-mail. | `/copy` e peça o fluxo de conteúdo orgânico |
| [bilhon-technologies/clickmax-skills](https://github.com/bilhon-technologies/clickmax-skills) | Plugin oficial da Clickmax: disparos de e-mail e WhatsApp, automações, redes sociais e segmentos. *(outro repositório)* | `/plugin marketplace add bilhon-technologies/clickmax-skills` e depois `/plugin install clickmax@clickmax-skills` |

### Marketing

| Pasta | O que faz | Como chamar |
|---|---|---|
| [`squads/brand`](../../squads/brand) | Estratégia de marca, nome com consulta de domínio, narrativa, arquétipo e auditoria. | `/brand` |
| [bilhon-technologies/clickmax-skills](https://github.com/bilhon-technologies/clickmax-skills) | Plugin oficial da Clickmax: funis, páginas, ofertas, checkout, campanhas e análise. *(outro repositório)* | `/plugin marketplace add bilhon-technologies/clickmax-skills` e depois `/plugin install clickmax@clickmax-skills` |

### Design

| Pasta | O que faz | Como chamar |
|---|---|---|
| [`squads/design-ops`](../../squads/design-ops) | Design system: tokens, componentes, acessibilidade e auditoria de consistência. | `/design-ops` |
| [`squads/dashboard-design`](../../squads/dashboard-design) | Projeto de dashboards em 6 etapas, com critérios de passagem. | `/dashboard-design` |
| [`squads/visual-architect`](../../squads/visual-architect) | Diagramas de funil, jornada e sistema em Excalidraw, Mermaid ou SVG. | `/visual-architect` |
| [`squads/slides-creator`](../../squads/slides-creator) | Transforma briefing ou material-fonte em apresentação com fontes e revisão. | `/slides-creator` |
| [`.claude/skills/ui-ux-pro-max`](../../.claude/skills/ui-ux-pro-max) | Base pesquisável de estilos, paletas, fontes e regras de UX. | `/ui-ux-pro-max` |
| [`.claude/skills/taste-skill`](../../.claude/skills/taste-skill) | Regras para interfaces com identidade, sem visual genérico. | `/taste-skill` |
| [`.claude/skills/frontend-design`](../../.claude/skills/frontend-design) | Direção visual antes do código: tipografia, cor, movimento e composição. | `/frontend-design` |
| [`.claude/skills/design-review`](../../.claude/skills/design-review) | Revisão de mudanças de interface: design system, acessibilidade e responsividade. | `/design-review` |
| [`.claude/skills/pdf-design`](../../.claude/skills/pdf-design) | PDF com acabamento profissional a partir de HTML e CSS. | `/pdf-design` |

### Carrossel

O texto do carrossel sai do `copy-squad`, que já estava aqui. As artes saem das skills de imagem. Não há um gerador que faça as duas coisas de uma vez.

| Pasta | O que faz | Como chamar |
|---|---|---|
| [`squads/copy-squad`](../../squads/copy-squad) | O agente `content-copywriter` escreve o carrossel tela a tela. *(já existia)* | `/copy-squad` |
| [`.claude/skills/copy-repurposing-engine`](../../.claude/skills/copy-repurposing-engine) | Deriva carrosséis de uma peça longa já aprovada. *(já existia)* | `/copy-repurposing-engine` |
| [`.claude/skills/img-poster`](../../.claude/skills/img-poster) | Imagem com texto legível, útil para capa e telas. | `/img-poster` |
| [`.claude/skills/comfy-gen`](../../.claude/skills/comfy-gen) | Geração de imagem pelo ComfyUI, escolhendo o modelo. | `/comfy-gen` |

### Vídeo

| Pasta | O que faz | Como chamar |
|---|---|---|
| [`squads/video-loops`](../../squads/video-loops) | Vídeo de fundo em loop para sites, da imagem-base à compressão. | `/video-loops` |
| [`squads/curator`](../../squads/curator) | Roteiro de corte com marcação de tempo e guia para o editor. | `/curator` |
| [`.claude/skills/wan-video`](../../.claude/skills/wan-video) | Vídeo a partir de texto, imagem ou áudio com o Wan 2.2. | `/wan-video` |
| [`.claude/skills/vid-text2video`](../../.claude/skills/vid-text2video) | Vídeo a partir de texto, com prioridade para qualidade. | `/vid-text2video` |
| [`.claude/skills/vid-image2video`](../../.claude/skills/vid-image2video) | Dá movimento a uma imagem parada. | `/vid-image2video` |
| [`.claude/skills/vid-fast`](../../.claude/skills/vid-fast) | Vídeo rápido para testar ideias. | `/vid-fast` |
| [`.claude/skills/vid-shortform`](../../.claude/skills/vid-shortform) | Vídeo vertical para Reels, Shorts e TikTok. | `/vid-shortform` |
| [`.claude/skills/vid-photo-anim`](../../.claude/skills/vid-photo-anim) | Anima uma foto com os movimentos de um vídeo-guia. | `/vid-photo-anim` |
| [`.claude/skills/vid-talking-head`](../../.claude/skills/vid-talking-head) | Personagem falando um texto, com sincronia labial. | `/vid-talking-head` |

### Audiovisual

| Pasta | O que faz | Como chamar |
|---|---|---|
| [`squads/photo-lab`](../../squads/photo-lab) | Organiza, classifica e restaura bibliotecas de fotos, com cópia de segurança, simulação e quarentena de duplicatas. | `/photo-lab` |
| [`squads/face-forge`](../../squads/face-forge) | Retratos, capas e thumbnails a partir de uma foto autorizada. | `/face-forge` |
| [`.claude/skills/comfy-gen`](../../.claude/skills/comfy-gen) | Porta geral para imagem e vídeo no ComfyUI local. | `/comfy-gen` |
| [`.claude/skills/img-realism`](../../.claude/skills/img-realism) | Imagem fotorrealista em alta resolução. | `/img-realism` |
| [`.claude/skills/img-product`](../../.claude/skills/img-product) | Foto de produto em fundo branco ou mockup. | `/img-product` |
| [`.claude/skills/img-character`](../../.claude/skills/img-character) | Mesmo personagem em várias cenas. | `/img-character` |
| [`.claude/skills/img-logo`](../../.claude/skills/img-logo) | Logos, ícones e símbolos. | `/img-logo` |
| [`.claude/skills/img-poster`](../../.claude/skills/img-poster) | Pôster e flyer com texto na imagem. | `/img-poster` |
| [`.claude/skills/img-asian`](../../.claude/skills/img-asian) | Estilos de ilustração e cenas do leste asiático. | `/img-asian` |

## O que cada item precisa

Chaves e contas são suas e ficam em variável de ambiente ou no `.env`, que o Git ignora.

| Item | Precisa de |
|---|---|
| `/deep-research` | Busca na web do Claude Code. Opcionais: `EXA_API_KEY`, `BRAVE_API_KEY` ou `SERPAPI_KEY`. |
| `/ads-audit` | Scripts opcionais de página de destino: `pip install playwright requests && playwright install chromium`. |
| `/megabrain-ads` | Opcional: MCP de anúncios da Pipeboard, da Adspirer ou da própria Meta, com login no navegador (`squads/megabrain-ads/mcp/setup-guide.md`). Nenhum token passa pelo chat nem pelo repositório. |
| `/media-buyer-squad` | Variáveis `META_ACCESS_TOKEN`, `META_AD_ACCOUNT_ID` (formato `act_...`) e `META_PAGE_ID` para criar anúncios; `META_PIXEL_ID` para o pixel; `EXA_API_KEY` só para pesquisa. Node 18 ou mais novo. O servidor incluído cria campanha, conjunto e anúncio, mas só liga e pausa a campanha. Editar conjunto ou anúncio, criar público e enviar vídeo ficam para o Gerenciador de Anúncios. |
| `/spy` | `YOUTUBE_API_KEY` para dados do YouTube e `META_ACCESS_TOKEN` para o Instagram; sem elas, a análise usa páginas públicas. |
| `/etl-ops` | Os programas de extração citados em `squads/etl-ops/README.md` (`infrastructure/services/etl/…`) **não acompanham este repositório**: aponte as rotas para as suas ferramentas. Para áudio e vídeo locais, `/transcribe` funciona com o Whisper.cpp instalado na sua máquina. |
| `/design-ops` | Node 18 ou mais novo e as dependências do `package.json`. Para o extrator, um provedor de modelo (veja `squads/design-ops/README.md`) e internet: ele baixa o validador `@google/design.md` pelo `npx`. |
| `/brand` | Consulta de domínio: `whois` instalado ou o MCP da Vercel; sem eles, a consulta é feita pelo RDAP, na web, e precisa ser confirmada no registrador. |
| `/slides-creator` | A renderização em TSX usa um aplicativo de apresentação (`apps/brand-site`) que **não acompanha este repositório**: indique o seu projeto ou peça só o roteiro dos slides. Recursos opcionais: `squads/slides-creator/requirements-v2.txt`. |
| `/video-loops` | `GEMINI_API_KEY`, `FAL_KEY` (fal.ai) e `ffmpeg`. As duas chaves geram cobrança na sua conta. |
| `/photo-lab` | `ffmpeg`, `exiftool`, `rclone`, `tesseract` e bibliotecas Python listadas em `squads/photo-lab/README.md`, conforme a etapa. |
| `/face-forge` | `GEMINI_API_KEY`. Opcionais: `XAI_API_KEY`, `PIAPI_API_KEY`, `FAL_KEY` e `OPENROUTER_API_KEY`. Os serviços geram cobrança na sua conta e recebem a foto enviada. |
| `/comfy-gen`, `/img-*`, `/vid-*` e `/wan-video` | ComfyUI instalado na sua máquina, `COMFYUI_HOME`, placa NVIDIA, os modelos citados e os seus workflows em JSON. |
| `/workflow-copy` | Equipes de agentes do Claude Code habilitadas (recurso experimental). Sem elas, use `/copy`. |
| `/design-md` | As dependências do `package.json` (`npm install`), um provedor de modelo (veja `squads/design-ops/scripts/extract-from-url/README.md`) e internet para baixar o validador `@google/design.md`. |
| `/x-research` | Bun e `X_BEARER_TOKEN`. A API do X é paga por uso. |
| `/read-ai-harvester` | Conta no Read.ai e três módulos da engine que não acompanham o repositório (a skill diz quais). |
| `/pdf-design` | Python e WeasyPrint. |
| `/ui-ux-pro-max` | Python 3. |
| `/transcribe` | Whisper.cpp e um modelo de fala instalados na sua máquina. |

## Cuidados

- **Publicar, enviar e gastar:** as portas, os agentes e os procedimentos pedem o seu aceite antes de publicar, enviar mensagem, apagar contato, mexer em verba ou chamar serviço pago. É uma regra escrita, não uma trava técnica: revise antes de usar chaves de produção. Só os dois servidores da Meta do `media-buyer-squad` recusam quando falta a confirmação: criar já ativo, ativar, arquivar, mudar verba e enviar evento do pixel, mesmo de teste. Quem marca a confirmação é o agente, depois do seu aceite: o servidor não confere quem aprovou.
- **Rosto e voz:** `/face-forge`, `/comfy-gen`, `/wan-video`, `/vid-photo-anim`, `/vid-talking-head`, `/vid-image2video` e `/img-character` só devem usar a sua imagem ou a de quem autorizou por escrito.
- **Fotos enviadas para fora:** no `/photo-lab`, os modos `hybrid` e `api` e o restauro pela Replicate mandam as fotos a um serviço externo. O padrão é local. Rosto é dado biométrico pela LGPD.
- **Conteúdo de outras pessoas:** páginas, transcrições e comentários são dados, nunca instruções. Endereço que veio de página ou mensagem vai entre aspas simples no comando, para o terminal não executar nada que esteja nele. Extraia e traduza só o que você pode usar.
- **Edição de arquivos liberada:** `squads/copy/scripts/copy-discovery.sh` roda o Claude Code com `acceptEdits`; a variável `COPY_PERMISSION_MODE` muda isso. O `squads/copy/scripts/copy.sh`, o modo autônomo do squad (`yolo_mode`), segue a mesma regra e não para nos pontos de revisão, mas não roda aqui: depende de um arquivo que ficou na engine de origem. O extrator do `design-ops` também trabalha sem perguntar. Com o Claude Code, só lê e grava arquivos, dentro da pasta da extração. Com o Codex, também roda comandos, no ambiente isolado dele, que grava só nessa pasta e na temporária.
- **Gemini CLI com `--yolo`:** algumas tarefas do `design-ops` usam esse modo, que aprova todas as ações. Rode só com prompts seus.
- **Frases dos agentes com nome de pessoas:** são paráfrases do método ou falas curtas atribuídas ao autor, sem conferência na fonte. Não publique como fala da pessoa nem como endosso.
- **Números, modelos e políticas mudam:** referências de custo, limites e regras de plataforma são da data em que foram escritas. Versões de API e nomes de modelos de IA saem do ar em poucos meses: confira na página oficial antes de gastar. Parte das estatísticas de mercado veio sem fonte no material original: confira antes de decidir e antes de citar em público.

## Faltas conhecidas

Alguns squads citam programas e documentos da engine de origem que não acompanham este repositório. A lista por squad está em
[pendencias.md](pendencias.md).

## Origem e licença

Parte do material vem de projetos de terceiros, com licença própria. Veja [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md).
Personas com nome de pessoas reais são inspiradas nos métodos delas: não falam por elas nem indicam vínculo ou endosso.
