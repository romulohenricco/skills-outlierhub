# Alias Task: Strategy

## Task Anatomy

```yaml
task_name: "Strategy Alias"
status: active
responsible_executor: "kawasaki"
execution_type: Agent
input:
  - source_context: "Delegates to evangelism-strategy.md"
output:
  - alias_resolution: "Maps legacy short reference to canonical task"
action_items:
  - "Load evangelism-strategy.md when this alias is referenced"
acceptance_criteria:
  - "Legacy alias resolves deterministically"
```
