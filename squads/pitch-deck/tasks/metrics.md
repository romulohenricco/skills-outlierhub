# Alias Task: Metrics

## Task Anatomy

```yaml
task_name: "Metrics Alias"
status: active
responsible_executor: "cooley"
execution_type: Agent
input:
  - source_context: "Delegates to traction-metrics.md"
output:
  - alias_resolution: "Maps legacy short reference to canonical task"
action_items:
  - "Load traction-metrics.md when this alias is referenced"
acceptance_criteria:
  - "Legacy alias resolves deterministically"
```
