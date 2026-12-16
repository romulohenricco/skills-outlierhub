# Alias Task: MAT

## Task Anatomy

```yaml
task_name: "MAT Alias"
status: active
responsible_executor: "kawasaki"
execution_type: Hybrid
input:
  - source_context: "Delegates to create-mat.md"
output:
  - alias_resolution: "Maps legacy short reference to canonical task"
action_items:
  - "Load create-mat.md when this alias is referenced"
acceptance_criteria:
  - "Legacy alias resolves deterministically"
```
