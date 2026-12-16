# Conexão das plataformas de anúncio

Guia para ligar o squad `megabrain-ads` às contas de anúncio por MCP. Os servidores usados aqui são hospedados pelos próprios fornecedores e pedem login no navegador. Nenhum token passa pelo chat, pelo `.env` ou por arquivo do projeto.

O squad também funciona sem conexão: planejamento, análise de relatório exportado e revisão de criativo não dependem de MCP.

## Servidores

| Nome no squad | Fornecedor | Endereço | Plataformas |
|---|---|---|---|
| `meta-ads-mcp` | [Pipeboard](https://github.com/pipeboard-co/meta-ads-mcp) | `https://meta-ads.mcp.pipeboard.co/` | Meta (principal) |
| `ads-mcp` | [Adspirer](https://github.com/amekala/ads-mcp) | `https://mcp.adspirer.com/mcp` | Google, LinkedIn, TikTok e Meta como reserva |
| `meta-ads-oficial` | Meta | `https://mcp.facebook.com/ads` | Meta, para quem não quer um intermediário |

Pipeboard e Adspirer são serviços de terceiros, com plano gratuito limitado e planos pagos. Ao conectar, a conta de anúncio passa a ser acessível a eles. Leia os termos e a política de privacidade antes, e comece com acesso só de leitura quando o fornecedor oferecer.

## Passo 1: escolher as plataformas

| Você usa | Conecte |
|---|---|
| Só Meta | `meta-ads-mcp` ou `meta-ads-oficial` |
| Google, LinkedIn ou TikTok | `ads-mcp` |
| Meta e outras | `meta-ads-mcp` e `ads-mcp` |

## Passo 2: cadastrar no Claude Code

Rode só as linhas das plataformas que vai usar:

```bash
claude mcp add --transport http meta-ads-mcp https://meta-ads.mcp.pipeboard.co/
claude mcp add --transport http ads-mcp https://mcp.adspirer.com/mcp
claude mcp add --transport http meta-ads-oficial https://mcp.facebook.com/ads
```

O cadastro vale para este projeto, na sua máquina. Para usar em todos os projetos, acrescente `--scope user`.

## Passo 3: entrar na conta

1. Abra o Claude Code e rode `/mcp`.
2. Escolha o servidor e siga o login no navegador.
3. No site do fornecedor, ligue as contas de anúncio que o squad pode usar.

Não cole token, senha ou chave na conversa. Se um passo pedir isso, pare: os servidores acima não precisam.

## Passo 4: conferir

Rode a tarefa `tasks/configure-mcp.md`. Ela faz só leitura e grava o resultado em `workspace/businesses/{slug}/ads/platform-status.yaml`.

| Servidor | Leitura de teste | Resultado esperado |
|---|---|---|
| `meta-ads-mcp` | `mcp_meta_ads_get_ad_accounts` | Pelo menos uma conta de anúncio |
| `ads-mcp` | "Quais plataformas de anúncio estão conectadas?" | A lista das plataformas ligadas |

## Problemas comuns

**O servidor aparece como "precisa de autenticação".** O login venceu. Rode `/mcp` e entre de novo.

**A conta esperada não aparece.** O acesso segue a pessoa que fez o login. Confira o papel dela no [Gerenciador de Negócios da Meta](https://business.facebook.com/settings/people) ou na conta do Google Ads.

**Limite de uso (429 ou "User request limit reached").** Espere cinco minutos e reduza o ritmo. Evite relatórios nos dois servidores ao mesmo tempo na mesma conta. Os limites estão em `data/rate-limits.yaml`.

**As ferramentas não aparecem.** Confira com `claude mcp list` e reinicie o Claude Code.

**Remover um servidor.** `claude mcp remove meta-ads-mcp`. Depois revogue o acesso no site do fornecedor e nas configurações da plataforma de anúncio.

## Antes de trocar de servidor

Um MCP de anúncios lê dados da conta e pode gastar dinheiro. Antes de usar outro:

- confira no site ou no repositório do fornecedor se o endereço ou o nome do pacote é aquele mesmo;
- se for pacote de npm ou PyPI, confirme que ele existe no registro e quem publica. Um nome inexistente pode ser registrado por qualquer pessoa;
- comece com uma conta de teste ou acesso de leitura.

Quem prefere rodar tudo na própria máquina encontra em `squads/media-buyer-squad/mcp/meta-ads-mcp` um servidor para a Meta que usa o token do seu `.env`.
