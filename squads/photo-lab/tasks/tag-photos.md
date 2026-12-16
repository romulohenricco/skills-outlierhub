# Tag Photos

**Task ID:** `tag-photos`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.0
**Last Updated:** 2026-03-13

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Tag Photos |
| **status** | `pending` |
| **responsible_executor** | @auto-tagger |
| **execution_type** | `Worker` |
| **input** | inventory path, optional photos subset, optional mode, optional tagging prompts |
| **output** | classifications.json (updated with tags[]), IPTC/XMP metadata written to files, tagging-summary |
| **action_items** | 7 steps |
| **acceptance_criteria** | 8 criteria |

## Overview

Generate rich semantic tags for each photo using a Vision LLM. Tags describe objects, scenes,
emotions, activities, colors, and lighting visible in each image. Each photo MUST be loaded
into the Vision LLM individually -- the model describes what it SEES, not what it infers from
filenames or metadata.

Tags are written to IPTC Keywords and XMP Subject fields via ExifTool, making them searchable
in any photo management application. Tags are also appended to classifications.json for
pipeline consumption by downstream agents.

This task is the operational contract behind `@auto-tagger -> *tag`.

## Input

- **inventory_path** (path)
  - Description: Path to inventory.json produced by @scanner, containing file paths and metadata.
  - Required: Yes
- **photos_to_tag** (array[path])
  - Description: Optional subset of photo paths to tag. If omitted, all photos in inventory are tagged.
  - Required: No
  - Default: all photos in inventory
- **mode** (string)
  - Description: Tagging model selection: `local` (Ollama vision models) or `api` (Claude/GPT Vision).
  - Required: No
  - Default: `local`
- **tagging_prompts** (path)
  - Description: Path to tagging-prompts.yaml with default and category-specific prompts.
  - Required: No
  - Default: `squads/photo-lab/data/tagging-prompts.yaml`

## Output

- **classifications.json (updated)**
  - Description: Existing classifications.json updated with `tags[]` field for each tagged photo.
- **IPTC Keywords / XMP Subject**
  - Description: Tags written directly to photo files via ExifTool.
- **tagging-summary**
  - Description: Tag coverage, most common tags, tags per photo distribution, mode stats.

## Tagging Schema

Tags appended to each entry in classifications.json:

```json
{
  "filepath": "/path/to/photo.jpg",
  "category": "landscape",
  "confidence": 0.94,
  "description": "Mountain landscape at sunset with lake reflection",
  "tags": [
    "mountain",
    "sunset",
    "lake",
    "reflection",
    "pine-trees",
    "golden-hour",
    "nature",
    "water",
    "sky",
    "peaceful"
  ],
  "tag_count": 10,
  "tag_mode": "local",
  "tag_model": "llama-vision",
  "tag_timestamp": "2026-03-13T15:00:00Z",
  "exif_written": true,
  "mode_used": "local",
  "model": "ViT-B-32-openai",
  "timestamp": "2026-03-13T14:30:00Z",
  "status": "classified"
}
```

## Action Items

### Step 1: Validate Input

- [ ] Confirm inventory.json exists at the provided path
- [ ] Check if classifications.json exists (preferred, for category-specific prompts)
- [ ] Load tagging-prompts.yaml (default or custom path)
- [ ] Validate tagging prompts YAML has default_prompt and category_specific_prompts
- [ ] If photos_to_tag subset provided, validate all paths exist in inventory
- [ ] Report total photo count to tag

### Step 2: Select Tagger and Initialize Model

- [ ] Validate requested mode (local or api)
- [ ] For local: verify Ollama is running with a vision model (llama-vision or bakllava)
- [ ] For api: verify API credentials are configured (Claude or GPT Vision)
- [ ] Report selected mode and model to user

### Step 3: Generate Tags Per Photo (VISUAL FIRST -- Per-Photo Loop)

