# Upscale Photos

**Task ID:** `upscale-photos`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.0
**Last Updated:** 2026-03-13

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Upscale Photos |
| **status** | `pending` |
| **responsible_executor** | @restorer |
| **execution_type** | `Worker` |
| **input** | source paths, scale factor (2x or 4x), GPU mode (auto\|local\|cloud) |
| **output** | upscaled photos in {source_dir}/restored/, upscale_summary.json, error_log.json |
| **action_items** | 6 steps |
| **acceptance_criteria** | 7 criteria |

## Overview

Upscale photos 2x or 4x using Real-ESRGAN with detail preservation. All outputs go to
`{source_dir}/restored/` subdirectory with mirrored directory structure. EXIF metadata is
preserved from the original and AI-Restored tag is added to output metadata.

This task is the operational contract behind `@restorer -> *upscale` and handles GPU
detection, optional cloud processing via Replicate API (with confirmation), and batch progress reporting.

## Input

- **source_paths** (array[path])
  - Description: One or more directories or files to upscale.
  - Required: Yes
- **scale_factor** (int: 2 or 4)
  - Description: Upscaling multiplier. 2x uses RealESRGAN_x2plus, 4x uses RealESRGAN_x4plus.
  - Required: No
  - Default: 2
- **gpu_mode** (string: auto|local|cloud)
  - Description: GPU processing mode. auto detects GPU and asks before using the cloud. local forces GPU only. cloud forces Replicate API.
  - Required: No
  - Default: auto
- **checkpoint_file** (path)
  - Description: Optional checkpoint state to resume an interrupted upscale batch.
  - Required: No

## Output

- **Upscaled photos** in `{source_dir}/restored/`
  - Description: Upscaled photos with mirrored directory structure.
- **upscale_summary.json**
  - Description: Summary with counts, GPU mode used, processing time, per-file results.
- **error_log.json**
  - Description: Failed files with error reasons.

## Output Schema

```json
{
  "original_path": "/Photos/old_scans/scan_001.jpg",
  "restored_path": "/Photos/old_scans/restored/scan_001.jpg",
  "scale_factor": 4,
  "original_resolution": "800x600",
  "upscaled_resolution": "3200x2400",
  "model": "RealESRGAN_x4plus",
  "processing_mode": "GPU_CUDA",
  "processing_time_seconds": 2.4,
  "exif_preserved": true,
  "ai_restored_tag": "Real-ESRGAN 4x upscale"
}
```

## Action Items

### Step 1: Validate Input

- [ ] Confirm each source path exists and is readable
- [ ] Confirm at least one supported photo format is present
- [ ] Validate scale_factor is 2 or 4
- [ ] If resuming, read checkpoint state before starting

### Step 2: Load Model

- [ ] Detect GPU availability (CUDA for Linux/Windows, MPS for macOS)
- [ ] If gpu_mode=auto and GPU unavailable, send photos to the Replicate API only after telling the user and getting confirmation
- [ ] If gpu_mode=local and GPU unavailable, fail with clear error
- [ ] Load appropriate Real-ESRGAN model (RealESRGAN_x2plus or RealESRGAN_x4plus)

### Step 3: Process Photos

- [ ] Upscale each photo maintaining aspect ratio
- [ ] Report progress: "Upscaling... {current}/{total} files processed"
- [ ] Skip unsupported formats with warning logged
- [ ] Convert RAW formats to JPEG before processing

### Step 4: Preserve Metadata

- [ ] Copy all EXIF metadata from original to upscaled file via ExifTool
- [ ] Add AI-Restored tag: "Real-ESRGAN {scale}x upscale"
- [ ] Preserve original orientation, GPS, camera, and date fields

### Step 5: Write Output

- [ ] Create `{source_dir}/restored/` directory if not exists
- [ ] Mirror source directory structure in restored/ folder
- [ ] Save upscaled photos with original filenames
- [ ] NEVER overwrite original files

### Step 6: Generate Summary

- [ ] Write upscale_summary.json with per-file results
- [ ] Write error_log.json with failed files and reasons
- [ ] Report total count, success count, failure count, processing time

## Error Handling

| Condition | Response |
|-----------|----------|
| Path does not exist | Fail fast with clear path error |
| Unsupported format | Skip file, log warning, continue processing |
| GPU unavailable (auto mode) | Ask before sending photos to the Replicate API; without confirmation, stop |
| GPU unavailable (local mode) | Fail with error: "No GPU detected. Use --gpu-mode auto or --gpu-mode cloud" |
| Replicate API failure | Log error, mark file as failed, continue with remaining files |
| Corrupted file | Log in error_log.json, skip, continue |
| Scale factor invalid | Fail fast: "Scale factor must be 2 or 4" |

## Acceptance Criteria

- [ ] **AC-1:** Supports 2x and 4x upscaling via Real-ESRGAN
- [ ] **AC-2:** Outputs to {source_dir}/restored/ without overwriting originals
- [ ] **AC-3:** EXIF metadata preserved from original
- [ ] **AC-4:** AI-Restored tag added with model and scale info
- [ ] **AC-5:** GPU/cloud fallback works (auto, local, cloud modes)
- [ ] **AC-6:** Progress reporting works
- [ ] **AC-7:** Error handling logs failures without halting batch

## Handoff

| Attribute | Value |
|-----------|-------|
| **Upstream** | `@restorer -> *upscale`, `@photo-chief -> *restore` |
| **Primary Executor** | `@restorer` |
| **Downstream Consumers** | `@restorer (*batch-restore pipeline)`, `@organizer`, `@face-clusterer` |

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
