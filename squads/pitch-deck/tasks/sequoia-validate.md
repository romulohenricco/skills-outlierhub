# Sequoia Validate

## Task Anatomy

```yaml
task_name: "Sequoia Validate"
status: active
responsible_executor: "sequoia-deck"
execution_type: Agent
input:
  - deck_outline: "Current deck or slide summary"
output:
  - validation_report: "Coverage against Sequoia expectations"
action_items:
  - "Audit slide coverage"
  - "Check order and completeness"
acceptance_criteria:
  - "Missing or weak slides are explicit"
```

## Workflow

1. Compare the current deck against the Sequoia 10-slide shape.
2. Flag missing slides or weak logic.
3. Recommend the highest-value corrections.
