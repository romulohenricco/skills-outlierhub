# Alias Task: Market Size

## Task Anatomy

```yaml
task_name: "Market Size Alias"
status: active
responsible_executor: "sequoia-deck"
execution_type: Hybrid
input:
  - source_context: "Delegates to sequoia-market-size.md"
output:
  - alias_resolution: "Maps legacy short reference to canonical task"
action_items:
  - "Load sequoia-market-size.md when this alias is referenced"
acceptance_criteria:
  - "Legacy alias resolves deterministically"
```
