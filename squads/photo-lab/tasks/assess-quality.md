# Assess Photo Quality

**Task ID:** `assess-quality`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.0
**Last Updated:** 2026-03-13

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Assess Photo Quality |
| **status** | `pending` |
| **responsible_executor** | @scanner |
| **execution_type** | `Worker` |
| **input** | photo file path or inventory entry, optional threshold overrides |
| **output** | quality score, quality band, integrity findings |
| **action_items** | 6 steps |
| **acceptance_criteria** | 8 criteria |

## Overview

Assess the technical quality of scanned photos without making content judgments.
This task scores sharpness, exposure, and integrity, then maps the result into the
Photo Lab quality bands used by downstream restoration and cleanup decisions.

## Input

- **photo_entry** (object)
  - Description: File path plus metadata context from scan/inventory stage.
  - Required: Yes
- **thresholds** (object)
  - Description: Optional overrides for blur threshold or exposure sensitivity.
  - Required: No
- **batch_mode** (boolean)
  - Description: Whether to evaluate a full inventory with progress reporting.
  - Required: No

## Output

- **quality_result**
  - Description: Score `0-100`, quality band, and sub-scores for sharpness, exposure, and integrity.

## Quality Result Shape

```json
{
  "quality_score": 82,
  "quality_band": "excellent",
  "sharpness_score": 88,
  "exposure_score": 79,
  "integrity_score": 100,
  "flags": []
}
```

## Action Items

### Step 1: Validate File Integrity

- [ ] Confirm file header matches expected format
- [ ] Detect truncation or unreadable payloads
- [ ] If integrity fails, assign damaged band immediately

### Step 2: Assess Sharpness

- [ ] Use Laplacian variance for blur detection
- [ ] Default threshold near `100`, configurable per run
- [ ] Convert sharpness measurement into a normalized sub-score

### Step 3: Assess Exposure

- [ ] Inspect histogram distribution for clipped shadows/highlights
- [ ] Detect overexposed and underexposed cases
- [ ] Convert exposure finding into a normalized sub-score

### Step 4: Compute Composite Score

- [ ] Combine sharpness, exposure, and integrity into a `0-100` score
- [ ] Favor integrity as a hard gate for damaged files
- [ ] Record explanatory flags for borderline cases

### Step 5: Assign Quality Band

- [ ] `excellent` for 80-100
- [ ] `good` for 60-79
- [ ] `fair` for 40-59
- [ ] `poor` for 20-39
- [ ] `damaged` for 0-19

### Step 6: Persist Result

- [ ] Append quality assessment to each inventory entry
- [ ] In batch mode, report progress and final distribution by band

## Batch Mode Expectations

- Progress format: `Assessing quality... {n}/{total} files processed`
- Damaged files stay in the run and are logged for follow-up
- Final summary reports counts by quality band plus top review candidates

## Error Handling

| Condition | Response |
|-----------|----------|
| File unreadable | Assign `damaged`, flag integrity failure, continue batch |
| Histogram not computable | Mark exposure as uncertain and continue |
| Blur metric unstable | Use configurable threshold and log borderline result |
| Batch interrupted | Resume from inventory cursor when available |

## Acceptance Criteria

- [ ] **AC-1:** Blur detection uses Laplacian variance with configurable threshold
- [ ] **AC-2:** Over/underexposure is assessed via histogram analysis
- [ ] **AC-3:** Corruption detection covers header validation and truncated files
- [ ] **AC-4:** Output uses a `0-100` quality score with sub-score rationale
- [ ] **AC-5:** Quality bands are `excellent`, `good`, `fair`, `poor`, `damaged`
- [ ] **AC-6:** Batch mode with progress reporting is documented
- [ ] **AC-7:** Output is appended to `inventory.json` per photo
- [ ] **AC-8:** Damaged files are flagged without halting the full run

## Handoff

| Attribute | Value |
|-----------|-------|
| **Called By** | `scan-library.md` or `@scanner -> *quality-check` |
| **Primary Consumer** | `inventory.json` quality fields |
| **Downstream Consumers** | `@restorer`, `@organizer`, quality review flows |

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
