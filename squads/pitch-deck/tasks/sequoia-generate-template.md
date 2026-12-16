# Sequoia Template

## Task Anatomy

```yaml
task_name: "Sequoia Template"
status: active
responsible_executor: "sequoia-deck"
execution_type: Agent
input:
  - company_context: "Business, market, and timing"
output:
  - sequoia_outline: "10-slide Sequoia-style structure"
action_items:
  - "Generate the canonical slide order"
  - "Attach prompts for each slide"
acceptance_criteria:
  - "All core Sequoia slides are covered"
```

## Workflow

1. Generate the 10-slide structure.
2. Attach the key question each slide must answer.
3. Flag where additional research is required.
