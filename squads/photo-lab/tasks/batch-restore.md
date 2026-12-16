# Batch Restore

**Task ID:** `batch-restore`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.0
**Last Updated:** 2026-03-13

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Batch Restore |
| **status** | `pending` |
| **responsible_executor** | @restorer |
| **execution_type** | `Worker` |
| **input** | source paths, pipeline config (enable/disable steps), per-step parameters |
| **output** | fully restored photos in {source_dir}/restored/, batch_restore_summary.json, error_log.json |
| **action_items** | 8 steps |
| **acceptance_criteria** | 9 criteria |

## Overview

Run a composable restoration pipeline on a set of photos. The pipeline analyzes each photo
and applies the appropriate combination of upscaling, face restoration, colorization, and
denoising based on detected characteristics. Each step is independently configurable via
enable/disable flags and per-step parameters.

Pipeline composition: `upscale -> restore-faces -> colorize -> denoise`

All outputs go to `{source_dir}/restored/` subdirectory. This task is the operational
contract behind `@restorer -> *batch-restore`.

## Input

- **source_paths** (array[path])
  - Description: One or more directories or files to process through the restoration pipeline.
  - Required: Yes
- **enable_upscale** (bool)
  - Description: Enable upscaling step for low-resolution photos.
  - Required: No
  - Default: true
- **enable_face_restore** (bool)
  - Description: Enable face restoration step for photos with detected faces.
  - Required: No
  - Default: true
- **enable_colorize** (bool)
  - Description: Enable colorization step for B&W photos.
  - Required: No
  - Default: true
- **enable_denoise** (bool)
  - Description: Enable denoising step.
  - Required: No
  - Default: false
- **upscale_threshold** (string)
  - Description: Resolution threshold below which upscaling is applied, in WIDTHxHEIGHT format.
  - Required: No
  - Default: "1920x1080"
- **scale_factor** (int: 2 or 4)
  - Description: Upscaling multiplier passed to upscale step.
  - Required: No
  - Default: 2
- **fidelity_weight** (float: 0.0-1.0)
  - Description: Fidelity weight passed to face restoration step.
  - Required: No
  - Default: 0.7
- **render_factor** (int: 10-40)
  - Description: Render factor passed to colorization step.
  - Required: No
  - Default: 35

## Output

- **Fully restored photos** in `{source_dir}/restored/`
  - Description: Photos processed through the applicable pipeline steps.
- **batch_restore_summary.json**
  - Description: Composite summary with step-by-step results per photo.
- **error_log.json**
  - Description: Failed files with error reasons and step where failure occurred.

## Output Schema

```json
{
  "original_path": "/Photos/grandma/photo_001.jpg",
  "restored_path": "/Photos/grandma/restored/photo_001.jpg",
  "pipeline_applied": ["upscale", "restore_faces", "colorize"],
  "upscale": {
    "scale_factor": 2,
    "model": "RealESRGAN_x2plus"
  },
  "face_restore": {
    "model": "CodeFormer",
    "fidelity": 0.7,
    "faces_detected": 1
  },
  "colorize": {
    "model": "DeOldify",
    "render_factor": 35,
    "was_bw": true
  },
  "total_processing_time_seconds": 12.3,
  "exif_preserved": true,
  "ai_tags": ["Real-ESRGAN 2x upscale", "CodeFormer face restoration", "DeOldify colorization"]
}
```

## Pipeline Composition

```
Analyze Photo
  |
Decision: Upscale? (if resolution < threshold AND enable_upscale=true)
  | (yes)
Upscale 2x/4x
  |
Decision: Restore Faces? (if faces detected AND enable_face_restore=true)
  | (yes)
Restore Faces (CodeFormer/GFPGAN)
  |
Decision: Colorize? (if B&W detected AND enable_colorize=true)
  | (yes)
Colorize (DeOldify)
  |
Decision: Denoise? (if enable_denoise=true)
  | (yes)
Denoise
  |
Write Final Output to restored/
```

## Action Items

### Step 1: Validate Input

