#!/usr/bin/env bash
# ═══════════════════════════════════════════════════════════════════════════════
# MEDIA BUYER SQUAD — Environment Bootstrap
# ═══════════════════════════════════════════════════════════════════════════════
# Usage: ./scripts/bootstrap.sh
#
# This script validates environment, installs MCP dependencies,
# runs health checks, and generates MCP configuration.

set -euo pipefail

SQUAD_DIR="$(cd "$(dirname "$0")/.." && { pwd -W 2>/dev/null || pwd; })"  # -W: no Git Bash, o caminho que o Node entende
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[0;33m'
CYAN='\033[0;36m'
NC='\033[0m'

echo ""
echo "═══════════════════════════════════════════════════════════════"
echo "  MEDIA BUYER SQUAD — Bootstrap v3.0.0"
echo "═══════════════════════════════════════════════════════════════"
echo ""

# ─── PHASE 1: Check .env ─────────────────────────────────────────────────────

echo -e "${CYAN}[1/5] Checking environment variables...${NC}"

ERRORS=0

# Le so as variaveis do squad. O .env nao e executado.
load_env() {
  local line key val
  while IFS= read -r line || [ -n "$line" ]; do
    line="${line%$'\r'}"
    case "$line" in
      META_ACCESS_TOKEN=*|META_AD_ACCOUNT_ID=*|META_PIXEL_ID=*|META_PAGE_ID=*|META_API_VERSION=*|EXA_API_KEY=*)
        key="${line%%=*}"
        val="${line#*=}"
        val="${val#[\"\']}"
        val="${val%[\"\']}"
        if [ -n "$val" ]; then export "$key=$val"; fi
        ;;
    esac
  done < "$1"
}

if [ -f "$SQUAD_DIR/.env" ]; then
  load_env "$SQUAD_DIR/.env"
  echo -e "  ${GREEN}●${NC} .env file loaded"
elif [ -f "$SQUAD_DIR/../../.env" ]; then
  load_env "$SQUAD_DIR/../../.env"
  echo -e "  ${GREEN}●${NC} Project .env file loaded"
else
  echo -e "  ${YELLOW}⚠${NC} No .env file found. Checking exported vars..."
fi

# Required vars
if [ -z "${META_ACCESS_TOKEN:-}" ]; then
  echo -e "  ${RED}✗${NC} META_ACCESS_TOKEN — not set"
  ERRORS=$((ERRORS + 1))
else
  echo -e "  ${GREEN}●${NC} META_ACCESS_TOKEN — set (${#META_ACCESS_TOKEN} chars)"
fi

if [ -z "${META_AD_ACCOUNT_ID:-}" ]; then
  echo -e "  ${RED}✗${NC} META_AD_ACCOUNT_ID — not set"
  ERRORS=$((ERRORS + 1))
else
  echo -e "  ${GREEN}●${NC} META_AD_ACCOUNT_ID — $META_AD_ACCOUNT_ID"
fi

if [ -z "${EXA_API_KEY:-}" ]; then
  echo -e "  ${RED}✗${NC} EXA_API_KEY — not set"
  ERRORS=$((ERRORS + 1))
else
  echo -e "  ${GREEN}●${NC} EXA_API_KEY — set (${#EXA_API_KEY} chars)"
fi

# Optional vars
if [ -z "${META_PIXEL_ID:-}" ]; then
  echo -e "  ${YELLOW}○${NC} META_PIXEL_ID — not set (can create via API)"
else
  echo -e "  ${GREEN}●${NC} META_PIXEL_ID — $META_PIXEL_ID"
fi

if [ -z "${META_PAGE_ID:-}" ]; then
  echo -e "  ${YELLOW}○${NC} META_PAGE_ID — not set (needed for ad creation)"
else
  echo -e "  ${GREEN}●${NC} META_PAGE_ID — $META_PAGE_ID"
fi

if [ "$ERRORS" -gt 0 ]; then
  echo ""
  echo -e "${RED}$ERRORS required variable(s) missing. Copy .env.example to .env and fill in values.${NC}"
  echo -e "  cp $SQUAD_DIR/.env.example $SQUAD_DIR/.env"
  exit 1
