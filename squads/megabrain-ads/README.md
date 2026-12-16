# Mega Brain Ads — Unified Campaign Management & Optimization

**Command:** `/megabrain-ads`
**Version:** 5.0.0
**Icon:** 🎯
**Type:** Operational
**Entry Agent:** ad-midas

> Squad operacional de tráfego pago multi-plataforma. 7 agentes em 3 tiers com modelo concierge (@ad-midas). 38 skills, 47 frameworks de 5+ experts. Conexão por MCPs hospedados, com login no navegador. Safety systems com 3 tiers de autonomia (Auto/HITL/Human).

---

## Agents (7)

| ID | Tipo |
|----|------|
| ad-midas | Orchestrator (Concierge) |
| campaign-manager | Executor |
| performance-analyst | Executor |
| creative-analyst | Executor |
| pixel-specialist | Executor |
| fiscal | Executor |
| br-traffic-operator | Executor |

> As skills de Google, YouTube e escala agressiva também são conduzidas pelo `ad-midas`.

> Os 47 frameworks são sínteses próprias, escritas a partir do estudo de aulas e materiais dos profissionais citados. Não são material oficial deles, e os nomes indicam a inspiração, não vínculo nem endosso.

## MCP Dependencies

| MCP | Para que serve |
|-----|----------------|
| `meta-ads-mcp` (Pipeboard) | Meta, leitura e escrita |
| `ads-mcp` (Adspirer) | Google, LinkedIn, TikTok e Meta como reserva |
| `meta-ads-oficial` (Meta) | Alternativa para quem usa só Meta |

Cadastro e login: [`mcp/setup-guide.md`](mcp/setup-guide.md). Nenhum token passa pelo chat nem pelo repositório.

## Artifact Contracts

- `campaign-brief` — templates/campaign-briefing.yaml
- `performance-report` — templates/performance-report.md
- `campaign-strategy` — templates/strategy.md
- `creative-brief` — templates/creative-brief.md

## MEGABRAIN

- **BU Mapping:** hub-framework
- **Modes:** CRIAR, ENTENDER, RESOLVER, PLANEJAR
