# Diagnose Pitch Deck

## Task Anatomy

```yaml
task_name: "Diagnose Pitch Deck"
status: active
responsible_executor: "pitch-chief"
execution_type: Agent
input:
  - deck_context: "Current deck, notes, or verbal summary"
  - pitch_type: "investor | sales | demo_day | board | one_pager"
  - audience: "Who will review the deck"
output:
  - diagnostic_report: "Primary weaknesses, strengths, and route decision"
  - specialist_routing: "Which experts should act next"
action_items:
  - "Classify pitch type and audience"
  - "Review structure, narrative, business clarity, and delivery risk"
  - "Route follow-up work to the right specialists"
acceptance_criteria:
  - "Top 3 blockers are explicit"
  - "Next specialist route is justified"
```

## Workflow

1. Confirm the pitch type, stage, and target audience.
2. Review the current material against business clarity, structure, narrative, and investor-readiness.
3. Classify issues as strategic, structural, narrative, visual, or delivery.
4. Recommend the next command path for remediation.

## Output Contract

- `summary`
- `blocking_gaps`
- `recommended_route`
