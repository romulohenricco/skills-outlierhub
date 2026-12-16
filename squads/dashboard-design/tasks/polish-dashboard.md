# polish-dashboard

> Step 6 do workflow de construcao

## Input
- Dashboard funcional (output de assemble-dashboard)

## Procedure
Aplicar **Design Mode** (do v0):
- Ajustes visuais sem regenerar codigo
- Tailwind tokens para tweaks rapidos

Performance checklist:
- Page load < 2s
- Chart render < 500ms
- No NaN, no broken numbers
- Dark + light mode completos
- Mobile responsive

Accessibility checklist:
- Contrast ratios WCAG AA
- Keyboard navigation
- Screen reader compatibility
- Touch targets >= 44px mobile

## Output
- Dashboard polido e pronto para producao
- Lighthouse score > 90
- Accessibility audit PASS
- Screenshot-ready (1280x800)

## Agents
- `performance-tester` (benchmarks)
- `accessibility-auditor` (WCAG)
- `usability-tester` (5 users protocol)
- `screenshot-marketer` (hero screenshots)

## Quality Gate
GATE-05: <2s load, dados corretos, nada quebra
GATE-06: Valor em <5min, CTA em cada critico
