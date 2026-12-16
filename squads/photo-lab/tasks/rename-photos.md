# Rename Photos

**Task ID:** `rename-photos`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.0
**Last Updated:** 2026-03-13

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Rename Photos |
| **status** | `pending` |
| **responsible_executor** | @organizer |
| **execution_type** | `Worker` |
| **input** | inventory.json, classifications.json, face-map.json, rename_pattern, dry_run |
| **output** | renamed files + _manifest.json |
| **action_items** | 8 steps |
| **acceptance_criteria** | 9 criteria |

## Overview

Rename photos using classification data from @auto-tagger, face mappings from @face-clusterer,
and EXIF dates from @scanner. Support configurable rename patterns with dry-run preview
MANDATORY before execution. Generate rollback manifest.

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
- **rename_pattern** (required)
  - Description: Rename pattern selection: by_event | by_date | by_person | by_category | combined
  - Default: by_category
- **dry_run** (optional)
  - Description: Show preview without executing rename (default: true).
  - Default: true

## Output

- **renamed files**
  - Description: Files renamed according to pattern + classification data.
- **_manifest.json**
  - Description: old-name -> new-name mapping for rollback.

## Rename Patterns

| Pattern | Format | Example | Description |
|---------|--------|---------|-------------|
| by_event | `{Evento}_{seq}.jpg` | `Viagem-Praia_001.jpg` | Event name + sequence |
| by_date | `{YYYY}-{MM}-{DD}_{HHmm}_{seq}.jpg` | `2024-06-15_1430_001.jpg` | Date + time + sequence |
| by_person | `{Pessoa}_{seq}.jpg` | `Bia_001.jpg` | Person name + sequence |
| by_category | `{Categoria}_{seq}.jpg` | `Familia_001.jpg` | Category + sequence |
| combined | `{YYYY-MM}/{Categoria}/{Pessoa}_{seq}.jpg` | `2024-06/Familia/Bia_001.jpg` | Multi-level path + name |

## Action Items

### Step 1: Validate Input

- [ ] Confirm inventory.json exists and is valid
- [ ] Confirm classifications.json exists and is valid
- [ ] Load face-map.json if available
- [ ] Validate rename_pattern is one of supported patterns

### Step 2: Load Rename Pattern

- [ ] Parse rename_pattern selection
- [ ] Load pattern format from rename-patterns.yaml if present
- [ ] Validate pattern fields map to available classification data

### Step 3: Generate New Names

- [ ] Iterate through inventory files
- [ ] For each file, extract classification data (category, tags, event)
- [ ] Extract face data (person names) if available
- [ ] Extract date from EXIF or inventory
- [ ] Compute new name using pattern + data
- [ ] CRITICAL: If classification data is missing, flag as unclassified_{seq}.jpg

### Step 4: Collision Detection

- [ ] Check for naming collisions
- [ ] Append sequence number _NNN until unique
- [ ] Track collision count for reporting

### Step 5: Dry-Run Preview

- [ ] Generate complete old-name -> new-name mapping
- [ ] Display preview table with original, new name, category, person
- [ ] Report total files to rename
- [ ] **VETO:** Dry-run preview is MANDATORY before execution

### Step 6: User Confirmation

- [ ] Prompt user: "Dry-run complete. {count} files to rename. Confirm to proceed? (YES/NO)"
- [ ] If NO, abort rename operation
- [ ] If YES, proceed to Step 7

### Step 7: Execute Rename

- [ ] Rename files using computed new names
- [ ] Report progress as `Renaming... {n}/{total} files processed`
- [ ] Log any rename failures

### Step 8: Generate Manifest

- [ ] Create _manifest.json with old-name -> new-name mapping
- [ ] Include pattern used, timestamp, and file counts
- [ ] Save manifest for rollback support

## Error Handling

| Condition | Response |
|-----------|----------|
| inventory.json missing | Fail fast with error, suggest running @scanner first |
| classifications.json missing | Fail fast with error, suggest running @auto-tagger first |
| Missing classification for file | Use unclassified_{seq}.jpg, do NOT invent category |
| Missing face data | Use category only, omit person field |
| Collision detected | Append _NNN sequence number until unique |
| Rename failure | Log error, skip file, continue renaming |
| User aborts dry-run | Exit without renaming any files |

## Critical Anti-Pattern (rename by position)

**NEVER do this:**
```python
# ERRADO -- renaming by position without classification data
photos[0:50].rename("Decoracao{i}")    # sem ver as fotos
photos[50:150].rename("Familia{i}")  # chutou a categoria
```

**ALWAYS do this:**
```python
# CORRETO -- renaming using classification data
for photo in photos:
    category = classifications[photo.name].category  # resultado do auto-tagger
    person = face_map.get(photo.name, None)  # resultado do face-clusterer
    new_name = generate_name(category, person, photo.date)
    rename(photo, new_name)
```

## Acceptance Criteria

- [ ] **AC-1:** All renames use classification data from @auto-tagger, NEVER invent categories
- [ ] **AC-2:** Rename pattern is configurable (by_event, by_date, by_person, by_category, combined)
- [ ] **AC-3:** Dry-run preview displays complete old-name -> new-name mapping BEFORE execution
- [ ] **AC-4:** User confirmation REQUIRED before executing rename (VETO requirement)
- [ ] **AC-5:** _manifest.json generated with old-name -> new-name mapping
- [ ] **AC-6:** Collision detection appends sequence numbers until unique
- [ ] **AC-7:** Files without classification data flagged as unclassified_{seq}.jpg
- [ ] **AC-8:** Progress reporting uses `Renaming... {n}/{total} files processed`
- [ ] **AC-9:** Manifest enables rollback via *rollback command

## Handoff

| Attribute | Value |
|-----------|-------|
| **Upstream** | `@photo-chief -> *rename` |
| **Primary Executor** | `@organizer` |
| **Downstream Consumers** | User, @photo-chief |

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
