# Funnel Completeness Checklist

**Checklist ID:** `funnel-completeness`
**Version:** 1.0.0
**Last Updated:** 2026-03-28
**Used By:** funnel-mapper, visual-chief
**Gate ID:** VA-QG-002

---

## When to Use

Run this checklist BEFORE delivering any sales funnel diagram. It validates that the funnel has complete business context: metrics, copy, roles, bifurcations, and revenue calculations.

---

## 1. Stage Structure (BLOCKING)

- [ ] Funnel has a minimum of 3 stages
- [ ] Stages flow sequentially (top-to-bottom or as specified)
- [ ] Every stage has a clear label
- [ ] Stage names follow business taxonomy (Awareness, Capture, Qualification, Conversion, Delivery, Expansion)
- [ ] No orphan stages (every stage connects to at least one other)

**If ANY fails: STOP. Incomplete funnel structure.**

---

## 2. Conversion Metrics (BLOCKING)

- [ ] Every stage transition has a conversion rate (percentage)
- [ ] Percentages are between 0% and 100%
- [ ] Absolute numbers provided if total volume is known
- [ ] Biggest drop-off point identified
- [ ] Final conversion rate (end-to-end) is calculable

**If ANY fails: STOP. Funnel without metrics is a list, not a funnel.**

---

## 3. Copy Per Stage (WARNING for non-awareness/capture, BLOCKING for awareness/capture)

For Awareness and Capture stages (BLOCKING):
- [ ] Headline text present
- [ ] CTA (Call to Action) present
- [ ] At least 1 objection handler identified

For other stages (WARNING):
- [ ] Stage-specific messaging or script identified
- [ ] Key talking points for the stage role

**If awareness/capture missing copy: STOP. These are the intake stages.**

---

## 4. Role Assignment (WARNING)

- [ ] Every stage has at least one responsible role
- [ ] Roles use standard taxonomy: Media Buyer, Copywriter, Designer, SDR, Closer, CS, Ops, Account Manager
- [ ] No role assigned to more than 3 stages (overload signal)

---

## 5. Bifurcations (WARNING)

- [ ] Decision points identified (minimum 1 bifurcation)
- [ ] Both paths shown at each decision point:
  - [ ] Positive path (qualified, closed, renewed)
  - [ ] Negative path (disqualified, lost, churned)
- [ ] Negative paths show recovery or exit (nurture sequence, follow-up, etc.)

---

## 6. Revenue Metrics (CONDITIONAL - only if ticket price provided)

- [ ] Total ad spend calculated
- [ ] CPL (Cost Per Lead) calculated
- [ ] CAC (Customer Acquisition Cost) calculated
- [ ] Total revenue calculated (closes x ticket price)
- [ ] ROAS calculated (revenue / ad spend)

---

## 7. Visual Compliance (WARNING)

- [ ] Maximum 4 accent colors
- [ ] Green for positive paths
- [ ] Red for drop-off / negative paths
- [ ] Blue for stages
- [ ] Amber for decision points
- [ ] Minimum 40px spacing between stages
- [ ] Stage widths proportional to volume (wider = more leads) -- optional

---

## Score Calculation

| Category | Weight | Pass = Points |
|----------|--------|---------------|
| Stage Structure | 25 | 25 |
| Conversion Metrics | 30 | 30 |
| Copy (Awareness/Capture) | 15 | 15 |
| Role Assignment | 10 | 10 |
| Bifurcations | 10 | 10 |
| Revenue Metrics | 5 | 5 (or N/A) |
| Visual Compliance | 5 | 5 |
| **TOTAL** | **100** | **100** |

**Pass threshold:** 85
**Review threshold:** 70
**Fail threshold:** < 70

---

## Quick Validation Questions

1. Can I trace the complete path from first touchpoint to close?
2. Does every transition have a number (conversion rate)?
3. Can I see what the customer reads/hears at the top of the funnel?
4. Do I know WHO is responsible at each stage?
5. Do I see what happens to leads who do NOT convert at decision points?

If any answer is NO, the funnel is incomplete.
