# Restore Faces

**Task ID:** `restore-faces`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.0
**Last Updated:** 2026-03-13

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Restore Faces |
| **status** | `pending` |
| **responsible_executor** | @restorer |
| **execution_type** | `Worker` |
| **input** | source paths, fidelity weight (0.0-1.0), model preference (codeformer\|gfpgan\|auto) |
| **output** | face-restored photos in {source_dir}/restored/, restoration_summary.json, error_log.json |
| **action_items** | 7 steps |
| **acceptance_criteria** | 8 criteria |

## Overview

Restore faces in photos using CodeFormer (primary) or GFPGAN (fallback) with configurable
fidelity weight. Higher fidelity preserves more of the original face detail, lower fidelity
applies more aggressive enhancement. All outputs go to `{source_dir}/restored/` subdirectory.

This task is the operational contract behind `@restorer -> *restore-faces` and handles
model selection, face detection, GPU/cloud fallback, and EXIF preservation.

## Input

- **source_paths** (array[path])
  - Description: One or more directories or files containing photos with faces.
  - Required: Yes
- **fidelity_weight** (float: 0.0-1.0)
  - Description: Controls restoration fidelity. 0.0 = max enhancement, 1.0 = max fidelity to original.
  - Required: No
  - Default: 0.7
- **model_preference** (string: codeformer|gfpgan|auto)
  - Description: Model selection. auto tries CodeFormer first then GFPGAN.
  - Required: No
  - Default: auto
- **faces_only** (bool)
  - Description: Skip photos where no faces are detected.
  - Required: No
  - Default: true

## Output

- **Face-restored photos** in `{source_dir}/restored/`
  - Description: Photos with faces restored, preserving original composition.
- **restoration_summary.json**
  - Description: Face detection results, model used, fidelity settings, per-file results.
- **error_log.json**
  - Description: Failed files with error reasons.

## Output Schema

```json
{
  "original_path": "/Photos/portraits/IMG_0001.jpg",
  "restored_path": "/Photos/portraits/restored/IMG_0001.jpg",
  "faces_detected": 2,
  "model": "CodeFormer",
  "fidelity_weight": 0.7,
  "processing_mode": "GPU_CUDA",
  "processing_time_seconds": 3.8,
  "exif_preserved": true,
  "ai_restored_tag": "CodeFormer face restoration (fidelity 0.7)"
}
```

## Action Items

### Step 1: Validate Input

- [ ] Confirm each source path exists and is readable
- [ ] Validate fidelity_weight is in 0.0-1.0 range
- [ ] Validate model_preference is codeformer, gfpgan, or auto
- [ ] If resuming, read checkpoint state before starting

### Step 2: Detect Faces

- [ ] Run face detection on all source photos
- [ ] Record face count per photo
- [ ] If faces_only=true, filter out photos with zero faces detected
- [ ] Report: "Detected faces in {n}/{total} photos."

### Step 3: Select Model

- [ ] If model_preference=auto, try CodeFormer availability first
- [ ] If CodeFormer unavailable, fall back to GFPGAN
- [ ] If both local models unavailable, send photos to the Replicate API only after telling the user and getting confirmation
- [ ] Report selected model to user

### Step 4: Load Model

- [ ] Load selected model with fidelity weight configuration
- [ ] Detect GPU availability (CUDA/MPS)
- [ ] If GPU unavailable, send photos to the Replicate API only after telling the user and getting confirmation

### Step 5: Process Faces

- [ ] Apply face restoration to each photo with faces
- [ ] Use configured fidelity weight
- [ ] Report progress: "Processing {current}/{total} ({pct}%)..."
- [ ] Skip corrupted files with error logging

### Step 6: Preserve Metadata

- [ ] Copy all EXIF metadata from original to restored file via ExifTool
- [ ] Add AI-Restored tag: "{model} face restoration (fidelity {weight})"
- [ ] Preserve original orientation, GPS, camera, and date fields

### Step 7: Generate Summary

- [ ] Write restoration_summary.json with per-file results
- [ ] Write error_log.json with failed files and reasons
- [ ] Report total, success, failure counts, face detection stats

## Error Handling

| Condition | Response |
|-----------|----------|
| Path does not exist | Fail fast with clear path error |
| Fidelity out of range | Fail fast: "Fidelity weight must be between 0.0 and 1.0" |
| No faces detected | Report "No faces detected in source photos" and skip processing |
| CodeFormer unavailable | Fall back to GFPGAN with user notification |
| Both models unavailable | Ask before sending photos to the Replicate API; without confirmation, stop |
| Replicate API failure | Log error, mark file as failed, continue |
| Corrupted file | Log in error_log.json, skip, continue |

## Acceptance Criteria

- [ ] **AC-1:** CodeFormer is primary model with configurable fidelity (default 0.7)
- [ ] **AC-2:** Falls back to GFPGAN when CodeFormer unavailable
- [ ] **AC-3:** Uses the Replicate API only with confirmation, when both local models fail
- [ ] **AC-4:** Outputs to {source_dir}/restored/
- [ ] **AC-5:** EXIF preserved with AI-Restored tag
- [ ] **AC-6:** Face detection skips photos without faces (when faces_only=true)
- [ ] **AC-7:** Progress reporting works
- [ ] **AC-8:** Fidelity weight is user-configurable

## Handoff

| Attribute | Value |
|-----------|-------|
| **Upstream** | `@restorer -> *restore-faces`, `@photo-chief -> *restore` |
| **Primary Executor** | `@restorer` |
| **Downstream Consumers** | `@restorer (*batch-restore pipeline)`, `@face-clusterer`, `@organizer` |

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
