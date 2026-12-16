# Alias Task: Generate Template

## Task Anatomy

```yaml
task_name: "Generate Template Alias"
status: active
responsible_executor: "sequoia-deck"
execution_type: Agent
input:
  - source_context: "Delegates to sequoia-generate-template.md"
output:
  - alias_resolution: "Maps legacy short reference to canonical task"
action_items:
  - "Load sequoia-generate-template.md when this alias is referenced"
acceptance_criteria:
  - "Legacy alias resolves deterministically"
```
