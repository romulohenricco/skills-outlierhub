# Update Pitch Deck

## Task Anatomy

```yaml
task_name: "Update Pitch Deck"
status: pending
responsible_executor: "pitch-chief → specialist agents"
execution_type: Hybrid
input:
  - existing_deck: "Current deck content"
  - feedback: "Investor feedback, score results, or specific issues"
  - update_scope: "full | narrative_only | structure_only | visuals_only | specific_slides"
output:
  - updated_deck: "Revised deck with changes applied"
  - change_log: "What changed and why"
  - re_score: "Updated scorecard"
action_items:
  - "Step 1: Identify what needs updating based on feedback"
  - "Step 2: Route to appropriate specialist"
  - "Step 3: Apply changes"
  - "Step 4: Re-score affected dimensions"
acceptance_criteria:
  - "All identified issues addressed"
  - "Change log documents each modification"
  - "Re-score shows improvement on changed dimensions"
  - "No regression on unchanged dimensions"
```

## Update Routing

| Update Scope | Agent | Action |
|-------------|-------|--------|
| full | pitch-chief coordinates all | Re-run full create-deck flow |
| narrative_only | raskin | Rewrite strategic narrative |
| structure_only | kawasaki | Restructure slides |
| visuals_only | reynolds | Visual redesign direction |
| specific_slides | varies | Route per slide type |
| investor_feedback | cooley | Address investor-specific concerns |
| delivery_prep | gallo | Coaching for updated content |

## Veto Conditions

- Do NOT update without understanding the feedback context
- Do NOT change narrative without checking structural impact
- Do NOT skip re-scoring after updates
