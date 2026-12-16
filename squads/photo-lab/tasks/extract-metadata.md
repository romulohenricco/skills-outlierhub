# Extract Photo Metadata

**Task ID:** `extract-metadata`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.0
**Last Updated:** 2026-03-13

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Extract Photo Metadata |
| **status** | `pending` |
| **responsible_executor** | @scanner |
| **execution_type** | `Worker` |
| **input** | photo file path, detected format, optional source type |
| **output** | standardized metadata object per photo |
| **action_items** | 6 steps |
| **acceptance_criteria** | 9 criteria |

## Overview

Extract technical metadata from a photo using the Photo Lab fallback chain:
`exif-mcp -> ExifTool CLI -> source-specific inference`. This task standardizes output
for `inventory.json` and explicitly records uncertainty when metadata is absent.

## Input

- **photo_file** (path)
  - Description: Photo file to inspect.
  - Required: Yes
- **format** (string)
  - Description: Detected file format (`JPEG`, `HEIC`, `CR2`, etc.).
  - Required: Yes
- **source_type** (string)
  - Description: Optional source profile id used for source-specific fallback logic.
  - Required: No
- **json_sidecar** (path)
  - Description: Optional Google Takeout companion `.json` file.
  - Required: No

## Output

- **metadata**
  - Description: Standardized metadata object with capture date, GPS, camera, size, orientation, keywords, and uncertainty flags.

## Standardized Metadata Object

```json
{
  "date_taken": "2025-06-15T14:30:00",
  "date_source": "exif",
  "gps": { "lat": -23.5505, "lon": -46.6333 },
  "camera": "Canon EOS R6",
  "resolution": { "width": 5472, "height": 3648 },
  "orientation": 1,
  "file_size_bytes": 84521389,
  "iptc_keywords": ["family", "birthday"],
  "xmp_subjects": ["portrait"],
  "flags": ["gps_unavailable"]
}
```

## Action Items

### Step 1: Detect Best Extraction Path

- [ ] Use `exif-mcp` as primary path for supported formats
- [ ] Use ExifTool CLI (`exiftool -json {file}`) as universal fallback
- [ ] Branch to source-specific inference only when richer metadata is unavailable

### Step 2: Extract Core EXIF/XMP/IPTC Fields

- [ ] Read `DateTimeOriginal` / equivalent capture date
- [ ] Read GPS latitude/longitude if present
- [ ] Read camera make/model
- [ ] Read resolution and orientation
- [ ] Read IPTC keywords and XMP subjects when available

### Step 3: Handle HEIC / HEIF

- [ ] Use `pillow-heif` for format support and dimension fallback
- [ ] Preserve EXIF-first behavior when metadata exists
- [ ] Do not downgrade HEIC to JPEG terminology in output

### Step 4: Handle Source-Specific Fallbacks

- [ ] Google Takeout: parse companion `.json` for `photoTakenTime` and `geoData`
- [ ] WhatsApp: infer date via `IMG-YYYYMMDD-WAnnnn` regex when EXIF is absent
- [ ] Filesystem fallback: use modified date only when no stronger source exists

### Step 5: Normalize Output

- [ ] Standardize field names for inventory consumption
- [ ] Record `date_source` accurately (`exif`, `json_sidecar`, `filename_pattern`, `filesystem`, `uncertain`)
- [ ] Add flags such as `date_uncertain`, `gps_unavailable`, `camera_unknown`

### Step 6: Return Metadata Object

- [ ] Return one normalized metadata payload per photo
- [ ] Never invent GPS, camera, or capture date values

## Error Handling

| Condition | Response |
|-----------|----------|
| `exif-mcp` unavailable | Use ExifTool fallback |
| HEIC decode issue | Use `pillow-heif` for dimensions and ExifTool for metadata |
| Google sidecar missing | Continue with EXIF/filesystem strategy |
| WhatsApp EXIF absent | Use filename regex or filesystem date |
| No metadata available | Return flags with uncertainty fields instead of guessed values |

## Acceptance Criteria

- [ ] **AC-1:** Extracts capture date, GPS, camera, resolution, file size, and orientation when available
- [ ] **AC-2:** Extracts IPTC keywords and XMP subjects when present
- [ ] **AC-3:** Primary tool is `exif-mcp`
- [ ] **AC-4:** Fallback uses ExifTool CLI
- [ ] **AC-5:** HEIC/HEIF handling is documented via `pillow-heif`
- [ ] **AC-6:** Google Takeout JSON sidecar strategy is documented
- [ ] **AC-7:** WhatsApp filename regex fallback is documented
- [ ] **AC-8:** Output is a standardized metadata object per photo
- [ ] **AC-9:** Missing metadata is handled gracefully with uncertainty flags

## Handoff

| Attribute | Value |
|-----------|-------|
| **Called By** | `scan-library.md` |
| **Primary Consumer** | `inventory.json` generator |
| **Downstream Consumers** | `@dedup-detective`, `@auto-tagger`, `@organizer`, `@restorer` |

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
