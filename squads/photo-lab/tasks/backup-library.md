# Backup Photo Library

**Task ID:** `backup-library`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.1

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Backup Photo Library |
| **status** | `pending` |
| **responsible_executor** | @photo-chief |
| **execution_type** | `Worker` |
| **input** | source path(s), backup destination (gdrive: or icloud:), optional --dry-run |
| **output** | backup-manifest.json (source-to-dest mapping, timestamps, byte counts) |
| **action_items** | 7 steps |
| **acceptance_criteria** | 8 criteria |

## Overview

Pre-operation backup via rclone to Google Drive or iCloud Drive before destructive operations
(dedup resolve, rename, organize). This task is MANDATORY before any destructive batch operation.
Dry-run first, confirm with user, then execute.

**Always use `rclone copy`, never `rclone sync`.** `sync` deletes from the destination everything that is
not in the source. With two sources and one destination, the second run would erase the first backup.

## Input

- **source_paths** (path[])
  - Description: One or more source directories containing photos to back up.
  - Required: Yes
- **backup_destination** (string)
  - Description: rclone destination with a dedicated folder, for example `gdrive:photo-backups/` or `icloud:photo-backups/`. The root of the drive (`gdrive:`) is refused.
  - Required: Yes
- **dry_run** (boolean)
  - Description: If true, only simulate the copy without transferring files.
  - Required: No
  - Default: `false`

## Output

- **backup-manifest.json**
  - Description: Manifest documenting the backup operation with source-to-dest mapping, timestamps, and byte counts per file.

## Manifest Schema

```json
{
  "backup_id": "backup-20260313-143000",
  "timestamp": "2026-03-13T14:30:00Z",
  "source_paths": ["/path/to/photos", "/media/hd-externo/fotos"],
  "destination": "gdrive:photo-backups/",
  "total_files": 1250,
  "total_bytes": 8589934592,
  "dry_run": false,
  "status": "completed",
  "files": [
    {
      "source": "/path/to/photos/IMG_001.jpg",
      "dest": "gdrive:photo-backups/photos/IMG_001.jpg",
      "bytes": 4194304,
      "timestamp": "2026-03-13T14:30:05Z"
    }
  ]
}
```

**Status values:**
- `completed` -- Backup finished successfully, all files copied
- `partial` -- Some files failed to copy, manifest contains error details
- `dry_run` -- Dry-run mode, no files were transferred
- `failed` -- Backup could not complete, see error log

## Action Items

### Step 1: Validate rclone Installation and Remote

- [ ] Confirm rclone CLI is installed and accessible in PATH
- [ ] Confirm the target remote (gdrive: or icloud:) is configured via `rclone listremotes`
- [ ] If remote not found, fail fast with setup instructions
- [ ] Refuse a destination without a folder (the root of the drive)

### Step 2: Validate Source Paths

- [ ] Confirm each source path exists and is readable
- [ ] Give each source its own subfolder in the destination (`{destination}/{source folder name}/`); if two sources share the same name, add a suffix
- [ ] Count total files and total size across all source paths
- [ ] Report source summary: path count, file count, total size, destination subfolder of each source

### Step 3: Execute Dry-Run Copy

- [ ] For each source, run `rclone copy --dry-run {source} {destination}/{subfolder}/`
- [ ] Capture dry-run output: files to transfer, files to skip, total transfer size
- [ ] Parse dry-run results into structured preview data

### Step 4: Show Preview and Request Confirmation

- [ ] Display preview table: files to copy, files to skip, total size, destination subfolder per source
- [ ] Display estimated transfer time based on file count and size
- [ ] Remind the user that the photos will be sent to the cloud account of the remote
- [ ] **HALT** and wait for user confirmation before proceeding
- [ ] If user declines, write dry-run manifest and exit gracefully

### Step 5: Execute rclone Copy

- [ ] For each source, run `rclone copy` with progress output enabled
- [ ] Monitor transfer progress and report: "{current}/{total} files ({pct}%)"
- [ ] Log any per-file errors without halting the full copy
- [ ] Capture rclone exit code and transfer stats

### Step 6: Verify Backup Integrity

- [ ] Run `rclone check {source} {destination}/{subfolder}/ --one-way` for each source
- [ ] Report any mismatches (missing files, size differences)
- [ ] If mismatches found, mark manifest status as `partial`

### Step 7: Write Backup Manifest

- [ ] Write backup-manifest.json with all file mappings, timestamps, and byte counts
- [ ] Include backup summary: total files, total bytes, duration, status
- [ ] Validate output file is valid JSON before finalizing
- [ ] Report backup completion status to user

## Error Handling

| Condition | Response |
|-----------|----------|
| rclone not installed | Fail fast with installation instructions |
| Remote not configured | Fail fast with `rclone config` setup instructions |
| Destination is the root of the drive | Fail fast: ask for a dedicated folder |
| Source path not found | Fail fast with clear error listing missing paths |
| Source path not readable | Fail fast with permissions error details |
| Dry-run fails | Report rclone error output, suggest checking remote auth |
| User declines confirmation | Write dry-run manifest, exit gracefully |
| Individual file transfer error | Log error, continue copying, mark manifest as partial |
| rclone check finds mismatches | Report mismatches, mark manifest as partial |
| Network interruption | Report connection error, suggest retry with `--retries` flag |
| Destination full / quota exceeded | Fail fast with quota error, suggest cleanup or alternative remote |

## Acceptance Criteria

- [ ] **AC-1:** backup-manifest.json produced with source-to-dest mapping for each file
- [ ] **AC-2:** Dry-run executed BEFORE any file transfer
- [ ] **AC-3:** User confirmation required before executing the copy
- [ ] **AC-4:** Individual file failures do not halt the full backup
- [ ] **AC-5:** rclone check verifies backup integrity after the copy
- [ ] **AC-6:** Manifest includes timestamps, byte counts, and status per file
- [ ] **AC-7:** Task is MANDATORY before any destructive batch operation (dedup, rename, organize)
- [ ] **AC-8:** Nothing is deleted at the destination, and each source has its own subfolder

## Handoff

| Attribute | Value |
|-----------|-------|
| **Upstream** | `@scanner -> inventory.json (identifies files to back up)` |
| **Primary Executor** | `@photo-chief` |
| **Downstream Consumers** | `@organizer -> *organize`, `@dedup-detective -> *resolve-duplicates`, `@organizer -> *rename` (all only after a completed backup) |

---

_Task Version: 1.1_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
