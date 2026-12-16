# Delete Photo Lab Squad

**Task ID:** `delete-photo-lab`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.0
**Last Updated:** 2026-03-13

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Delete Photo Lab Squad |
| **status** | `pending` |
| **responsible_executor** | @squad-chief |
| **execution_type** | `Hybrid` |
| **input** | Delete confirmation from user |
| **output** | Squad removed, registry updated |
| **action_items** | 4 steps |
| **acceptance_criteria** | 3 criteria |

## Overview

Safely remove the photo-lab squad from the Mega Brain ecosystem. Requires explicit
user confirmation before any destructive action.

## Action Items

### Step 1: Confirm Deletion

- [ ] Ask user: "Are you sure you want to delete the photo-lab squad? This will remove all agents, tasks, workflows, and data files."
- [ ] VETO: Do NOT proceed without explicit "yes" confirmation

### Step 2: Remove Squad Files

- [ ] Delete `squads/photo-lab/` directory and all contents
- [ ] Remove photo-lab entry from `.claude/commands/` if synced

### Step 3: Update Registry

- [ ] Run `*refresh-registry` to remove photo-lab from ecosystem registry

### Step 4: Confirm Removal

- [ ] Verify `squads/photo-lab/` no longer exists
- [ ] Report deletion complete

## Acceptance Criteria

- [ ] **AC-1:** User explicitly confirmed deletion
- [ ] **AC-2:** `squads/photo-lab/` directory removed
- [ ] **AC-3:** Ecosystem registry updated (no photo-lab entry)

## Veto Conditions

- NEVER delete without explicit user confirmation
- NEVER delete if squad is currently in use (active pipeline)

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
