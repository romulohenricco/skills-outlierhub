# Alias Task: Review

## Task Anatomy

```yaml
task_name: "Review Alias"
status: active
responsible_executor: "kawasaki"
execution_type: Agent
input:
  - source_context: "Legacy shorthand used by deck review flows"
output:
  - alias_resolution: "Maps legacy short reference to review surfaces"
action_items:
  - "Route to the relevant review checklist or specialist review task"
acceptance_criteria:
  - "Legacy alias resolves deterministically"
```
