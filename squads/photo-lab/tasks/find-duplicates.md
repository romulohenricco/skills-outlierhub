# Find Duplicates

**Task ID:** `find-duplicates`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.0
**Last Updated:** 2026-03-13

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Find Duplicates |
| **status** | `pending` |
| **responsible_executor** | @dedup-detective |
| **execution_type** | `Worker` |
| **input** | inventory path, optional threshold, optional algorithm, optional config file |
| **output** | dedup-report.json, dedup-summary |
| **action_items** | 7 steps |
| **acceptance_criteria** | 8 criteria |

## Overview

Detect exact and near-duplicate photos from an existing inventory.json produced by @scanner.
Exact duplicates are detected via SHA256 hash grouping (ultra-fast, zero false positives).
Near-duplicates are detected via PHash or CNN perceptual similarity (imagededup, configurable threshold).
All duplicate groups include similarity scores and keeper recommendations based on
resolution > quality > date heuristics.

This task is the operational contract behind `@dedup-detective -> *find-duplicates` and the
first functional step of the dedup pipeline.

## Input

- **inventory_path** (path)
  - Description: Path to inventory.json produced by @scanner, containing hash_sha256 fields.
  - Required: Yes
- **threshold** (float)
  - Description: Similarity threshold for near-duplicate detection (0.0 to 1.0).
  - Required: No
  - Default: 0.9
- **algorithm** (string)
  - Description: Detection algorithm: `hash` (exact only), `phash` (perceptual hash), `cnn` (CNN embeddings).
  - Required: No
  - Default: "hash"
- **config_file** (path)
  - Description: Optional path to dedup-config.yaml for threshold, algorithm, and exclusion overrides.
  - Required: No

## Output

- **dedup-report.json**
  - Description: Duplicate groups with similarity scores, keeper recommendations, and space recovery estimates.
- **dedup-summary**
  - Description: Counts by duplicate type (exact/near), total space recoverable, files analyzed.

## Dedup Report Schema

```json
{
  "groups": [
    {
      "group_id": "dup-001",
      "type": "exact",
      "similarity": 1.0,
      "keeper_candidate": "/Photos/IMG_0001.jpg",
      "keeper_reason": "highest_resolution",
      "duplicates": [
        {
          "filepath": "/Photos/backup/IMG_0001.jpg",
          "reason": "identical_hash",
          "file_size_bytes": 4521389
        }
      ],
      "space_recoverable_bytes": 4521389
    },
    {
      "group_id": "dup-002",
      "type": "near",
      "similarity": 0.94,
      "keeper_candidate": "/Photos/IMG_0042.jpg",
      "keeper_reason": "highest_resolution",
      "duplicates": [
        {
          "filepath": "/Photos/resized/IMG_0042_small.jpg",
          "reason": "near_duplicate_cnn",
          "file_size_bytes": 892456,
          "resolution_diff": "4032x3024 vs 1024x768"
        }
      ],
      "space_recoverable_bytes": 892456
    }
  ],
  "summary": {
    "total_groups": 2,
    "exact_duplicates": 1,
    "near_duplicates": 1,
    "total_space_recoverable_bytes": 5413845,
    "files_analyzed": 2109,
    "duplicates_found": 2
  }
}
```

## Action Items

### Step 1: Validate Input

- [ ] Confirm inventory.json exists at the provided path
- [ ] Confirm inventory.json is valid JSON with expected schema
- [ ] Confirm each entry contains `hash_sha256` field (required for exact detection)
- [ ] If resuming, check for existing partial dedup-report.json

### Step 2: Load Configuration

- [ ] Read threshold value (default 0.9 if not provided)
- [ ] Read algorithm selection (default "hash" if not provided)
- [ ] Load dedup-config.yaml if config_file path is provided
- [ ] Validate threshold is within 0.0-1.0 range

### Step 3: Exact Duplicate Detection

- [ ] Group all inventory entries by identical `hash_sha256` values
- [ ] Any group with 2+ entries is an exact duplicate group
- [ ] Set `type: "exact"` and `similarity: 1.0` for each group
- [ ] Report progress: "Computing hashes... {n} exact duplicate groups found"

### Step 4: Near-Duplicate Detection

- [ ] Skip this step if algorithm is "hash" (exact only)
- [ ] If algorithm is "phash": compute perceptual hashes via imagededup PHash
- [ ] If algorithm is "cnn": compute CNN embeddings via imagededup CNN
- [ ] Group files with similarity above threshold
- [ ] Set `type: "near"` and record similarity score per pair
- [ ] Report progress: "Running perceptual analysis... {n} near-duplicate groups above {threshold} threshold"

### Step 5: Group and Score

- [ ] Assign sequential group IDs (dup-001, dup-002, ...)
- [ ] Record all files in each group with metadata (filepath, file_size_bytes, reason)
- [ ] Compute `space_recoverable_bytes` per group (sum of duplicate file sizes, excluding keeper)
- [ ] For near-duplicates, include `resolution_diff` when resolution differs

### Step 6: Apply Resolution Heuristics

- [ ] For each group, rank files by: resolution (width x height) > quality_score > date_taken (oldest wins)
- [ ] Assign highest-ranked file as `keeper_candidate`
- [ ] Record `keeper_reason` (highest_resolution, best_quality, oldest_capture)
- [ ] All other files in the group are marked as duplicates to remove

### Step 7: Generate Report

- [ ] Write dedup-report.json with all groups following the schema above
- [ ] Compute summary: total_groups, exact_duplicates, near_duplicates, total_space_recoverable_bytes, files_analyzed, duplicates_found
- [ ] Display summary table to user
- [ ] Report: "Dedup analysis complete. {total_groups} groups, {space_recoverable} recoverable"

## Error Handling

| Condition | Response |
|-----------|----------|
| inventory.json missing | Fail fast with clear error, suggest running *scan first |
| inventory.json invalid JSON | Fail fast with parse error details |
| hash_sha256 field missing from entries | Warn user, suggest re-scanning with hash computation enabled |
| Hash computation failure on a file | Log error, skip file, continue analysis |
| Threshold out of range (< 0.0 or > 1.0) | Warn user, fall back to default 0.9 |
| Threshold too low (< 0.5) | Warn about excessive false positives, recommend 0.85-0.95 |
| Near-duplicate computation timeout | Report partial results, suggest reducing library size or using hash-only |
| Config file not found | Warn user, proceed with defaults |

## Acceptance Criteria

- [ ] **AC-1:** Exact duplicates detected via SHA256 hash grouping from inventory.json
- [ ] **AC-2:** Near-duplicates detected via PHash or CNN when algorithm is specified
- [ ] **AC-3:** Threshold is configurable with default 0.9
- [ ] **AC-4:** Output groups include similarity scores per duplicate pair
- [ ] **AC-5:** Keeper candidate selected using resolution > quality > date heuristic
- [ ] **AC-6:** dedup-report.json follows the documented schema
- [ ] **AC-7:** Summary reports total groups, space recoverable, and duplicate counts by type
- [ ] **AC-8:** Error handling prevents partial or corrupted report state

## Handoff

| Attribute | Value |
|-----------|-------|
| **Upstream** | `@scanner -> inventory.json (with hash_sha256 fields)` |
| **Primary Executor** | `@dedup-detective` |
| **Downstream Consumers** | `@dedup-detective -> *resolve-duplicates`, `@organizer (dedup-report used to exclude duplicates)` |

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
