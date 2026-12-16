# Alias Task: Validate

## Task Anatomy

```yaml
task_name: "Validate Alias"
status: active
responsible_executor: "sequoia-deck"
execution_type: Agent
input:
  - source_context: "Delegates to sequoia-validate.md"
output:
  - alias_resolution: "Maps legacy short reference to canonical task"
action_items:
  - "Load sequoia-validate.md when this alias is referenced"
acceptance_criteria:
  - "Legacy alias resolves deterministically"
```
