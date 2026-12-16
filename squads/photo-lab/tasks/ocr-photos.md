# Extract Text from Photos

**Task ID:** `ocr-photos`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.0
**Last Updated:** 2026-03-13

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Extract Text from Photos |
| **status** | `pending` |
| **responsible_executor** | @auto-tagger |
| **execution_type** | `Worker` |
| **input** | inventory.json or classifications.json (to target screenshots/documents) |
| **output** | ocr-results.json (per-photo: filepath, has_text, text_content, language, confidence) |
| **action_items** | 6 steps |
| **acceptance_criteria** | 7 criteria |

## Overview

Detect and extract text from screenshots, documents, receipts, whiteboards, and other
text-bearing images in the photo library using EasyOCR (local, GPU optional). OCR is
supplementary to visual classification -- text content enriches search capability and
metadata for downstream consumers.

## Input

- **input_path** (path)
  - Description: Path to inventory.json or classifications.json. If classifications.json is provided, OCR can target specific categories (screenshots, documents) for efficiency.
  - Required: Yes
- **languages** (string[])
  - Description: Language codes for EasyOCR detection.
  - Required: No
  - Default: `["en", "pt"]`
- **target_categories** (string[])
  - Description: If input is classifications.json, limit OCR to these categories only.
  - Required: No
  - Default: all categories (process every photo)

## Output

- **ocr-results.json**
  - Description: Per-photo OCR results for photos where text was detected.
- **ocr-summary**
  - Description: Photos with text count, language distribution, category correlation.

## OCR Results Schema

```json
{
  "filepath": "/path/to/screenshot.png",
  "has_text": true,
  "text_content": "Meeting notes from 2026-03-10...",
  "language": "en",
  "confidence": 0.89,
  "text_regions": 3
}
```

## Action Items

### Step 1: Validate Input

- [ ] Confirm input file exists (inventory.json or classifications.json)
- [ ] Confirm input is valid JSON with filepath fields
- [ ] If classifications.json and target_categories specified, filter to matching entries
- [ ] Report total photos to process after filtering

### Step 2: Load EasyOCR

- [ ] Verify EasyOCR Python library is installed
- [ ] Initialize EasyOCR Reader with configured languages (default: en, pt)
- [ ] Confirm GPU availability (use GPU if available, CPU fallback)
- [ ] Report EasyOCR loaded with language config and device

### Step 3: Extract Text from Each Photo (Per-Photo Loop)

- [ ] **FOR EACH photo IN input:**
  - Load image from filepath into memory
  - Run EasyOCR readtext() on the image
  - Detect text regions and extract text content
  - Calculate average confidence across detected regions
  - Determine primary language of extracted text
  - Report progress: "OCR processing... {current}/{total} ({pct}%)"
- [ ] **CRITICAL:** Each photo MUST be individually processed by EasyOCR.

### Step 4: Filter Results

- [ ] Only record entries where text was actually detected (has_text = true)
- [ ] Photos with no text detected are excluded from ocr-results.json
- [ ] Track count of photos with text vs photos without text

### Step 5: Write ocr-results.json

- [ ] Write OCR results for text-bearing photos to ocr-results.json
- [ ] Ensure each entry follows the OCR results schema
- [ ] Include metadata header: total_processed, total_with_text, timestamp, languages, model
- [ ] Validate output file is valid JSON before finalizing

### Step 6: Generate OCR Summary

- [ ] Report photos with text detected vs total processed
- [ ] Report language distribution across text-bearing photos
- [ ] Report average confidence score
- [ ] If classifications.json was used, report text detection rate per category
- [ ] Display summary table to user

## Error Handling

| Condition | Response |
|-----------|----------|
| Input file missing | Fail fast with clear error, suggest running *scan or *classify first |
| Input file invalid JSON | Fail fast with parse error details |
| EasyOCR not installed | Fail fast with pip install instructions |
| Image file missing/unreadable | Skip entry, log warning, continue to next photo |
| EasyOCR processing error | Log error, skip photo, continue |
| GPU out of memory | Fall back to CPU inference, warn user about slower speed |
| Unsupported language requested | Warn user, fall back to English only |
| All photos fail OCR | Report total failure, suggest checking input paths |

## Acceptance Criteria

- [ ] **AC-1:** ocr-results.json produced with text content for text-bearing photos
- [ ] **AC-2:** Each photo individually processed by EasyOCR
- [ ] **AC-3:** Only photos with detected text included in results (has_text = true)
- [ ] **AC-4:** Language detection reported per photo
- [ ] **AC-5:** Individual photo failures do not halt the full OCR pass
- [ ] **AC-6:** Summary includes text detection rate and language distribution
- [ ] **AC-7:** OCR enriches metadata without modifying original classification data

## Handoff

| Attribute | Value |
|-----------|-------|
| **Upstream** | `@scanner -> inventory.json (with file paths)`, `@auto-tagger -> classifications.json (optional, for targeted OCR)` |
| **Primary Executor** | `@auto-tagger` |
| **Downstream Consumers** | `@organizer -> *rename (text content can inform naming for documents/receipts)`, `@photo-chief -> *search (text content enables full-text search)`, `@auto-tagger -> *tag (text content enriches tagging metadata)` |

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
