# Task: extract-design-md-from-url

**Squad:** design-ops
**Owner:** `@design-chief`
**Mode:** CLI first
**Skill invocation:** `/design-md`
**Canonical implementation:** `squads/design-ops/scripts/extract-from-url/`

## Purpose

Extract a Google-spec `DESIGN.md` from any public URL using static HTML/CSS analysis plus a provider-agnostic LLM step. This task produces the evidence contract consumed by downstream UI generation, drift checks, design-gallery materialization, and Tailwind/gold-standard transformation workflows.

The `.claude/skills/design-md/run.cjs` file is only a launcher. It delegates to the canonical runner in `squads/design-ops/scripts/extract-from-url/run.cjs` so `/design-md` cannot drift from `design-ops`.

## Inputs

| Param | Required | Notes |
|---|---|---|
| `--url <url>` | yes | Public `http(s)` URL |
| `--out <dir>` | no | Overrides default `outputs/design-ops/url-extracts/{slug}/` |
| `--prompt <path>` | no | Overrides `squads/design-ops/data/url-extract-prompt.txt` |
| `--compare <path>` | no | Emits `drift-report.json` against a local `DESIGN.md` |
| `--provider <id>` | no | `claude-cli`, `codex-cli`, `openrouter`, `openai`, `anthropic-api`, `generic-http` |
| `--model <id>` | no | Provider-specific model override |
| `--budget <tier>` | no | `cheap`, `standard`, `premium` profile |
| `--scaffold` | no | Emits v2.2 scaffold from extracted sidecars |
| `--gallery` / `--bundle-force` | no | Opts into derived `apps/design` materialization |

## Pipeline

1. Fetch HTML and response diagnostics.
2. Collect external CSS, preload CSS, `@import`, inline `<style>`, and inline `style=""`.
3. Run static detectors for tokens, CSS vars, `@font-face`, token usage graph, components, breakpoints, dark mode, shadows, motion, stack, style archetype, gradients, opacity, focus rings, container width, default theme, and meta assets.
4. Convert HTML to markdown and derive page copy, hero block, voice heuristic, hero variant, and CTA variants.
5. Fill the prompt from extracted sidecar paths and default-theme/archetype signals.
6. Invoke the selected LLM provider, normalize `DESIGN.md`, lint it, and retry on incomplete sections when allowed.
7. Deterministically enrich `tokens.json`, emit `tokens-extended.json`, `render-contract.json`, extraction log, quality score, drift report, embedded font inventory, and agent prompt.
8. Render `preview.html`.
9. Optionally scaffold a v2.2 `DESIGN.md` or materialize a design-gallery bundle.

## Outputs

```text
outputs/design-ops/url-extracts/{slug}/
├── DESIGN.md
├── tokens.json
├── tokens-extended.json
├── render-contract.json
├── extraction-log.yaml
├── lint-report.json
├── quality-score.json
├── drift-report.json              # only when --compare is provided
├── agent-prompt.txt
├── meta-defaults.json
├── preview.html
└── inputs/
    ├── page.html
    ├── page.md
    ├── page-copy.json
    ├── css-collected.css
    ├── css-meta.json
    ├── css-for-llm.css
    ├── tokens-detected.json
    ├── css-vars-detected.json
    ├── font-faces.json
    ├── embedded-fonts.json
    ├── token-usage-graph.json
    ├── component-properties.json
    ├── breakpoints.json
    ├── dark-mode.json
    ├── shadows.json
    ├── motion.json
    ├── theme-default.json
    ├── hero-block.json
    ├── cta-variants.json
    ├── stack.json
    ├── stack-summary.json
    └── prompt.txt
```

## Downstream Contract

Downstream generators should not scrape the target site again. Consume the `/design-md` output in this order:

1. `render-contract.json` — canonical theme mode, renderable component props, warnings.
2. `tokens.json.preview_tokens` — concrete live-preview values.
3. `tokens-extended.json` — deeper extracted component states, shadows, motion, spacing, dark slots, and layout hints.
4. Raw evidence sidecars — `component-properties.json`, `motion.json`, `font-faces.json`, `css-collected.css`, `token-usage-graph.json`.
5. `DESIGN.md` — design intent, rules, and prompt context.

Tailwind v4 consumers must preserve four lessons from the gold-standard mapping:

- `@theme` values must be literal; do not emit `var()` alias chains.
- Arbitrary values must preserve commas in gradients, `rgba()`, and shadows.
- Component classes should use plain scoped CSS when `@apply` depends on custom theme tokens.
- Preflight resets must be restored deliberately for headings, lists, margins, and form controls.

Quality gates must treat lint infrastructure failures and accessibility failures as blockers. A non-zero lint exit with no structured findings is an execution failure, not a clean lint pass. An accessibility F caps promotion readiness even when the average score is high.

## Run

```bash
node squads/design-ops/scripts/extract-from-url/run.cjs --url https://www.anthropic.com/
```

Equivalent slash-skill launcher:

```bash
node .claude/skills/design-md/run.cjs --url https://www.anthropic.com/
```

Drift mode:

```bash
node .claude/skills/design-md/run.cjs \
  --url https://brand.example.com/brandbook/guidelines \
  --compare apps/brandbook/DESIGN.md
```

## Validation

```bash
node --test squads/design-ops/scripts/extract-from-url/lib/*.test.cjs \
  squads/design-ops/scripts/extract-from-url/lib/providers/*.test.cjs \
  squads/design-ops/scripts/extract-from-url/run.test.cjs
```

Use `squads/design-ops/data/regression-ds-set.yaml` before changing `lib/design-md.cjs`, `lib/extractors.cjs`, `lib/enrich.cjs`, `lib/render-contract.cjs`, or `data/url-extract-prompt.txt`.

After changing scoring or render-contract logic, rebuild derived artifacts without LLM cost:

```bash
node squads/design-ops/scripts/extract-from-url/scripts/backfill-render-contract.cjs --only=<slug>
node squads/design-ops/scripts/extract-from-url/scripts/backfill-quality-score.cjs --only=<slug>
```

## Anti-Patterns

- Do not add Playwright, Puppeteer, Hyperbrowser, or screenshot diffing to this extractor. Visual validation is downstream.
- Do not maintain duplicate extractor logic under `.claude/skills/design-md/`.
- Do not fabricate fallback tokens. Emit extraction gaps when evidence is missing.
- Do not write canonical business data to `workspace/` from this task.
- Do not bypass the content gate unless the operator explicitly passes `--no-content-gate`.

## Related Checklists

- `squads/design-ops/checklists/design-fidelity-checklist.md`
