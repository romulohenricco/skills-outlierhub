# Resolve Duplicates

**Task ID:** `resolve-duplicates`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.1

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Resolve Duplicates |
| **status** | `pending` |
| **responsible_executor** | @dedup-detective |
| **execution_type** | `Hybrid` (AI suggests, human confirms) |
| **input** | dedup report path, optional dry-run flag |
| **output** | resolution-log.json, resolution-summary |
| **action_items** | 7 steps |
| **acceptance_criteria** | 8 criteria |

## Overview

Resolve the duplicates listed in the dedup-report.json produced by *find-duplicates.
The task **never deletes a photo**: each duplicate is moved to a quarantine folder, and the manifest keeps
the original path so that it can be put back. Emptying the quarantine is up to the user, later and by hand.

Default mode is dry-run (preview what WOULD be moved without executing).

This task is the operational contract behind `@dedup-detective -> *resolve-duplicates` and
enforces the Photo Lab safety principle: NEVER delete without confirmation.

**Before running:** finish `tasks/backup-library.md` with status `completed`.

## Input

- **dedup_report_path** (path)
  - Description: Path to dedup-report.json from the *find-duplicates task.
  - Required: Yes
- **dry_run** (boolean)
  - Description: When true, preview the moves without executing. When false, execute after confirmation.
  - Required: No
  - Default: true
- **quarantine_path** (path)
  - Description: Folder that receives the duplicates. Must be on the same disk as the photos, so that moving does not need a second copy.
  - Required: No
  - Default: `.data/photo-lab/quarantine/`

## Output

- **resolution-log.json**
  - Description: Log of all resolved groups, moved files, and manifest to put them back.
- **resolution-summary**
  - Description: Counts of groups resolved, files moved, space that can be recovered, and confirmation status.

## Resolution Log Schema

```json
{
  "resolved_groups": [
    {
      "group_id": "dup-001",
      "type": "exact",
      "keeper": "/Photos/IMG_0001.jpg",
      "moved_files": [
        {
          "original_path": "/Photos/backup/IMG_0001.jpg",
          "quarantine_path": ".data/photo-lab/quarantine/20260313-1430/Photos/backup/IMG_0001.jpg",
          "file_size_bytes": 4521389,
          "sha256": "…",
          "moved_at": "2026-03-13T14:30:00Z"
        }
      ]
    }
  ],
  "summary": {
    "groups_resolved": 59,
    "files_moved": 84,
    "recoverable_bytes": 327548928,
    "keeper_files_verified": 59,
    "errors": 0,
    "confirmation_received": true,
    "dry_run": false
  }
}
```

## Action Items

### Step 1: Validate Input

- [ ] Confirm dedup-report.json exists at the provided path and is valid JSON with the expected schema
- [ ] Confirm backup-manifest.json exists with status `completed`; otherwise stop and run the backup first
- [ ] Confirm all keeper_candidate files still exist on disk
- [ ] Confirm all duplicate file paths still exist on disk
- [ ] Report count: "{n} groups, {m} duplicate files loaded from report"

### Step 2: Dry-Run Preview

- [ ] If dry_run is true (default), generate full preview of all planned moves
- [ ] For each group, show: keeper file, files to move, space that can be recovered
- [ ] Show total summary: groups to resolve, files to move, total space recoverable
- [ ] Report: "Dry-run complete. {space} recoverable across {n} files. Confirm to proceed?"
- [ ] HALT and await user decision (do not move anything in dry-run mode)

### Step 3: Request Confirmation

- [ ] Prompt format: "Type YES to move the duplicates to quarantine, or NO to abort."
- [ ] If user confirms: proceed to Step 4
- [ ] If user denies: abort with message "No changes made. All files preserved."

### Step 4: Move to Quarantine

- [ ] ONLY execute after explicit confirmation (Step 3 approval)
- [ ] Create a dated subfolder in the quarantine and keep the relative path of each file inside it
- [ ] Write the manifest entry (`original_path`, `quarantine_path`) BEFORE moving each file
- [ ] Move each duplicate file of each group; never overwrite a file that already exists in the quarantine
- [ ] NEVER move the keeper_candidate file
- [ ] Report progress: "Moving... {current}/{total} files processed"
- [ ] On per-file error: log error, skip file, continue with remaining files

### Step 5: Save the Manifest

- [ ] Save resolution-log.json with every moved file, its original path, and its quarantine path
- [ ] Tell the user how to undo: move each `quarantine_path` back to its `original_path`

### Step 6: Verify

- [ ] Confirm each moved file exists in the quarantine with the same size and hash
- [ ] Confirm each keeper file still exists on disk
- [ ] If a keeper file is missing: put the group back from quarantine and flag it for manual review
- [ ] Report verification results: "{n} moves verified, {m} keepers confirmed"

### Step 7: Generate Summary

- [ ] Compute summary: groups_resolved, files_moved, recoverable_bytes
- [ ] Record confirmation status, dry_run flag, and error count
- [ ] Display summary table to user
- [ ] Tell the user that the space is only freed when they empty the quarantine, after checking the library

## Error Handling

| Condition | Response |
|-----------|----------|
| dedup-report.json missing | Fail fast with error, suggest running *find-duplicates first |
| dedup-report.json invalid JSON | Fail fast with parse error details |
| Backup not completed | Fail fast, point to `tasks/backup-library.md` |
| User denies confirmation | Abort, report no changes made |
| File move fails (permissions) | Log error, skip file, continue with others |
| Quarantine on another disk | Stop and ask for a folder on the same disk as the photos |
| Keeper file missing before the move | Skip the group, flag for manual review |
| Partial execution interrupted | Manifest already lists what was moved; resume from it |

## Acceptance Criteria

- [ ] **AC-1:** Dry-run mode previews the moves without executing
- [ ] **AC-2:** Confirmation required before any file is moved
- [ ] **AC-3:** Manifest lists original and quarantine path of every moved file
- [ ] **AC-4:** Recoverable space matches dedup-report predictions (within tolerance of skipped files)
- [ ] **AC-5:** Keeper files NEVER moved
- [ ] **AC-6:** No photo is deleted or overwritten by this task
- [ ] **AC-7:** Resolution summary reports groups resolved and files moved
- [ ] **AC-8:** Every move can be undone from the manifest

## Handoff

| Attribute | Value |
|-----------|-------|
| **Upstream** | `@dedup-detective -> *find-duplicates (dedup-report.json)`, `@photo-chief -> *backup (backup-manifest.json)` |
| **Primary Executor** | `@dedup-detective` |
| **Downstream Consumers** | `@organizer (ignores files in quarantine)`, `@auto-tagger (operates on deduplicated set)` |

---

_Task Version: 1.1_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
