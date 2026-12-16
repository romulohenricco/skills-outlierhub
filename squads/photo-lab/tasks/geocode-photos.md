# Geocode Photos

**Task ID:** `geocode-photos`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.0
**Last Updated:** 2026-03-13

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Geocode Photos |
| **status** | `pending` |
| **responsible_executor** | @organizer |
| **execution_type** | `Worker` |
| **input** | inventory.json (with gps.lat/gps.lon fields) |
| **output** | inventory.json updated with location_name field, geocode-summary |
| **action_items** | 6 steps |
| **acceptance_criteria** | 7 criteria |

## Overview

Reverse geocode GPS coordinates from inventory.json to city/country names using the
reverse_geocoder Python library (offline K-D tree, no API calls required). Photos with
valid GPS coordinates get enriched with human-readable location names. Photos without
GPS data are left unchanged.

## Input

- **inventory_path** (path)
  - Description: Path to inventory.json produced by @scanner, containing file paths and EXIF metadata including gps.lat/gps.lon fields.
  - Required: Yes

## Output

- **inventory.json**
  - Description: Updated inventory with location_name field added to entries that have valid GPS coordinates.
- **geocode-summary**
  - Description: Coverage report showing photos with GPS vs without, location distribution by city/country.

## Location Schema

```json
{
  "filepath": "/path/to/photo.jpg",
  "gps": {
    "lat": -23.5505,
    "lon": -46.6333
  },
  "location_name": {
    "city": "Sao Paulo",
    "country": "Brazil",
    "cc": "BR"
  }
}
```

## Action Items

### Step 1: Validate Inventory GPS Data

- [ ] Confirm inventory.json exists at the provided path
- [ ] Confirm inventory.json is valid JSON with expected schema
- [ ] Count entries with valid gps.lat/gps.lon fields
- [ ] Count entries without GPS data
- [ ] Report GPS coverage: "{with_gps}/{total} photos have GPS coordinates ({pct}%)"

### Step 2: Load Reverse Geocoder

- [ ] Verify reverse_geocoder Python library is installed
- [ ] Import and initialize reverse_geocoder (loads K-D tree on first call)
- [ ] Confirm offline mode -- no external API calls will be made
- [ ] Report library loaded and ready

### Step 3: Batch Geocode All GPS Coordinates

- [ ] Extract all valid GPS coordinate pairs from inventory entries
- [ ] Run reverse_geocoder.search() in batch mode for efficiency
- [ ] Map results back to corresponding inventory entries
- [ ] Report progress: "Geocoding... {current}/{total} ({pct}%)"

### Step 4: Update Inventory Entries

- [ ] For each geocoded result, add location_name object (city, country, cc)
- [ ] Entries without GPS data remain unchanged (no location_name field added)
- [ ] Validate that no existing inventory fields are modified or removed

### Step 5: Report Coverage

- [ ] Report total photos geocoded vs total photos in inventory
- [ ] Report location distribution: top cities and countries by photo count
- [ ] Report photos without GPS data (candidates for manual location tagging)
- [ ] Display coverage summary table to user

### Step 6: Write Updated Inventory

- [ ] Write updated inventory.json with location_name fields
- [ ] Validate output file is valid JSON before finalizing
- [ ] Confirm file write success and report final stats

## Error Handling

| Condition | Response |
|-----------|----------|
| inventory.json missing | Fail fast with clear error, suggest running *scan first |
| inventory.json invalid JSON | Fail fast with parse error details |
| No GPS data in any entry | Report zero coverage, skip geocoding, exit gracefully |
| reverse_geocoder not installed | Fail fast with pip install instructions |
| Invalid GPS coordinates (out of range) | Skip entry, log warning, continue |
| reverse_geocoder K-D tree load failure | Fail fast with library error details |
| Write failure (disk full, permissions) | Fail fast with filesystem error details |

## Acceptance Criteria

- [ ] **AC-1:** inventory.json updated with location_name for all GPS-bearing photos
- [ ] **AC-2:** Only offline reverse geocoding used (no API calls)
- [ ] **AC-3:** Photos without GPS data left unchanged
- [ ] **AC-4:** Coverage report shows GPS vs non-GPS distribution
- [ ] **AC-5:** Location distribution reported by city and country
- [ ] **AC-6:** Existing inventory fields not modified or removed
- [ ] **AC-7:** Batch geocoding used for efficiency (not one-by-one API calls)

## Handoff

| Attribute | Value |
|-----------|-------|
| **Upstream** | `@scanner -> inventory.json (with EXIF GPS data extracted)` |
| **Primary Executor** | `@organizer` |
| **Downstream Consumers** | `@organizer -> *organize (uses location_name for folder structure)`, `@organizer -> *rename (uses city/country in rename patterns)`, `@auto-tagger -> *classify (location context enriches classification)` |

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
