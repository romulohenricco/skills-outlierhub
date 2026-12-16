# Alias Task: Shift

## Task Anatomy

```yaml
task_name: "Shift Alias"
status: active
responsible_executor: "raskin"
execution_type: Agent
input:
  - source_context: "Delegates to identify-shift.md"
output:
  - alias_resolution: "Maps legacy short reference to canonical task"
action_items:
  - "Load identify-shift.md when this alias is referenced"
acceptance_criteria:
  - "Legacy alias resolves deterministically"
```
