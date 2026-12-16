# Alias Task: Team Slide

## Task Anatomy

```yaml
task_name: "Team Slide Alias"
status: active
responsible_executor: "sequoia-deck"
execution_type: Agent
input:
  - source_context: "Delegates to sequoia-team-slide.md"
output:
  - alias_resolution: "Maps legacy short reference to canonical task"
action_items:
  - "Load sequoia-team-slide.md when this alias is referenced"
acceptance_criteria:
  - "Legacy alias resolves deterministically"
```
