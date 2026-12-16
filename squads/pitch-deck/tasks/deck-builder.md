# Alias Task: Deck Builder

## Task Anatomy

```yaml
task_name: "Deck Builder Alias"
status: active
responsible_executor: "cooley"
execution_type: Agent
input:
  - source_context: "Delegates to seed-deck-builder.md"
output:
  - alias_resolution: "Maps legacy short reference to canonical task"
action_items:
  - "Load seed-deck-builder.md when this alias is referenced"
acceptance_criteria:
  - "Legacy alias resolves deterministically"
```
