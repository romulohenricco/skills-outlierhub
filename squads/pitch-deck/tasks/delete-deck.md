# Delete Pitch Deck

## Task Anatomy

```yaml
task_name: "Delete Pitch Deck"
status: pending
responsible_executor: "pitch-chief"
execution_type: Hybrid
input:
  - deck_identifier: "Company name or deck path"
  - confirmation: "User must confirm deletion"
output:
  - deletion_confirmation: "What was deleted"
  - backup_path: "Path to backup if applicable"
action_items:
  - "Step 1: Identify deck artifacts"
  - "Step 2: Confirm with user"
  - "Step 3: Create backup"
  - "Step 4: Remove artifacts"
acceptance_criteria:
  - "User confirmed deletion"
  - "Backup created before deletion"
  - "All artifacts removed"
```

## Execution

1. Identify all artifacts related to the deck (output files, drafts, scores)
2. Present list to user for confirmation
3. Create backup in `outputs/pitch-deck/_archive/`
4. Delete confirmed artifacts
5. Confirm deletion

## Veto Conditions

- NEVER delete without explicit user confirmation
- ALWAYS create backup before deletion
