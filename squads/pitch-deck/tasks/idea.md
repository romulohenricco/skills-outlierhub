# Alias Task: Idea

## Task Anatomy

```yaml
task_name: "Idea Alias"
status: active
responsible_executor: "osterwalder"
execution_type: Hybrid
input:
  - source_context: "Delegates to test-idea.md"
output:
  - alias_resolution: "Maps legacy short reference to canonical task"
action_items:
  - "Load test-idea.md when this alias is referenced"
acceptance_criteria:
  - "Legacy alias resolves deterministically"
```
