# Search Photo Library

**Task ID:** `search-photos`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.0
**Last Updated:** 2026-03-13

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Search Photo Library |
| **status** | `pending` |
| **responsible_executor** | photo-chief (orchestrator) |
| **execution_type** | `Worker` |
| **input** | query (string), filters (optional object), data_sources (inventory.json, classifications.json, face-map.json) |
| **output** | matching photo list with relevance scores |
| **action_items** | 6 steps |
| **acceptance_criteria** | 6 criteria |

## Overview

Execute multi-dimensional search across the photo library using text queries,
person names, date ranges, GPS proximity, and classification categories.
Combines data from inventory, classification, and face clustering outputs
to deliver ranked results.

This task is the operational contract behind `@photo-chief -> *search`.

## Input

- **query** (string)
  - Description: Natural language or keyword search query
  - Required: Yes (can be empty string for filter-only search)
  - Examples: "beach sunset", "Bia na praia", "family photos"

- **filters** (object)
  - Description: Optional structured filters to narrow results
  - Required: No
  - Fields:
    - `person` (string): Name from face cluster (e.g., "Bia", "Ana")
    - `date_range` (object): `{ start: "2025-01-01", end: "2025-01-31" }`
    - `category` (string): Classification category (e.g., "landscape", "portrait", "group_photo")
    - `location` (object): GPS proximity `{ lat: -23.5505, lon: -46.6333, radius_km: 10 }`
    - `quality_min` (number): Minimum quality score (0-100)

- **data_sources** (object)
  - Description: Paths to search indices
  - Required: Yes
  - Fields:
    - `inventory`: path to `inventory.json`
    - `classifications`: path to `classifications.json`
    - `face_map`: path to `face-map.json`

## Output

- **results** (array[object])
  - Description: Ranked list of matching photos with relevance scores
  - Schema:
    ```json
    {
      "filepath": "/path/to/photo.jpg",
      "relevance_score": 0.92,
      "match_reasons": ["text: beach, sunset", "category: landscape", "date: 2025-01-15"],
      "thumbnail_path": "/path/to/.thumbnails/photo_thumb.jpg",
      "metadata": {
        "date_taken": "2025-01-15T18:30:00",
        "category": "landscape",
        "tags": ["beach", "sunset", "ocean"],
        "people": [],
        "gps": { "lat": -23.5505, "lon": -46.6333 }
      }
    }
    ```

- **search_summary**
  - Description: Query execution summary
  - Fields:
    - `query`: original query
    - `filters_applied`: list of active filters
    - `total_matches`: count of results
    - `search_time_ms`: execution time
    - `indices_loaded`: list of successfully loaded indices
    - `indices_missing`: list of unavailable indices (graceful degradation)

## Action Items

### Step 1: Validate Query and Filters

- [ ] Accept empty query if filters are provided
- [ ] Reject request if both query is empty AND no filters provided
- [ ] Validate date_range format (ISO 8601)
- [ ] Validate person name exists in face-map.json (warn if not found)
- [ ] Validate category exists in classification vocabulary
- [ ] Validate GPS coordinates are within valid ranges (-90/90 lat, -180/180 lon)
- [ ] Validate quality_min is 0-100
- [ ] Validate data_sources paths point to existing files (or flag missing)

### Step 2: Load Search Indices

- [ ] Load `inventory.json` (photo metadata, dates, GPS, hashes)
- [ ] Load `classifications.json` (categories, tags, descriptions)
- [ ] Load `face-map.json` (person names to photo mappings)
- [ ] Report if any index is missing (graceful degradation -- see Error Handling)
- [ ] Build in-memory lookup maps for fast filtering:
  - filepath-to-inventory map
  - filepath-to-classification map
  - person-to-filepaths map (from face-map clusters)

### Step 3: Parse and Normalize Query

- [ ] Tokenize text query into keywords
- [ ] Apply case-insensitive normalization
- [ ] Apply stemming/normalization for Portuguese/English (basic: remove accents, lowercase)
- [ ] Extract potential date expressions ("janeiro 2025", "last month") and merge into filters
- [ ] Extract potential person names mentioned in query (cross-reference with face-map names)
- [ ] Extract potential location hints ("praia", "parque") as additional text tokens

### Step 4: Execute Multi-Dimensional Search

**Text Search:**
- [ ] Search in `tags` array from classifications.json
- [ ] Search in `description` field from classifications.json
- [ ] Search in `camera` and `source_type` from inventory.json
- [ ] Score by term frequency and field weight (tags=1.0, description=0.8, metadata=0.5)
- [ ] Record match reasons per photo (e.g., "text: beach in tags")

**Person Search:**
- [ ] If `filters.person` provided, lookup in face-map.json
- [ ] Return only photos where person appears in cluster
- [ ] If query mentions person name (detected in Step 3), auto-apply person filter
- [ ] Record match reason: "person: Bia"

**Date/Period Filtering:**
- [ ] If `filters.date_range` provided, filter by `date_taken` from inventory
- [ ] Support fuzzy date expressions ("janeiro 2025" maps to 2025-01-01 through 2025-01-31)
- [ ] Support relative dates ("last week", "this month") resolved at search time
- [ ] Record match reason: "date: 2025-01-15"

