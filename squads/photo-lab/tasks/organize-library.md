# Organize Photo Library

**Task ID:** `organize-library`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.0
**Last Updated:** 2026-03-13

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Organize Photo Library |
| **status** | `pending` |
| **responsible_executor** | @organizer |
| **execution_type** | `Worker` |
| **input** | inventory.json, classifications.json, face-map.json, organization_pattern |
| **output** | organized/ folder, _manifest.json, organization-summary.txt |
| **action_items** | 7 steps |
| **acceptance_criteria** | 8 criteria |

## Overview

Organize a photo library into hierarchical folder structures based on classification data
from @auto-tagger, face mappings from @face-clusterer, and EXIF dates from @scanner.

Support multiple organization patterns: by date, person, category, event, or combinations.
All operations generate rollback manifests.

## Input

- **inventory.json** (required)
  - Description: Canonical inventory with file paths and dates from @scanner.
  - Source: `squads/photo-lab/outputs/inventory.json`
- **classifications.json** (required)
  - Description: Classification results with categories, tags, events from @auto-tagger.
  - Source: `squads/photo-lab/outputs/classifications.json`
- **face-map.json** (optional)
  - Description: Face identities and person names from @face-clusterer.
  - Source: `squads/photo-lab/outputs/face-map.json`
- **organization_pattern** (required)
  - Description: Organization pattern selection: by_date | by_person | by_category | by_event | combined
  - Default: by_category
- **dedup-report.json** (optional)
  - Description: Dedup results to skip duplicate files during organization.
  - Source: `squads/photo-lab/outputs/dedup-report.json`

## Output

- **organized/**
  - Description: Root folder containing organized folder hierarchy.
- **_manifest.json**
  - Description: Source-path -> destination-path mapping for rollback.
- **organization-summary.txt**
  - Description: Counts by folder, total files organized, pattern used.

## Organization Patterns

| Pattern | Structure | Description |
|---------|-----------|-------------|
| by_date | `{YYYY}/{MM}/` | Year and month folders |
| by_person | `{Pessoa}/` | Primary person detected in photo |
| by_category | `{Categoria}/` | Classification category from @auto-tagger |
| by_event | `{Evento}/` | Event name from classification data |
| combined | `{YYYY-MM}/{Categoria}/{Pessoa}/` | Multi-level hierarchy |

## Action Items

### Step 1: Validate Input

- [ ] Confirm inventory.json exists and is valid
- [ ] Confirm classifications.json exists and is valid
- [ ] Load face-map.json if available
- [ ] Load dedup-report.json if available (to skip duplicates)
- [ ] Validate organization_pattern is one of supported patterns

### Step 2: Load Organization Pattern

- [ ] Parse organization_pattern selection
- [ ] Load pattern structure from organization-patterns.yaml if present
- [ ] Validate pattern fields map to available classification data

### Step 3: Create Folder Hierarchy

- [ ] Iterate through inventory files
- [ ] For each file, compute destination folder using pattern + classification data
- [ ] Create destination folder if it does not exist
- [ ] Detect folder collisions and resolve with sequence numbers

### Step 4: Copy Files

- [ ] Copy files from source path to destination folder
- [ ] Preserve EXIF metadata during copy
- [ ] Report progress as `Organizing... {n}/{total} files processed`
- [ ] Skip files flagged as duplicates if dedup-report.json is present

### Step 5: Generate Manifest

- [ ] Create _manifest.json with source -> destination mapping
- [ ] Include pattern used, timestamp, and file counts
- [ ] Save manifest to organized/_manifest.json

### Step 6: Generate Summary

- [ ] Count files per folder
- [ ] Report total files organized, pattern used, date range
- [ ] Save summary to organized/organization-summary.txt

### Step 7: Verify Integrity

- [ ] Verify all files copied successfully
- [ ] Verify manifest completeness
- [ ] Report any errors or skipped files

## Error Handling

| Condition | Response |
|-----------|----------|
| inventory.json missing | Fail fast with error, suggest running @scanner first |
| classifications.json missing | Fail fast with error, suggest running @auto-tagger first |
| Missing classification for file | Create unclassified/ folder and organize there |
| Folder collision | Append sequence number to folder name until unique |
| Copy failure | Log error, skip file, continue organizing |

## Acceptance Criteria

- [ ] **AC-1:** organized/ folder created with hierarchy matching organization_pattern
- [ ] **AC-2:** All files copied with EXIF metadata preserved
- [ ] **AC-3:** _manifest.json generated with complete source -> destination mapping
- [ ] **AC-4:** organization-summary.txt reports counts by folder
- [ ] **AC-5:** Progress reporting uses `Organizing... {n}/{total} files processed`
- [ ] **AC-6:** Files without classification data go to unclassified/ folder
- [ ] **AC-7:** Duplicate files skipped if dedup-report.json is present
- [ ] **AC-8:** Original files preserved (copy, not move, unless user confirms)

## Handoff

| Attribute | Value |
|-----------|-------|
| **Upstream** | `@photo-chief -> *organize` |
| **Primary Executor** | `@organizer` |
| **Downstream Consumers** | User, @photo-chief |

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