- [ ] **FOR EACH photo IN target set:**
  - Load image from filepath into memory
  - Look up category from classifications.json (if available) for prompt selection
  - Select appropriate prompt: category-specific prompt if category match exists, else default prompt
  - Send image + prompt to Vision LLM
  - Receive natural language tags (5-15 keywords)
  - Validate tag count (minimum 5, maximum 15)
  - Normalize tags: lowercase, hyphenated, deduplicated
  - Record tags to result set
  - Report progress: "Tagging... {current}/{total} ({pct}%)"
- [ ] **CRITICAL:** Each photo MUST be loaded into the Vision LLM. Tags describe what the model SEES.
- [ ] **NEVER** generate tags from filename, folder, or metadata alone.

### Step 4: Write Tags to EXIF via ExifTool

- [ ] For each tagged photo, write tags to IPTC Keywords field
- [ ] For each tagged photo, write tags to XMP Subject field
- [ ] Use ExifTool command: `exiftool -Keywords='tag1' -Keywords='tag2' -Subject='tag1' -Subject='tag2' photo.jpg`
- [ ] Verify write success per file
- [ ] Log any EXIF write failures (do not halt, tags still saved in classifications.json)
- [ ] Record `exif_written: true/false` per photo

### Step 5: Update classifications.json

- [ ] Read existing classifications.json
- [ ] For each tagged photo, append/update the following fields:
  - `tags`: array of semantic tags
  - `tag_count`: number of tags generated
  - `tag_mode`: model mode used (local/api)
  - `tag_model`: specific model identifier
  - `tag_timestamp`: ISO 8601 timestamp
  - `exif_written`: boolean
- [ ] Write updated classifications.json
- [ ] Validate output file is valid JSON

### Step 6: Handle Tagging Errors Gracefully

- [ ] Image load failure: skip photo, log error, continue to next
- [ ] Model error: log error, attempt retry once, then skip and continue
- [ ] Too few tags (< 5): accept what was generated, log warning
- [ ] Too many tags (> 15): truncate to 15 most relevant
- [ ] ExifTool write failure: log error, mark `exif_written: false`, tags still saved in JSON
- [ ] Individual photo failures MUST NOT halt the full tagging pass

### Step 7: Generate Tagging Summary

- [ ] Report total photos tagged vs skipped vs errored
- [ ] Report average tags per photo
- [ ] Report most common tags (top 10 across all photos)
- [ ] Report tag coverage: what percentage of inventory has tags
- [ ] Report EXIF write success rate
- [ ] Report mode usage stats
- [ ] Display summary to user

## Error Handling

| Condition | Response |
|-----------|----------|
| inventory.json missing | Fail fast with clear error, suggest running *scan first |
| classifications.json missing | Warn user, proceed with default prompts for all photos |
| Tagging prompts YAML missing | Use built-in default prompt, warn user |
| Image file missing/unreadable | Skip photo, log error, continue |
| Ollama not running (local mode) | Fail fast, suggest starting Ollama or using api mode |
| API credentials missing (api mode) | Fail fast, suggest local mode |
| ExifTool not installed | Warn user, skip EXIF writes, save tags in JSON only |
| ExifTool write failure on a file | Log error, mark exif_written=false, continue |
| All photos fail | Report total failure, suggest checking inventory paths |

## Acceptance Criteria

- [ ] **AC-1:** classifications.json updated with tags[] field for each photo
- [ ] **AC-2:** IPTC Keywords / XMP Subject written to files via ExifTool
- [ ] **AC-3:** Tagging prompts loaded from data/tagging-prompts.yaml
- [ ] **AC-4:** Mode selection supported (local Ollama or API)
- [ ] **AC-5:** VISUAL FIRST rule enforced (each photo loaded into model individually)
- [ ] **AC-6:** Tagging failures for individual photos do not halt the pass
- [ ] **AC-7:** 5-15 keywords generated per photo
- [ ] **AC-8:** Tagging coverage and common keywords reported

## Handoff

| Attribute | Value |
|-----------|-------|
| **Upstream** | `@auto-tagger -> *classify (provides classifications.json with categories)`, `@scanner -> inventory.json (provides file paths)` |
| **Primary Executor** | `@auto-tagger` |
| **Downstream Consumers** | `@organizer (uses tags for naming and folder structure)`, `@photo-chief (uses tag coverage for pipeline reporting)` |

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
