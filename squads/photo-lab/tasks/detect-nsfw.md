# Detect NSFW Content

**Task ID:** `detect-nsfw`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.0
**Last Updated:** 2026-03-13

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Detect NSFW Content |
| **status** | `pending` |
| **responsible_executor** | @auto-tagger |
| **execution_type** | `Worker` |
| **input** | inventory.json (file paths) |
| **output** | nsfw-report.json (per-photo: filepath, nsfw_score, label, flagged boolean) |
| **action_items** | 6 steps |
| **acceptance_criteria** | 7 criteria |

## Overview

Screen photos for NSFW/explicit content using the Marqo NSFW-384 model before classification.
Each photo MUST be loaded into the model individually for analysis (same VISUAL FIRST principle
as classify-photos). This task runs BEFORE classification so that flagged photos can be excluded
from organize/rename operations downstream.

## Input

- **inventory_path** (path)
  - Description: Path to inventory.json produced by @scanner, containing file paths.
  - Required: Yes
- **threshold** (float)
  - Description: NSFW score threshold above which a photo is flagged. Range 0.0 to 1.0.
  - Required: No
  - Default: 0.7

## Output

- **nsfw-report.json**
  - Description: Per-photo NSFW analysis results with score, label, and flagged status.
- **nsfw-summary**
  - Description: Aggregate counts by label (safe/suggestive/explicit) and flagged percentage.

## NSFW Report Schema

```json
{
  "filepath": "/path/to/photo.jpg",
  "nsfw_score": 0.12,
  "label": "safe",
  "flagged": false
}
```

**Label values:**
- `safe` -- NSFW score below 0.3
- `suggestive` -- NSFW score between 0.3 and threshold
- `explicit` -- NSFW score at or above threshold

## Action Items

### Step 1: Validate Inventory

- [ ] Confirm inventory.json exists at the provided path
- [ ] Confirm inventory.json is valid JSON with filepath fields
- [ ] Report total photo count from inventory

### Step 2: Load Marqo NSFW-384 Model

- [ ] Verify Marqo/nsfw-image-detection-384 model is available (HuggingFace, local inference)
- [ ] Load model into memory (GPU if available, CPU fallback)
- [ ] Confirm model loaded and report device (cuda/cpu)

### Step 3: Analyze Each Photo (VISUAL FIRST -- Per-Photo Loop)

- [ ] **FOR EACH photo IN inventory:**
  - Load image from filepath into memory
  - Run inference through Marqo NSFW-384 model
  - Record nsfw_score (float 0.0 to 1.0)
  - Assign label based on score: safe (<0.3), suggestive (0.3 to threshold), explicit (>=threshold)
  - Set flagged boolean (true if score >= threshold)
  - Report progress: "Screening... {current}/{total} ({pct}%)"
- [ ] **CRITICAL:** This is a PER-PHOTO analysis. Each photo MUST be loaded and seen by the model.
- [ ] **NEVER** flag by filename, folder, or any non-visual signal.

### Step 4: Flag Photos Above Threshold

- [ ] Apply threshold (default 0.7) to determine flagged status
- [ ] Generate flagged photo list for downstream exclusion
- [ ] Report flagged count and percentage

### Step 5: Write nsfw-report.json

- [ ] Write all NSFW analysis results to nsfw-report.json
- [ ] Ensure each entry follows the NSFW report schema
- [ ] Include metadata header: total_photos, timestamp, threshold, model
- [ ] Validate output file is valid JSON before finalizing

### Step 6: Generate NSFW Summary

- [ ] Report label distribution: safe count, suggestive count, explicit count
- [ ] Report flagged percentage of total library
- [ ] Report score distribution: avg, median, max
- [ ] Display summary table to user

## Error Handling

| Condition | Response |
|-----------|----------|
| inventory.json missing | Fail fast with clear error, suggest running *scan first |
| inventory.json invalid JSON | Fail fast with parse error details |
| Marqo NSFW-384 model not available | Fail fast with download/install instructions |
| Image file missing/unreadable | Mark as error in report, log, continue to next photo |
| Model inference error | Log error, attempt retry once, then mark as error and continue |
| GPU out of memory | Fall back to CPU inference, warn user about slower speed |
| All photos fail analysis | Report total failure, suggest checking inventory paths |

## Acceptance Criteria

- [ ] **AC-1:** nsfw-report.json produced with score and label for each photo
- [ ] **AC-2:** VISUAL FIRST rule enforced (each photo loaded into model individually)
- [ ] **AC-3:** Threshold applied to determine flagged status (default 0.7)
- [ ] **AC-4:** Individual photo failures do not halt the full screening pass
- [ ] **AC-5:** Label distribution reported (safe/suggestive/explicit counts)
- [ ] **AC-6:** Task runs BEFORE classification to enable downstream exclusion
- [ ] **AC-7:** Flagged photos list available for downstream consumers

## Handoff

| Attribute | Value |
|-----------|-------|
| **Upstream** | `@scanner -> inventory.json (with file paths)` |
| **Primary Executor** | `@auto-tagger` |
| **Downstream Consumers** | `@auto-tagger -> *classify (exclude flagged photos or handle separately)`, `@organizer -> *organize (exclude or quarantine flagged photos)`, `@photo-chief (review flagged photos for manual decision)` |

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
