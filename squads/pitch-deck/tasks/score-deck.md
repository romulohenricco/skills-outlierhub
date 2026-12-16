# Score Pitch Deck

## Task Anatomy

```yaml
task_name: "Score Pitch Deck"
status: pending
responsible_executor: "pitch-chief"
execution_type: Agent
input:
  - deck_content: "Slide-by-slide content of the deck"
  - pitch_type: "investor | sales | demo_day | board | one_pager"
output:
  - scorecard: "Deck Quality Scorecard with per-dimension scores"
  - verdict: "READY | NEEDS_WORK | NOT_READY"
action_items:
  - "Score each dimension 0-10"
  - "Calculate weighted overall score"
  - "Generate verdict"
acceptance_criteria:
  - "All 7 dimensions scored"
  - "Weighted score calculated"
  - "Clear verdict with justification"
```

## Deck Quality Scorecard

### Scoring Dimensions

| # | Dimension | Weight | Agent | What It Measures |
|---|-----------|--------|-------|-----------------|
| 1 | Business Clarity | 0.20 | osterwalder | BMC completeness, VPC fit, model viability |
| 2 | Structure | 0.15 | kawasaki | 10/20/30 compliance, slide necessity, flow |
| 3 | Narrative | 0.20 | raskin | Shift presence, promised land, evidence |
| 4 | Investor Signal | 0.15 | cooley | Metrics credibility, ask structure, red flags |
| 5 | Delivery Readiness | 0.10 | gallo | Headline clarity, jaw-dropper, story presence |
| 6 | Visual Quality | 0.10 | reynolds | Signal-to-noise, whitespace, one-idea-per-slide |
| 7 | Template Match | 0.10 | sequoia-deck | Standard format compliance, section completeness |

### Scoring Rubric

**9-10:** Exceptional. Ready to pitch top-tier VCs/audiences.
**7-8:** Strong. Minor polish needed. Can pitch with confidence.
**5-6:** Adequate. Notable gaps. Needs focused improvement.
**3-4:** Weak. Fundamental issues. Significant rework needed.
**1-2:** Not ready. Missing critical elements. Start over on this dimension.

### Verdict Thresholds

| Weighted Score | Verdict | Action |
|---------------|---------|--------|
| >= 7.5 | READY | Proceed to pitch |
| 5.0 - 7.4 | NEEDS_WORK | Fix critical issues, then re-score |
| < 5.0 | NOT_READY | Major rework required |

### Veto Conditions

- Any single dimension < 3.0 → Automatic NOT_READY regardless of overall score
- Business Clarity < 5.0 → Cannot proceed (fix BMC first)
- Narrative < 5.0 → Cannot proceed (no story = no pitch)

## Output Format

```
DECK QUALITY SCORECARD
======================
Company: {name}
Type: {pitch_type}
Scored: {date}

| # | Dimension          | Score | Weight | Weighted |
|---|--------------------|-------|--------|----------|
| 1 | Business Clarity   | X/10  | 0.20   | X.XX     |
| 2 | Structure          | X/10  | 0.15   | X.XX     |
| 3 | Narrative          | X/10  | 0.20   | X.XX     |
| 4 | Investor Signal    | X/10  | 0.15   | X.XX     |
| 5 | Delivery Readiness | X/10  | 0.10   | X.XX     |
| 6 | Visual Quality     | X/10  | 0.10   | X.XX     |
| 7 | Template Match     | X/10  | 0.10   | X.XX     |
|---|--------------------|-      |--------|----------|
|   | OVERALL            |       |        | X.XX/10  |

VERDICT: {READY | NEEDS_WORK | NOT_READY}

STRENGTHS:
- {strength_1}
- {strength_2}

GAPS:
- {gap_1}: {recommendation}
- {gap_2}: {recommendation}
```
