# Scan Photo Library

**Task ID:** `scan-library`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.0
**Last Updated:** 2026-03-13

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Scan Photo Library |
| **status** | `pending` |
| **responsible_executor** | @scanner |
| **execution_type** | `Worker` |
| **input** | source path(s), optional source hint, optional checkpoint path |
| **output** | inventory.json, scan summary, corruption log |
| **action_items** | 7 steps |
| **acceptance_criteria** | 8 criteria |

## Overview

Run the full ingestion pass for a photo library: validate input, detect source type,
scan recursively, extract metadata, assess technical quality, and write `inventory.json`
using the canonic Photo Lab schema.

This task is the operational contract behind `@scanner -> *scan` and the first
functional step of the full photo pipeline.

## Input

- **source_paths** (array[path])
  - Description: One or more directories to scan recursively.
  - Required: Yes
- **source_hint** (string)
  - Description: Optional explicit source type (`iphone`, `whatsapp`, `dslr`, etc.) when auto-detection is unreliable.
  - Required: No
- **checkpoint_file** (path)
  - Description: Optional checkpoint state to resume an interrupted scan.
  - Required: No
- **source_profiles** (yaml)
  - Description: Source-specific detection and handler rules from `data/source-profiles.yaml`.
  - Source: `squads/photo-lab/data/source-profiles.yaml`

## Output

- **inventory.json**
  - Description: Canonical inventory with one entry per photo.
- **scan_summary**
  - Description: Counts by source, format, date coverage, and quality distribution.
- **corruption_log**
  - Description: Damaged/truncated/unsupported files with reason codes.

## Inventory Schema

```json
{
  "filepath": "/path/to/photo.jpg",
  "hash_sha256": "abc123...",
  "format": "JPEG",
  "width": 4032,
  "height": 3024,
  "date_taken": "2025-06-15T14:30:00",
  "date_source": "exif",
  "gps": { "lat": -23.5505, "lon": -46.6333 },
  "camera": "iPhone 15 Pro",
  "orientation": 1,
  "file_size_bytes": 4521389,
  "quality_score": 87,
  "source_type": "iphone",
  "tags_exif": ["landscape", "outdoor"]
}
```

## Action Items

### Step 1: Validate Input

- [ ] Confirm each source path exists and is readable
- [ ] Confirm at least one supported photo format is present
- [ ] Load `data/source-profiles.yaml` if available
- [ ] If resuming, read checkpoint state before starting the next directory

### Step 2: Detect Source Type

- [ ] Apply explicit `source_hint` if provided
- [ ] Otherwise infer source using EXIF, filename patterns, sidecar JSON, and directory hints
- [ ] Record `source_type` per file, not only per root directory

### Step 3: Recursive Scan

- [ ] Walk directories recursively
- [ ] Include supported formats: JPEG, PNG, HEIC, HEIF, RAW (CR2, NEF, ARW, DNG), TIFF, WebP, BMP
- [ ] Skip hidden/system noise with counters
- [ ] Report progress as `Scanning... {n}/{total} files processed`

### Step 4: Extract Metadata

- [ ] Delegate metadata extraction contract from `extract-metadata.md`
- [ ] Populate schema fields: date, GPS, camera, orientation, resolution, tags
- [ ] Flag uncertainty instead of inventing values

### Step 5: Assess Quality

- [ ] Delegate quality scoring contract from `assess-quality.md`
- [ ] Append `quality_score` and quality category to each entry
- [ ] Log damaged/corrupted files without stopping the scan

### Step 6: Generate Inventory

- [ ] Compute `hash_sha256` per file for downstream dedup
- [ ] Emit `inventory.json` using the exact schema above
- [ ] Emit format/source/date coverage summary

### Step 7: Persist Checkpoint

- [ ] Save last scanned directory / file cursor for resume support
- [ ] Save scan counters and error counters
- [ ] Mark scan complete only after inventory and logs are flushed

## Error Handling

| Condition | Response |
|-----------|----------|
| Path does not exist | Fail fast with clear path error |
| Unsupported format | Skip file, increment unsupported counter |
| Corrupted file | Log in corruption log, assign damaged quality band, continue |
| Missing EXIF | Fall back to source-specific strategy or filesystem date |
| Missing source profile | Use generic mixed-source path and continue |
| Interrupted scan | Resume from checkpoint file if available |

## Acceptance Criteria

- [ ] **AC-1:** `inventory.json` is produced with the canonical schema for each photo
- [ ] **AC-2:** Input supports one or more source directories plus optional source hint
- [ ] **AC-3:** Workflow follows validate -> detect -> scan -> extract -> assess -> generate
- [ ] **AC-4:** Multi-source handling references `data/source-profiles.yaml`
- [ ] **AC-5:** Progress reporting uses `Scanning... {n}/{total} files processed`
- [ ] **AC-6:** Corrupted files are logged and do not halt the scan
- [ ] **AC-7:** Checkpoint/resume support is documented
- [ ] **AC-8:** Hash, metadata, and quality outputs are aligned for downstream agents

## Handoff

| Attribute | Value |
|-----------|-------|
| **Upstream** | `@photo-chief -> *scan` |
| **Primary Executor** | `@scanner` |
| **Downstream Consumers** | `@dedup-detective`, `@auto-tagger`, `@face-clusterer`, `@organizer`, `@restorer` |

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
