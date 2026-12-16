# Alias Task: Elements Workflow

## Task Anatomy

```yaml
task_name: "Elements Workflow Alias"
status: active
responsible_executor: "raskin"
execution_type: Agent
input:
  - source_context: "Delegates to five-elements-workflow.md"
output:
  - alias_resolution: "Maps legacy short reference to canonical task"
action_items:
  - "Load five-elements-workflow.md when this alias is referenced"
acceptance_criteria:
  - "Legacy alias resolves deterministically"
```