fi

echo ""

# ─── PHASE 2: Install MCP dependencies ───────────────────────────────────────

echo -e "${CYAN}[2/5] Installing MCP server dependencies...${NC}"

# meta-ads-mcp
if [ -f "$SQUAD_DIR/mcp/meta-ads-mcp/package.json" ]; then
  cd "$SQUAD_DIR/mcp/meta-ads-mcp"
  if [ ! -d "node_modules" ]; then
    npm install --silent 2>/dev/null && echo -e "  ${GREEN}●${NC} meta-ads-mcp — dependencies installed" || echo -e "  ${RED}✗${NC} meta-ads-mcp — npm install failed"
  else
    echo -e "  ${GREEN}●${NC} meta-ads-mcp — dependencies already installed"
  fi

  # Build TypeScript
  if [ ! -d "dist" ]; then
    npx tsc 2>/dev/null && echo -e "  ${GREEN}●${NC} meta-ads-mcp — TypeScript compiled" || echo -e "  ${RED}✗${NC} meta-ads-mcp — build failed"
  else
    echo -e "  ${GREEN}●${NC} meta-ads-mcp — already built"
  fi
  cd "$SQUAD_DIR"
else
  echo -e "  ${YELLOW}⚠${NC} meta-ads-mcp — package.json not found"
fi

echo ""

# ─── PHASE 3: Validate Meta API connectivity ─────────────────────────────────

echo -e "${CYAN}[3/5] Validating Meta API connectivity...${NC}"

API_VERSION="${META_API_VERSION:-v26.0}"
[[ "$API_VERSION" =~ ^v[0-9]+\.[0-9]+$ ]] || API_VERSION="v26.0"

# O token vai por cabecalho lido da entrada padrao: nao aparece em URL nem na lista de processos
graph() {
  printf 'header = "Authorization: Bearer %s"\n' "$META_ACCESS_TOKEN" | curl -s -K - "https://graph.facebook.com/${API_VERSION}/$1" 2>/dev/null
}

# Normalize account ID
ACCOUNT_ID="${META_AD_ACCOUNT_ID}"
if [[ ! "$ACCOUNT_ID" == act_* ]]; then
  ACCOUNT_ID="act_${ACCOUNT_ID}"
fi

# Test token validity
TOKEN_CHECK=$(graph "me" || true)

if echo "$TOKEN_CHECK" | grep -q '"id"'; then
  USER_NAME=$(echo "$TOKEN_CHECK" | python3 -c "import sys,json; print(json.load(sys.stdin).get('name','Unknown'))" 2>/dev/null || echo "Unknown")
  echo -e "  ${GREEN}●${NC} Token valid — authenticated as: $USER_NAME"
else
  ERROR_MSG=$(echo "$TOKEN_CHECK" | python3 -c "import sys,json; print(json.load(sys.stdin).get('error',{}).get('message','Unknown error'))" 2>/dev/null || echo "Connection failed")
  ERROR_MSG="${ERROR_MSG//"$META_ACCESS_TOKEN"/[token]}"
  echo -e "  ${RED}✗${NC} Token invalid — $ERROR_MSG"
  echo -e "  ${YELLOW}⚠${NC} Continuing with remaining checks..."
fi

# Test ad account access
ACCOUNT_CHECK=$(graph "${ACCOUNT_ID}?fields=name,account_status,currency,timezone_name" || true)

if echo "$ACCOUNT_CHECK" | grep -q '"name"'; then
  ACCT_NAME=$(echo "$ACCOUNT_CHECK" | python3 -c "import sys,json; d=json.load(sys.stdin); print(f\"{d.get('name','')} ({d.get('currency','')})\")" 2>/dev/null || echo "OK")
  ACCT_STATUS=$(echo "$ACCOUNT_CHECK" | python3 -c "import sys,json; s=json.load(sys.stdin).get('account_status',0); print({1:'ACTIVE',2:'DISABLED',3:'UNSETTLED',7:'PENDING_RISK_REVIEW',9:'IN_GRACE_PERIOD',100:'PENDING_CLOSURE',101:'CLOSED'}.get(s,f'UNKNOWN({s})'))" 2>/dev/null || echo "Unknown")
  echo -e "  ${GREEN}●${NC} Ad Account accessible — $ACCT_NAME"
  echo -e "  ${GREEN}●${NC} Account status — $ACCT_STATUS"