**Location Filtering:**
- [ ] If `filters.location` provided, compute GPS distance using Haversine formula
- [ ] Filter photos within `radius_km` of target coordinates
- [ ] Score by proximity (closer = higher score contribution)
- [ ] Skip photos without GPS data (do not penalize)
- [ ] Record match reason: "location: 2.3km from target"

**Category Filtering:**
- [ ] If `filters.category` provided, exact match on classification category
- [ ] Support multiple categories via comma-separated string (OR logic between categories)
- [ ] Record match reason: "category: landscape"

**Combine Filters (AND Logic):**
- [ ] Photo must match ALL active filters to be included in results
- [ ] Text relevance score + proximity score + person presence = final relevance_score
- [ ] Normalize final score to 0.0-1.0 range

### Step 5: Rank Results

- [ ] Sort by `relevance_score` descending
- [ ] Tie-break by `date_taken` descending (most recent first)
- [ ] Limit results to top 100 by default (configurable via `max_results` param)
- [ ] Include `match_reasons` array for each result for transparency

### Step 6: Display Results

- [ ] Return results array with schema defined in Output section
- [ ] Return search_summary with execution metrics
- [ ] Log search query and filter set for analytics
- [ ] Report "No results found" with suggestions if empty:
  - If person not found: "Person not found in face-map. Run *faces to detect and name people."
  - If no text matches: "No photos match your query. Try broader terms."
  - If missing index: "Some search dimensions unavailable. Run *scan / *classify / *faces first."

## Search Logic Details

### Text Search Algorithm
- Tokenize query and tags/descriptions into lowercase terms
- Compute simple term overlap score
- Weight: exact match=1.0, partial match (substring)=0.6, fuzzy (edit distance <=2)=0.3
- Field weights: tags=1.0, description=0.8, camera/source=0.5
- Final text score = sum(term_scores * field_weight) / max_possible_score

### Person Search Logic
- Direct lookup in `face-map.json` structure:
  ```json
  {
    "persons": [
      {
        "cluster_id": "person_001",
        "name": "Bia",
        "photos": ["IMG_1234.jpg", "IMG_5678.jpg"]
      }
    ]
  }
  ```
- Case-insensitive name matching
- Binary filter: photo has person or does not

### Date Range Logic
- Parse ISO 8601 dates from filter
- Support fuzzy expressions via regex patterns:
  - "janeiro 2025" / "january 2025" maps to full month range
  - "2025" maps to full year range
  - "last week" / "last month" resolved relative to current date
- Filter `date_taken` field from inventory: `start <= date_taken <= end`

### GPS Proximity Logic
- Haversine formula for great-circle distance:
  ```
  a = sin2(dlat/2) + cos(lat1) * cos(lat2) * sin2(dlon/2)
  c = 2 * atan2(sqrt(a), sqrt(1-a))
  distance = R * c  (R = 6371 km)
  ```
- Filter photos within `radius_km`
- Proximity score: `1.0 - (distance / radius_km)` (clamped to 0.0-1.0)

### Category Logic
- Exact match on `category` field from classifications.json
- Support multi-category OR: `"landscape,nature"` matches either
- Case-insensitive comparison

### Combined Query Example

Query: "fotos da Bia na praia em janeiro 2025"

Parsed as:
- Text tokens: ["fotos", "praia"]
- Person: "Bia" (detected in face-map)
- Date: 2025-01-01 to 2025-01-31

Execution:
1. Filter by person "Bia" from face-map --> subset A
2. Filter subset A by date range --> subset B
3. Score subset B by text relevance ("praia" in tags/description)
4. Rank by relevance_score descending
5. Return ranked subset B with match_reasons

## Error Handling

| Condition | Response |
|-----------|----------|
| Missing inventory.json | Fail with error: "Search index not found. Run *scan first." |
| Missing classifications.json | Warn, proceed with text search disabled. Report in search_summary.indices_missing |
| Missing face-map.json | Warn, proceed with person search disabled. Report in search_summary.indices_missing |
| Invalid date format | Return error with format hint (ISO 8601: YYYY-MM-DD) |
| Person not found in face-map | Return empty results with suggestion: "Person not in face-map. Run *faces to detect and name people." |
| Empty query + no filters | Return error: "Provide a search query or at least one filter." |
| No results | Return empty array with search suggestions based on available data |
| Invalid GPS coordinates | Return error: "Invalid coordinates. Lat must be -90 to 90, lon must be -180 to 180." |
| Invalid quality_min | Return error: "quality_min must be between 0 and 100." |

## Acceptance Criteria

- [ ] **AC-1:** Text search works on tags and descriptions from classifications.json
- [ ] **AC-2:** Person search works using face-map.json person names
- [ ] **AC-3:** Date/period filtering works on date_taken from inventory.json
- [ ] **AC-4:** GPS location filtering works with proximity radius (Haversine)
- [ ] **AC-5:** Category filtering works on classification categories
- [ ] **AC-6:** Combined filters work with AND logic (all active filters must match)

## Handoff

| Attribute | Value |
|-----------|-------|
| **Upstream** | `@photo-chief -> *search` |
| **Primary Executor** | `photo-chief` (orchestrator reads indices directly) |
| **Downstream Consumers** | User (search results display), `*report` (search analytics) |

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
