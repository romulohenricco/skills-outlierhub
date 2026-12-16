# Alias Task: Sizing

## Task Anatomy

```yaml
task_name: "Sizing Alias"
status: active
responsible_executor: "cooley"
execution_type: Hybrid
input:
  - source_context: "Delegates to market-sizing.md"
output:
  - alias_resolution: "Maps legacy short reference to canonical task"
action_items:
  - "Load market-sizing.md when this alias is referenced"
acceptance_criteria:
  - "Legacy alias resolves deterministically"
```
