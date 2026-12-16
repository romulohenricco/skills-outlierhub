# Colorize Photos

**Task ID:** `colorize-photos`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.0
**Last Updated:** 2026-03-13

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Colorize Photos |
| **status** | `pending` |
| **responsible_executor** | @restorer |
| **execution_type** | `Worker` |
| **input** | source paths, render factor (10-40), force colorize (bool), saturation threshold |
| **output** | colorized photos in {source_dir}/restored/, colorization_summary.json, error_log.json |
| **action_items** | 7 steps |
| **acceptance_criteria** | 8 criteria (includes VETO criterion) |

## Overview

Colorize black and white photos using DeOldify with automatic B&W detection safety.
This task includes a **VETO criterion**: NEVER colorize already-colored photos without
explicit `force_colorize=true` flag. B&W detection uses histogram saturation analysis
and EXIF ColorSpace metadata.

All outputs go to `{source_dir}/restored/` subdirectory with `_colorized` suffix.

This task is the operational contract behind `@restorer -> *colorize`.

## Input

- **source_paths** (array[path])
  - Description: One or more directories or files to colorize.
  - Required: Yes
- **render_factor** (int: 10-40)
  - Description: DeOldify render quality factor. Higher = better quality, slower processing.
  - Required: No
  - Default: 35
- **force_colorize** (bool)
  - Description: Override B&W detection safety guard. When true, colorizes all photos regardless of color status.
  - Required: No
  - Default: false
- **saturation_threshold** (int: 0-100)
  - Description: Saturation percentage below which a photo is classified as B&W.
  - Required: No
  - Default: 10

## Output

- **Colorized photos** in `{source_dir}/restored/`
  - Description: Colorized photos with `_colorized` suffix in filename.
- **colorization_summary.json**
  - Description: B&W detection results, skipped files with reasons, per-file results.
- **error_log.json**
  - Description: Failed files with error reasons.

## Output Schema

```json
{
  "original_path": "/Photos/1950s/photo_001.jpg",
  "restored_path": "/Photos/1950s/restored/photo_001_colorized.jpg",
  "was_bw": true,
  "saturation_before": 4,
  "model": "DeOldify",
  "render_factor": 35,
  "processing_mode": "GPU_CUDA",
  "processing_time_seconds": 5.2,
  "exif_preserved": true,
  "ai_colorized_tag": "DeOldify colorization (render_factor 35)"
}
```

## Action Items

### Step 1: Validate Input

- [ ] Confirm each source path exists and is readable
- [ ] Validate render_factor is in 10-40 range
- [ ] Validate saturation_threshold is in 0-100 range
- [ ] If resuming, read checkpoint state before starting

### Step 2: Detect B&W

- [ ] Check EXIF ColorSpace for Monochrome/Gray indicators
- [ ] Compute histogram saturation metrics for each photo
- [ ] Classify as B&W if saturation < saturation_threshold
- [ ] Report: "Detected {n} B&W photos, {m} already colored."

**B&W Detection Logic:**
```python
# Check EXIF ColorSpace
if exif_data.get('ColorSpace') in ['Monochrome', 'Gray']:
    is_bw = True
else:
    # Compute histogram saturation
    saturation = compute_saturation(image)
    is_bw = saturation < saturation_threshold
```

### Step 3: Skip Colored (VETO CRITERION)

- [ ] **VETO:** If force_colorize=false, skip ALL already-colored photos
- [ ] Log each skipped file with reason: "already colored"
- [ ] Report skipped files to user explicitly
- [ ] Only proceed with confirmed B&W photos
- [ ] If force_colorize=true, log override and process all photos

### Step 4: Load Model

- [ ] Load DeOldify colorization model
- [ ] Detect GPU availability (CUDA/MPS)
- [ ] If GPU unavailable, send photos to the Replicate API only after telling the user and getting confirmation

### Step 5: Colorize

- [ ] Apply DeOldify colorization with configured render_factor
- [ ] Report progress: "Colorizing... {current}/{total} files processed"
- [ ] Skip corrupted files with error logging

### Step 6: Preserve Metadata

- [ ] Copy all EXIF metadata from original to colorized file via ExifTool
- [ ] Add AI-Colorized tag: "DeOldify colorization (render_factor {factor})"
- [ ] Preserve original orientation, GPS, camera, and date fields

### Step 7: Generate Summary

- [ ] Write colorization_summary.json with per-file results and skip reasons
- [ ] Write error_log.json with failed files and reasons
- [ ] Report total, B&W processed, colored skipped, failures

## Error Handling

| Condition | Response |
|-----------|----------|
| Path does not exist | Fail fast with clear path error |
| Render factor out of range | Fail fast: "Render factor must be between 10 and 40" |
| All photos already colored | Report "No B&W photos detected. Use --force-colorize to override." and halt |
| DeOldify unavailable locally | Ask before sending photos to the Replicate API; without confirmation, stop |
| Replicate API failure | Log error, mark file as failed, continue |
| Corrupted file | Log in error_log.json, skip, continue |
| Ambiguous B&W detection | Default to NOT colorizing (conservative safety) |

## Acceptance Criteria

- [ ] **AC-1:** DeOldify model used for colorization
- [ ] **AC-2:** B&W detection via histogram saturation and EXIF ColorSpace
- [ ] **AC-3:** **VETO:** NEVER colorizes already-colored photos without force_colorize=true
- [ ] **AC-4:** Outputs to {source_dir}/restored/ with _colorized suffix
- [ ] **AC-5:** EXIF preserved with AI-Colorized tag
- [ ] **AC-6:** Skipped files logged with reason
- [ ] **AC-7:** GPU/cloud fallback works
- [ ] **AC-8:** Progress reporting works

## Handoff

| Attribute | Value |
|-----------|-------|
| **Upstream** | `@restorer -> *colorize`, `@photo-chief -> *restore` |
| **Primary Executor** | `@restorer` |
| **Downstream Consumers** | `@restorer (*batch-restore pipeline)`, `@organizer` |

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
