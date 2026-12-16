# Market Sizing

## Task Anatomy

```yaml
task_name: "Market Sizing"
status: active
responsible_executor: "cooley"
execution_type: Hybrid
input:
  - market_context: "Category, ICP, geography, and pricing model"
output:
  - tam_sam_som: "Market sizing view with assumptions"
action_items:
  - "Build top-down market framing"
  - "Build bottom-up sanity check"
  - "Flag fragile assumptions"
acceptance_criteria:
  - "TAM, SAM, and SOM logic is transparent"
```

## Workflow

1. Define the broad market.
2. Narrow to reachable and serviceable segments.
3. Add a bottom-up check using sales or usage assumptions.