else
  echo -e "  ${RED}✗${NC} Ad Account not accessible — check META_AD_ACCOUNT_ID"
fi

# Test pixel (if configured)
if [ -n "${META_PIXEL_ID:-}" ]; then
  PIXEL_CHECK=$(graph "${META_PIXEL_ID}?fields=name,is_unavailable" || true)
  if echo "$PIXEL_CHECK" | grep -q '"name"'; then
    PIXEL_NAME=$(echo "$PIXEL_CHECK" | python3 -c "import sys,json; print(json.load(sys.stdin).get('name',''))" 2>/dev/null || echo "OK")
    echo -e "  ${GREEN}●${NC} Pixel accessible — $PIXEL_NAME"
  else
    echo -e "  ${RED}✗${NC} Pixel not accessible — check META_PIXEL_ID"
  fi
fi

echo ""

# ─── PHASE 4: Generate MCP config ────────────────────────────────────────────

echo -e "${CYAN}[4/5] Generating MCP configuration...${NC}"

MCP_CONFIG_PATH="$SQUAD_DIR/mcp/mcp-config.json"

# As chaves entram como ${VARIAVEL}: o Claude Code troca pelo valor do ambiente ao abrir
cat > "$MCP_CONFIG_PATH" << MCPEOF
{
  "mcpServers": {
    "meta-ads-mcp": {
      "command": "node",
      "args": ["$SQUAD_DIR/mcp/meta-ads-mcp/dist/index.js"],
      "env": {
        "META_ACCESS_TOKEN": "\${META_ACCESS_TOKEN}",
        "META_AD_ACCOUNT_ID": "\${META_AD_ACCOUNT_ID}",
        "META_API_VERSION": "\${META_API_VERSION:-v26.0}"
      }
    },
    "exa": {
      "command": "npx",
      "args": ["-y", "exa-mcp-server", "--tools=web_search_exa,company_research,competitor_finder,crawling"],
      "env": {
        "EXA_API_KEY": "\${EXA_API_KEY}"
      }
    },
    "context7": {
      "command": "npx",
      "args": ["-y", "@upstash/context7-mcp"]
    },
    "playwright": {
      "command": "npx",
      "args": ["-y", "@playwright/mcp@0.0.87"]
    }
  }
}
MCPEOF

echo -e "  ${GREEN}●${NC} MCP config generated at: mcp/mcp-config.json"
echo ""
echo -e "  To activate in Claude Code, merge into your project config:"
echo -e "  ${CYAN}  Option A:${NC} Copy to .mcp.json (project root)"
echo -e "  ${CYAN}  Option B:${NC} Merge into .claude/settings.local.json"
echo -e "  O arquivo guarda so o nome das variaveis. Exporte META_ACCESS_TOKEN, META_AD_ACCOUNT_ID e EXA_API_KEY antes de abrir o Claude Code."
echo ""

# ─── PHASE 5: Summary ────────────────────────────────────────────────────────

echo -e "${CYAN}[5/5] Bootstrap Summary${NC}"
echo ""
echo "═══════════════════════════════════════════════════════════════"
echo ""
echo "  MCP Servers:"
echo -e "    ${GREEN}●${NC} meta-ads-mcp    — Campaign CRUD, insights, audiences"
echo -e "    ${GREEN}●${NC} exa             — Market research, competitors"
echo -e "    ${GREEN}●${NC} context7        — Framework documentation"
echo -e "    ${GREEN}●${NC} playwright      — Browser automation, visual QA"
echo ""
echo "  First Steps:"
echo "    1. Activate MCP config in Claude Code"
echo "    2. Run: @ad-midas *squad-status"
echo "    3. Run: @pixel-specialist *audit"
echo "    4. Run: @ad-midas *launch-campaign"
echo ""
echo "═══════════════════════════════════════════════════════════════"
echo -e "${GREEN}Bootstrap complete.${NC}"
echo ""
