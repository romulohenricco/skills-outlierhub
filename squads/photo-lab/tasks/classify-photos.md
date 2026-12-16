# Classify Photos

**Task ID:** `classify-photos`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.0
**Last Updated:** 2026-03-13

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Classify Photos |
| **status** | `pending` |
| **responsible_executor** | @auto-tagger |
| **execution_type** | `Worker` |
| **input** | inventory path, optional categories config, optional mode, optional confidence threshold |
| **output** | classifications.json, classification-summary |
| **action_items** | 7 steps |
| **acceptance_criteria** | 8 criteria |

## Overview

Classify each photo in the inventory into one or more categories using visual analysis.
Each photo MUST be loaded into a vision model individually before any classification is assigned.
This is the core operational contract behind `@auto-tagger -> *classify` and enforces the
VISUAL FIRST principle.

Supports three operational modes: local-only (CLIP), hybrid (CLIP + API fallback), and
api-only (Claude/GPT Vision). All modes enforce per-photo visual analysis.

## Input

- **inventory_path** (path)
  - Description: Path to inventory.json produced by @scanner, containing file paths and metadata.
  - Required: Yes
- **categories_config** (path)
  - Description: Path to classification-categories.yaml with default and custom category definitions.
  - Required: No
  - Default: `squads/photo-lab/data/classification-categories.yaml`
- **mode** (string)
  - Description: Operational mode for classification: `local` (CLIP only), `hybrid` (CLIP + API fallback), `api` (Vision LLM only). `hybrid` and `api` send photos to an external service: ask for confirmation before the first upload.
  - Required: No
  - Default: `local`
- **confidence_threshold** (float)
  - Description: Minimum confidence score to accept a classification. Below-threshold results are flagged or escalated.
  - Required: No
  - Default: 0.7

## Output

- **classifications.json**
  - Description: Classification results with one entry per photo following the classifications schema.
- **classification-summary**
  - Description: Category distribution, confidence histogram, coverage percentage, and mode usage stats.

## Classification Schema

```json
{
  "filepath": "/path/to/photo.jpg",
  "category": "landscape",
  "confidence": 0.94,
  "description": "Mountain landscape at sunset with lake reflection",
  "mode_used": "local",
  "model": "ViT-B-32-openai",
  "timestamp": "2026-03-13T14:30:00Z",
  "status": "classified"
}
```

**Status values:**
- `classified` -- Confidence above threshold, classification accepted
- `low_confidence` -- Confidence below threshold, flagged for review
- `unclassifiable` -- Image could not be loaded or processed
- `error` -- Model error during classification

## Action Items

### Step 1: Validate Input

- [ ] Confirm inventory.json exists at the provided path
- [ ] Confirm inventory.json is valid JSON with expected schema (filepath field required)
- [ ] Load classification-categories.yaml (default or custom path)
- [ ] Validate categories YAML has required fields (id, description per category)
- [ ] Report total photo count from inventory

### Step 2: Load Categories

- [ ] Read default categories from classification-categories.yaml
- [ ] Merge custom categories if present (custom overrides default for same id)
- [ ] Build category label set for CLIP zero-shot prompts
- [ ] Build category prompt set for Vision API classification
- [ ] Report active category count

### Step 3: Select Mode and Initialize Model

- [ ] Validate requested mode (local, hybrid, or api)
- [ ] For local/hybrid: verify OpenCLIP (open-clip-torch) is available, load ViT-B-32 model
- [ ] For hybrid/api: tell the user that photos leave the machine, get confirmation, then verify API credentials (Claude or GPT Vision)
- [ ] For hybrid: verify local Ollama is available as fallback tagger
- [ ] Report selected mode and model(s) to user

### Step 4: Classify Each Photo (VISUAL FIRST -- Per-Photo Loop)

- [ ] **FOR EACH photo IN inventory:**
  - Load image from filepath into memory
  - Send image to vision model (CLIP or API) with category prompts
  - Receive category prediction with confidence score
  - If mode is hybrid AND confidence < threshold: escalate to API model
  - Record result: filepath, category, confidence, description, mode_used, model, timestamp, status
  - Report progress: "Classifying... {current}/{total} ({pct}%)"
- [ ] **CRITICAL:** This is a PER-PHOTO loop. Each photo MUST be loaded and seen by the model.
- [ ] **NEVER** classify by filename, position, block, or any non-visual signal.

### Step 5: Handle Classification Errors Gracefully

- [ ] Image load failure: mark status as `unclassifiable`, log error, continue to next photo
- [ ] Model error: log error, attempt retry once, then mark as `error` and continue
- [ ] API rate limit: implement exponential backoff, then continue
- [ ] Low confidence: mark status as `low_confidence`, include in review queue
- [ ] Individual photo failures MUST NOT halt the full classification pass

### Step 6: Write classifications.json

- [ ] Write all classification results to classifications.json
- [ ] Ensure each entry follows the classification schema
- [ ] Include metadata header: total_photos, timestamp, mode, model, threshold
- [ ] Validate output file is valid JSON before finalizing

### Step 7: Generate Classification Summary

- [ ] Report category distribution (count and percentage per category)
- [ ] Report confidence distribution (avg, median, min, max, below-threshold count)
- [ ] Report coverage: classified vs low_confidence vs unclassifiable vs error
- [ ] Report mode usage: how many photos classified by local model vs API
- [ ] Display summary table to user

## Error Handling

| Condition | Response |
|-----------|----------|
| inventory.json missing | Fail fast with clear error, suggest running *scan first |
| inventory.json invalid JSON | Fail fast with parse error details |
| Categories YAML missing | Use built-in default category list, warn user |
| Image file missing/unreadable | Mark as unclassifiable, log, continue |
| CLIP model not available | Fail fast if local/hybrid mode, suggest api-only |
| API credentials missing | Fail fast if api/hybrid mode, suggest local-only |
| API rate limit | Exponential backoff, retry up to 3 times |
| Confidence below threshold | Mark as low_confidence, escalate if hybrid |
| All photos fail | Report total failure, suggest checking inventory paths |

## Acceptance Criteria

- [ ] **AC-1:** classifications.json produced with schema for each photo
- [ ] **AC-2:** Input supports mode selection (local/hybrid/api)
- [ ] **AC-3:** Workflow follows validate -> load -> classify -> write -> summarize
- [ ] **AC-4:** VISUAL FIRST rule enforced (each photo loaded into model individually)
- [ ] **AC-5:** Classification failures for individual photos do not halt the pass
- [ ] **AC-6:** Confidence threshold applied (default 0.7)
- [ ] **AC-7:** Mode usage stats reported (how many photos per mode)
- [ ] **AC-8:** Classification distribution reported by category

## Handoff

| Attribute | Value |
|-----------|-------|
| **Upstream** | `@scanner -> inventory.json (with file paths and metadata)` |
| **Primary Executor** | `@auto-tagger` |
| **Downstream Consumers** | `@auto-tagger -> *tag (uses classifications for prompt selection)`, `@organizer (uses category and description for naming)`, `@restorer (uses confidence for prioritization)` |

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
