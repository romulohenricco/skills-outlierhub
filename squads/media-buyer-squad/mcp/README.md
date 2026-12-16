# MCP Servers — Media Buyer Squad

Setup guide for the operational MCP infrastructure.

## Quick Start

```bash
# 1. Copy and fill environment variables
cp .env.example .env
# Edit .env with your credentials

# 2. Run bootstrap
chmod +x scripts/bootstrap.sh
./scripts/bootstrap.sh

# 3. Copy generated MCP config to your project
cp mcp/mcp-config.json /path/to/project/.mcp.json
# OR merge into .claude/settings.local.json
```

> O `mcp-config.json` gerado guarda só o nome das variáveis (`${META_ACCESS_TOKEN}`). Os valores ficam no seu ambiente.

## MCP Servers

### meta-ads-mcp (Required)

Full Meta Marketing API integration — read + write.

**Capabilities:**
- Account info and spending
- Campaigns: create, list, rename, pause, activate, change the daily budget
- Ad sets: create and list (targeting, budget and optimization are set at creation)
- Ad creatives: create from an image (the UTMs go in the link) and read
- Ads: create from an existing creative and list
- Image upload from a public URL
- Insights with compact mode (shorter responses)
- Entity ID extraction

**Approval:** anything created here is born `PAUSED`. Creating it `ACTIVE`, activating or archiving a campaign, or changing its budget needs `confirm: true`, sent only after the user approves.

**Token:** it never appears in a response or an error. The links Meta sends for the next page come with `[token]` in its place.

**IDs:** letters, numbers and `_` only. Both servers refuse anything else, so an ID can never carry an extra parameter such as `?status=ACTIVE`.

**Not in this server.** Agents and tasks of this squad mention actions that another Meta MCP may have. With this one, use the right-hand column. Where it says none, the agent hands over the IDs and values and the person does it in Ads Manager or Events Manager; it never reports a change that did not happen.

| Action mentioned | With this server |
|---|---|
| `update_campaign` | `update_campaign_status` (status, name, daily budget) |
| `get_insights` | `get_account_insights` with `level`, or `get_campaign_insights`, `get_adset_insights`, `get_ad_insights` |
| `get_ad` | `get_ads` (list, with the creative) and `get_ad_creative` |
| `update_adset`, `update_ad` | None: pausing, budget and creative swap of an existing ad set or ad |
| `get_custom_audiences`, `get_custom_audience`, `create_custom_audience`, `create_lookalike_audience`, `search_targeting` | None: create the audience in Ads Manager and pass its ID in `targeting` |
| `get_pixels`, `create_pixel` | None: Events Manager; once you have the ID, `meta-pixel` reads it with `get_pixel_info` |
| `upload_video`, `create_ad_study` | None |

**Environment:**
```
META_ACCESS_TOKEN=EAAG...       # System User token
META_AD_ACCOUNT_ID=act_123...   # Ad Account ID
META_API_VERSION=v26.0          # Optional. Meta retires each version about a year after release
```

**Compact Insights Mode:**

| Mode | Use Case | Fields |
|------|----------|--------|
| `auto` | Auto-detect from objective | Best default |
| `sales` | Purchase campaigns | purchase, roas, link_click |
| `leads` | Lead gen campaigns | lead, cpl, link_click |
| `traffic` | Traffic campaigns | link_click, lpv, cpc |
| `kpi` | Minimal output | spend, impressions, ctr, cpm |
| `off` | Full verbose | All 30+ action types |

### meta-pixel (Optional: only for pixel work)

Reads the pixel and sends server-side events (Conversions API).

| Action | What it does |
|---|---|
| `get_pixel_info` | Status, settings and last event of the pixel |
| `get_pixel_stats` | Count of each event, up to the last 7 days, which is Meta's limit |
| `get_emq_score` | Event Match Quality of each web event, out of 10. Meta does not accept a *client system user* token here |
| `test_event` | Event with a test code. Meta does not drop it: it counts for targeting and measurement, so do not test with `Purchase`. Also needs `confirm: true` |
| `send_event` | Real event, which cannot be deleted. Needs `confirm: true`, sent only after the user approves. Meta requires `event_source_url` and `client_user_agent` for website events |

**Environment:**
```
META_ACCESS_TOKEN=EAAG...       # The token's user needs access to the pixel
META_PIXEL_ID=123...            # Optional. Default pixel when the action receives none
```

### exa (Required)

Web search and intelligence.

**Capabilities:**
- Web search (web_search_exa)
- Company research
- Competitor finder
- Web crawling

**Environment:**
```
EXA_API_KEY=sk-...
```

### context7 (Required — no auth)

Framework documentation lookup. No credentials needed.

### playwright (Optional — no auth)

Browser automation for visual QA, pixel verification, competitor research.
No credentials needed.

## Getting Meta API Credentials

### Step 1: Create Meta App

1. Go to [developers.facebook.com](https://developers.facebook.com)
2. My Apps → Create App
3. Select "Business" type
4. Add "Marketing API" product

### Step 2: Create System User

1. Go to [Business Settings](https://business.facebook.com/settings)
2. Users → System Users → Add
3. Role: Admin
4. Generate Token with scopes:
   - `ads_management`
   - `ads_read`
   - `business_management`
   - `pages_manage_ads`
   - `pages_read_engagement`

### Step 3: Get Ad Account ID

1. Business Settings → Ad Accounts
2. Copy the numeric ID
3. Format: `act_XXXXXXXXX` (add `act_` prefix)

### Step 4: Get Pixel ID (Optional)

1. Events Manager → Data Sources → Pixel
2. Settings → Pixel ID
3. No pixel yet? Create it in Events Manager: these servers cannot

## Token Expiration

| Token Type | Duration | Renewal |
|---|---|---|
| User Token | 1 hour | Must re-authenticate |
| Long-Lived User Token | 60 days | Exchange via API |
| System User Token | Never expires | Recommended for production |
| Page Token | Never expires | Via System User |

**Recommendation:** Always use System User tokens for operational use.

## MCP Config Locations

| Location | Scope | Git |
|---|---|---|
| `.mcp.json` | Project | Committed (use `${VAR}` refs) |
| `.claude/settings.local.json` | IDE/User | Gitignored (even so, keep the key in an environment variable) |
| `.megabrain/mcp/global-config.json` | User global | N/A |

## Troubleshooting

**"META_ACCESS_TOKEN is required"**
Token not set. Run `export META_ACCESS_TOKEN=your_token` in your own terminal, never in the chat (the server does not read `.env`).

**"Meta API error (400): Invalid OAuth access token"**
Token expired or invalid. Generate a new one from Business Manager.

**"Meta API error (403): (#100) Requires ads_management permission"**
Token missing required scopes. Regenerate with correct permissions.

**"Meta API error (190): Error validating access token"**
Token revoked. Create new System User token.

**Error about a deprecated or unavailable API version**
Meta retired the version in use. Set `META_API_VERSION` to a current one, listed in the [changelog](https://developers.facebook.com/docs/graph-api/changelog).

**MCP server not responding:**
1. Check if `dist/index.js` exists: `ls mcp/meta-ads-mcp/dist/`
2. If not, build: `cd mcp/meta-ads-mcp && npm install && npx tsc`
3. Test manually, with the variables already exported: `node mcp/meta-ads-mcp/dist/index.js`
