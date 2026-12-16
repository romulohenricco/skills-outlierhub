# Alias Task: The Ask

## Task Anatomy

```yaml
task_name: "The Ask Alias"
status: active
responsible_executor: "cooley"
execution_type: Agent
input:
  - source_context: "Delegates to structure-the-ask.md"
output:
  - alias_resolution: "Maps legacy short reference to canonical task"
action_items:
  - "Load structure-the-ask.md when this alias is referenced"
acceptance_criteria:
  - "Legacy alias resolves deterministically"
```
