# Alias Task: Deck

## Task Anatomy

```yaml
task_name: "Deck Alias"
status: active
responsible_executor: "kawasaki"
execution_type: Agent
input:
  - source_context: "Delegates to structure-deck.md"
output:
  - alias_resolution: "Maps legacy short reference to canonical task"
action_items:
  - "Load structure-deck.md when this alias is referenced"
acceptance_criteria:
  - "Legacy alias resolves deterministically"
```
