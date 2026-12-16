---
name: design-review
description: >
  Comprehensive design review for frontend PRs and UI changes.
  Use when reviewing *.tsx, *.jsx, *.css changes against the project's design
  system, accessibility (WCAG 2.1 AA), visual consistency, and
  responsiveness. Triggers on: "review my UI", "check design", "audit
  this component", "review PR design", "design check".
metadata:
  author: adaptado de OneRedOak/claude-code-workflows (MIT)
  version: "1.0.0"
---

# Design Review Skill — 8-Phase Pipeline

Design review against the project's own design system, accessibility and
frontend patterns. Requires Playwright MCP for full visual verification.
Degrades gracefully to rule-based validation if Playwright unavailable.

## Phase 0: Preparation

- Read the PR description or file list to understand scope
- Identify changed files: *.tsx, *.jsx, *.css, *.module.css
- Confirm dev server is running (or note it is not)
- Configure initial viewport: 1440x900 desktop

## Phase 1: Design System Compliance

Check every changed file against the project's design-system rules. The package and component names below
are the example this skill was written for and do not ship with this repository: replace them with yours.

- All component imports from `@sua-empresa/ui` (never from shadcn directly)
- All token usage from `@sua-empresa/tokens` (no hardcoded colors/spacing)
- Form fields use `Field` + `FieldLabel` system (not raw divs)
- Empty states use `Empty` + `EmptyHeader` + `EmptyTitle`
- Loading buttons use `Spinner` (not custom spinner)

**Severity:** [Blocker] for direct shadcn imports. [High-Priority] for hardcoded tokens.

## Phase 2: Interaction and User Flow

If Playwright MCP available:
- Navigate to the component in browser
- Execute primary user flow
- Test interactive states: hover, active, disabled, focus
- Verify destructive action confirmations exist
- Assess perceived performance

If Playwright unavailable:
- Static analysis of event handlers and state management
- Note: "Playwright unavailable — visual verification skipped"

## Phase 3: Responsiveness Testing

If Playwright available:
- Desktop (1440px) — screenshot
- Tablet (768px) — verify layout
- Mobile (375px) — verify touch targets ≥44px, no horizontal scroll

If Playwright unavailable:
- Review Tailwind responsive prefixes (`md:`, `lg:`, `sm:`)
- Verify `mobile-first` pattern in class ordering

## Phase 4: Visual Polish

- Hierarquia tipográfica clara e entrelinha confortável (1.5-1.7 no corpo)
- Paleta e fontes conforme o design system do projeto
- Espaçamento e alinhamento consistentes
- Cores por token semântico

## Phase 5: Accessibility (WCAG 2.1 AA)

- Complete keyboard navigation (Tab order logical)
- Visible focus states on all interactive elements
- Enter/Space activation works
- Semantic HTML (button not div, nav not div, etc.)
- Form labels associated with inputs
- Image alt text present
- Color contrast ≥4.5:1 for text

## Phase 6: Robustness

- Form validation with invalid inputs
- Content overflow (very long strings, many items)
- Loading state present
- Empty state present (uses `Empty` component)
- Error state present

## Phase 7: Code Health

- Component reuse (no duplication of existing design-system components)
- No magic numbers (spacing from Tailwind scale, not `p-[13px]`)
- No `any` TypeScript types

## Phase 8: Report

Structure every report as:

```markdown
### Design Review Summary
[Positive opening + overall assessment]

### Findings

#### Blockers
- [Specific problem + file:line + impact]

#### High-Priority
- [Specific problem + impact]

#### Medium-Priority / Suggestions
- [Specific problem]

#### Nitpicks
- Nit: [Minor detail]
```

## Triage Matrix

| Severity | Criteria |
|---|---|
| **[Blocker]** | Direct shadcn import, hardcoded color, missing a11y label, broken keyboard nav |
| **[High-Priority]** | Wrong token, missing responsive breakpoint, no empty/error state |
| **[Medium-Priority]** | Suboptimal pattern, minor spacing inconsistency |
| **[Nitpick]** | Stylistic preference, minor naming |

## Quick Visual Check (PostToolUse — lightweight version)

After EVERY Write/Edit on *.tsx:
1. Check imports → design-system package only
2. Check tokens → no hardcoded values
3. Check forms → Field system used
4. Check empty states → Empty component used
5. Check colors → semantic tokens only
6. Check responsive → mobile-first classes present
7. Flag blockers inline immediately
