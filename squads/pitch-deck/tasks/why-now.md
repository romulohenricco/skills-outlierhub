# Alias Task: Why Now

## Task Anatomy

```yaml
task_name: "Why Now Alias"
status: active
responsible_executor: "sequoia-deck"
execution_type: Agent
input:
  - source_context: "Delegates to sequoia-why-now.md"
output:
  - alias_resolution: "Maps legacy short reference to canonical task"
action_items:
  - "Load sequoia-why-now.md when this alias is referenced"
acceptance_criteria:
  - "Legacy alias resolves deterministically"
```
