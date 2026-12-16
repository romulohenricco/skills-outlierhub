#!/usr/bin/env bash
# Confere se o ambiente está pronto para o squad megabrain-ads.
# Só lê: não instala nada, não pede token e não altera arquivos.
#
# Uso: bash squads/megabrain-ads/scripts/bootstrap.sh

set -uo pipefail

OK=0
FALTA=0
certo() { OK=$((OK + 1)); echo "  [ok]    $1"; }
falta() { FALTA=$((FALTA + 1)); echo "  [falta] $1"; }
info()  { echo "          $1"; }

echo "megabrain-ads: conferência do ambiente"
echo

echo "1. Claude Code"
if command -v claude >/dev/null 2>&1; then
  certo "claude encontrado ($(claude --version 2>/dev/null | head -n 1))"
else
  falta "comando claude não encontrado"
  info "Instalação: https://code.claude.com/docs"
fi
echo

echo "2. Servidores MCP"
conectados=0
confere_mcp() {
  local nome="$1" url="$2" uso="$3"
  if command -v claude >/dev/null 2>&1 && claude mcp get "$nome" >/dev/null 2>&1; then
    certo "$nome cadastrado ($uso)"
    conectados=$((conectados + 1))
  else
    info "$nome não cadastrado ($uso)"
    info "Para cadastrar: claude mcp add --transport http $nome $url"
  fi
}
confere_mcp "meta-ads-mcp"     "https://meta-ads.mcp.pipeboard.co/" "Meta, pelo Pipeboard"
confere_mcp "ads-mcp"          "https://mcp.adspirer.com/mcp"       "Google, LinkedIn e TikTok, pelo Adspirer"
confere_mcp "meta-ads-oficial" "https://mcp.facebook.com/ads"       "Meta, servidor oficial"
if [ "$conectados" -eq 0 ]; then
  falta "nenhum servidor de anúncios cadastrado"
  info "O squad planeja e analisa sem conexão, mas não lê nem altera campanhas."
fi
echo

echo "Resultado: $OK ok, $FALTA pendência(s)."
echo "Login e conferência das contas: squads/megabrain-ads/mcp/setup-guide.md"
[ "$FALTA" -eq 0 ]