- [ ] Confirm each source path exists and is readable
- [ ] Validate all configuration parameters (scale_factor, fidelity_weight, render_factor, upscale_threshold)
- [ ] Parse upscale_threshold into width and height integers
- [ ] Verify at least one pipeline step is enabled

### Step 2: Analyze Photos

- [ ] For each photo, detect:
  - [ ] Resolution (width x height) for upscale decision
  - [ ] Face presence for face restoration decision
  - [ ] B&W status via histogram saturation and EXIF ColorSpace
- [ ] Report analysis summary:
  - "Detected: {n} low-resolution photos, {m} photos with faces, {k} B&W photos"

### Step 3: Upscale (Conditional)

- [ ] If enable_upscale=true, process photos with resolution < upscale_threshold
- [ ] Use Real-ESRGAN with configured scale_factor
- [ ] Follow upscale-photos.md workflow for each qualifying photo
- [ ] Report: "Step 1/{total_steps}: Upscaling low-resolution photos..."

### Step 4: Restore Faces (Conditional)

- [ ] If enable_face_restore=true, process photos with detected faces
- [ ] Use CodeFormer (primary) or GFPGAN (fallback) with configured fidelity_weight
- [ ] Follow restore-faces.md workflow for each qualifying photo
- [ ] Report: "Step 2/{total_steps}: Restoring faces..."

### Step 5: Colorize (Conditional)

- [ ] If enable_colorize=true, process B&W photos
- [ ] Use DeOldify with configured render_factor
- [ ] Follow colorize-photos.md workflow for each qualifying photo
- [ ] VETO: Never colorize already-colored photos (inherits from colorize-photos.md safety)
- [ ] Report: "Step 3/{total_steps}: Colorizing B&W photos..."

### Step 6: Denoise (Conditional)

- [ ] If enable_denoise=true, process all pipeline output photos
- [ ] Follow denoise-photos.md workflow
- [ ] Report: "Step 4/{total_steps}: Denoising..."

### Step 7: Preserve Metadata

- [ ] Ensure EXIF metadata is preserved through all pipeline steps
- [ ] Accumulate AI tags from each applied step
- [ ] Write composite AI tag set to final output metadata
- [ ] Final tags format: array of step-specific tags

### Step 8: Generate Summary

- [ ] Write batch_restore_summary.json with per-photo pipeline results
- [ ] Write error_log.json with failures and the step where each failure occurred
- [ ] Report per-photo breakdown: which steps were applied
- [ ] Report totals: photos processed, steps applied, failures, total processing time

## Error Handling

| Condition | Response |
|-----------|----------|
| Path does not exist | Fail fast with clear path error |
| No pipeline steps enabled | Fail fast: "At least one pipeline step must be enabled" |
| Invalid configuration parameter | Fail fast with parameter-specific error message |
| Step failure for a photo | Log failure with step name, skip to next photo, continue pipeline |
| GPU unavailable | Tell the user that photos would be sent to the Replicate API; continue only with confirmation |
| All photos fail analysis | Report "No photos qualify for any pipeline step" and halt |

## Acceptance Criteria

- [ ] **AC-1:** Composite pipeline: upscale -> face restore -> colorize -> denoise
- [ ] **AC-2:** Each step independently configurable via enable_* flags
- [ ] **AC-3:** Auto-detection decides which steps apply (resolution, faces, B&W)
- [ ] **AC-4:** All configuration parameters passed through (scale, fidelity, render_factor)
- [ ] **AC-5:** EXIF preserved throughout entire pipeline
- [ ] **AC-6:** AI tags accumulated from all applied steps
- [ ] **AC-7:** Outputs to {source_dir}/restored/
- [ ] **AC-8:** Progress reporting shows step-by-step status
- [ ] **AC-9:** Summary shows which pipeline steps were applied per photo

## Handoff

| Attribute | Value |
|-----------|-------|
| **Upstream** | `@restorer -> *batch-restore`, `@photo-chief -> *restore` |
| **Primary Executor** | `@restorer` |
| **Downstream Consumers** | `@organizer`, `@face-clusterer`, User |

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
