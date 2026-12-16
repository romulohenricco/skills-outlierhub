# Denoise Photos

**Task ID:** `denoise-photos`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.0
**Last Updated:** 2026-03-13

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Denoise Photos |
| **status** | `pending` |
| **responsible_executor** | @restorer |
| **execution_type** | `Worker` |
| **input** | source paths, strength (0.0-1.0), algorithm (nlmeans\|bilateral\|auto) |
| **output** | denoised photos in {source_dir}/restored/, denoise_summary.json, error_log.json |
| **action_items** | 5 steps |
| **acceptance_criteria** | 6 criteria |

## Overview

Denoise photos using Non-Local Means (NLMeans) or Bilateral filtering with configurable
strength. The algorithm selection can be automatic based on photo characteristics or
explicitly set by the user. All outputs go to `{source_dir}/restored/` subdirectory.

This task is the operational contract behind `@restorer -> *denoise`.

## Input

- **source_paths** (array[path])
  - Description: One or more directories or files to denoise.
  - Required: Yes
- **strength** (float: 0.0-1.0)
  - Description: Denoising intensity. 0.0 = minimal noise reduction, 1.0 = maximum noise reduction.
  - Required: No
  - Default: 0.5
- **algorithm** (string: nlmeans|bilateral|auto)
  - Description: Denoising algorithm. auto selects based on photo characteristics (NLMeans for high ISO, Bilateral for general use).
  - Required: No
  - Default: auto

## Output

- **Denoised photos** in `{source_dir}/restored/`
  - Description: Denoised photos with reduced noise artifacts.
- **denoise_summary.json**
  - Description: Algorithm used, strength applied, per-file results.
- **error_log.json**
  - Description: Failed files with error reasons.

## Output Schema

```json
{
  "original_path": "/Photos/noisy/IMG_0001.jpg",
  "restored_path": "/Photos/noisy/restored/IMG_0001.jpg",
  "algorithm": "nlmeans",
  "strength": 0.5,
  "processing_time_seconds": 1.8,
  "exif_preserved": true,
  "ai_restored_tag": "Denoised with NLMeans (strength 0.5)"
}
```

## Action Items

### Step 1: Validate Input

- [ ] Confirm each source path exists and is readable
- [ ] Validate strength is in 0.0-1.0 range
- [ ] Validate algorithm is nlmeans, bilateral, or auto
- [ ] If resuming, read checkpoint state before starting

### Step 2: Select Algorithm

- [ ] If algorithm=auto, analyze photo characteristics
  - [ ] Check EXIF ISO value: high ISO (>1600) suggests NLMeans
  - [ ] Check noise pattern: uniform noise suggests NLMeans, edge-preserving needs Bilateral
  - [ ] Default to NLMeans when characteristics are ambiguous
- [ ] If algorithm=nlmeans or bilateral, use the specified algorithm
- [ ] Report selected algorithm to user

### Step 3: Apply Denoising

- [ ] Process each photo with selected algorithm and configured strength
- [ ] NLMeans: Use cv2.fastNlMeansDenoisingColored with strength-mapped h parameter
- [ ] Bilateral: Use cv2.bilateralFilter with strength-mapped parameters
- [ ] Report progress: "Denoising... {current}/{total} files processed"
- [ ] Skip corrupted files with error logging

### Step 4: Preserve Metadata

- [ ] Copy all EXIF metadata from original to denoised file via ExifTool
- [ ] Add AI-Restored tag: "Denoised with {algorithm} (strength {strength})"
- [ ] Preserve original orientation, GPS, camera, and date fields

### Step 5: Generate Summary

- [ ] Write denoise_summary.json with per-file results
- [ ] Write error_log.json with failed files and reasons
- [ ] Report total, success, failure counts, algorithm distribution

## Error Handling

| Condition | Response |
|-----------|----------|
| Path does not exist | Fail fast with clear path error |
| Strength out of range | Fail fast: "Strength must be between 0.0 and 1.0" |
| Invalid algorithm | Fail fast: "Algorithm must be nlmeans, bilateral, or auto" |
| Corrupted file | Log in error_log.json, skip, continue |
| Unsupported format | Skip file, log warning, continue |

## Acceptance Criteria

- [ ] **AC-1:** Supports NLMeans and Bilateral denoising algorithms
- [ ] **AC-2:** Strength parameter configurable (0.0-1.0)
- [ ] **AC-3:** Outputs to {source_dir}/restored/
- [ ] **AC-4:** EXIF preserved with AI-Restored tag
- [ ] **AC-5:** Progress reporting works
- [ ] **AC-6:** Error handling logs failures

## Handoff

| Attribute | Value |
|-----------|-------|
| **Upstream** | `@restorer -> *denoise`, `@photo-chief -> *restore` |
| **Primary Executor** | `@restorer` |
| **Downstream Consumers** | `@restorer (*batch-restore pipeline)`, `@organizer` |

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
