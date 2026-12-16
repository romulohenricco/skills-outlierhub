# Alias Task: Diagnostic

## Task Anatomy

```yaml
task_name: "Diagnostic Alias"
status: active
responsible_executor: "osterwalder"
execution_type: Agent
input:
  - source_context: "Delegates to bmc-diagnostic.md"
output:
  - alias_resolution: "Maps legacy short reference to canonical task"
action_items:
  - "Load bmc-diagnostic.md when this alias is referenced"
acceptance_criteria:
  - "Legacy alias resolves deterministically"
```
