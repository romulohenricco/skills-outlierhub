# Enrich Photo Metadata

**Task ID:** `enrich-metadata`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.0
**Last Updated:** 2026-03-13

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Enrich Photo Metadata |
| **status** | `pending` |
| **responsible_executor** | @organizer |
| **execution_type** | `Worker` |
| **input** | inventory.json, classifications.json, face-map.json |
| **output** | IPTC/XMP tags written to files |
| **action_items** | 6 steps |
| **acceptance_criteria** | 7 criteria |

## Overview

Write classification tags and face identities to IPTC/XMP metadata fields so photo metadata
is portable across tools and platforms. Uses ExifTool via exiftool_mcp or CLI fallback.

## Input

- **inventory.json** (required)
  - Description: Canonical inventory with file paths from @scanner.
  - Source: `squads/photo-lab/outputs/inventory.json`
- **classifications.json** (required)
  - Description: Classification results with categories, tags, descriptions from @auto-tagger.
  - Source: `squads/photo-lab/outputs/classifications.json`
- **face-map.json** (optional)
  - Description: Face identities and person names from @face-clusterer.
  - Source: `squads/photo-lab/outputs/face-map.json`

## Output

- **IPTC/XMP tags written to files**
  - IPTC:Keywords (from classifications.json -> tags)
  - IPTC:Caption-Abstract (from classifications.json -> description)
  - XMP:Subject (from classifications.json -> category)
  - XMP:PersonInImage (from face-map.json -> person_names)

## Metadata Fields

| Field | Source | Description |
|-------|--------|-------------|
| IPTC:Keywords | classifications.json -> tags | Classification tags as IPTC keywords |
| IPTC:Caption-Abstract | classifications.json -> description | Classification description as IPTC caption |
| XMP:Subject | classifications.json -> category | Category as XMP subject |
| XMP:PersonInImage | face-map.json -> person_names | Detected person names as XMP person field |

## Action Items

### Step 1: Validate Input

- [ ] Confirm inventory.json exists and is valid
- [ ] Confirm classifications.json exists and is valid
- [ ] Load face-map.json if available

### Step 2: Initialize ExifTool

- [ ] Attempt to use exiftool_mcp (MCP server) first
- [ ] Fallback to ExifTool CLI if MCP unavailable
- [ ] Verify ExifTool is functional

### Step 3: Iterate Files

- [ ] For each file in inventory:
  - [ ] Load classification data (category, tags, description)
  - [ ] Load face data (person names) if available
  - [ ] Prepare IPTC/XMP tag write commands

### Step 4: Write Metadata

- [ ] Write IPTC:Keywords from tags
- [ ] Write IPTC:Caption-Abstract from description
- [ ] Write XMP:Subject from category
- [ ] Write XMP:PersonInImage from person names (if available)
- [ ] Preserve original EXIF metadata

### Step 5: Verify Write Success

- [ ] Verify each metadata write succeeded
- [ ] Log any write failures
- [ ] Report progress as `Enriching... {n}/{total} files processed`

### Step 6: Generate Summary

- [ ] Count files by metadata field written
- [ ] Report total files enriched
- [ ] Report any errors or skipped files

## Error Handling

| Condition | Response |
|-----------|----------|
| inventory.json missing | Fail fast with error, suggest running @scanner first |
| classifications.json missing | Fail fast with error, suggest running @auto-tagger first |
| ExifTool unavailable | Fail fast with error, suggest installing ExifTool |
| Write failure | Log error, skip file, continue enriching |
| Missing classification for file | Skip metadata write for that file |

## Acceptance Criteria

- [ ] **AC-1:** IPTC:Keywords written from classifications.json -> tags
- [ ] **AC-2:** IPTC:Caption-Abstract written from classifications.json -> description
- [ ] **AC-3:** XMP:Subject written from classifications.json -> category
- [ ] **AC-4:** XMP:PersonInImage written from face-map.json -> person_names
- [ ] **AC-5:** Original EXIF metadata preserved during enrichment
- [ ] **AC-6:** Progress reporting uses `Enriching... {n}/{total} files processed`
- [ ] **AC-7:** Summary reports counts by metadata field written

## Handoff

| Attribute | Value |
|-----------|-------|
| **Upstream** | `@photo-chief -> *enrich` |
| **Primary Executor** | `@organizer` |
| **Downstream Consumers** | User, @photo-chief |

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
