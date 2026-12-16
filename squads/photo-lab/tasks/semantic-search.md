# Semantic Search Photos

**Task ID:** `semantic-search`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.0
**Last Updated:** 2026-03-13

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Semantic Search Photos |
| **status** | `pending` |
| **responsible_executor** | @photo-chief |
| **execution_type** | `Agent` |
| **input** | text query, index path (pre-built FAISS index) |
| **output** | search-results.json (ranked list: filepath, similarity_score, thumbnail_path) |
| **action_items** | 6 steps |
| **acceptance_criteria** | 7 criteria |

## Overview

Search photos by natural language text query using CLIP embeddings and a FAISS similarity
index. The index is built once from all photos in the inventory and reused for subsequent
queries. Rebuilding is only needed when new photos are added to the library. This enables
queries like "people at sunset" or "dog on the beach" without manual tagging.

## Input

- **query** (string)
  - Description: Natural language text query describing the desired photos (e.g., "people at sunset", "mountain landscape", "birthday party").
  - Required: Yes
- **index_path** (path)
  - Description: Path to a pre-built FAISS index file. If the index does not exist, the task offers to build it.
  - Required: No
  - Default: `photo-lab-output/faiss.index`
- **inventory_path** (path)
  - Description: Path to inventory.json. Required if building or rebuilding the FAISS index.
  - Required: No
- **top_k** (integer)
  - Description: Number of top results to return.
  - Required: No
  - Default: 20

## Output

- **search-results.json**
  - Description: Ranked list of photos matching the query, ordered by similarity score.

## Search Results Schema

```json
{
  "query": "people at sunset",
  "top_k": 20,
  "timestamp": "2026-03-13T14:30:00Z",
  "results": [
    {
      "rank": 1,
      "filepath": "/path/to/photo.jpg",
      "similarity_score": 0.87,
      "thumbnail_path": "thumbnails/photo_thumb.jpg"
    }
  ]
}
```

## Action Items

### Step 1: Check FAISS Index Availability

- [ ] Check if FAISS index file exists at index_path
- [ ] If index exists, load it and report index stats (vector count, dimensions)
- [ ] If index does NOT exist, prompt user: "No index found. Build index from inventory? (requires inventory_path)"
- [ ] If user confirms index build, proceed to Step 2. Otherwise, fail with instructions.

### Step 2: Build FAISS Index (if needed)

- [ ] Verify clip-retrieval, faiss-cpu, and OpenCLIP are installed
- [ ] Load OpenCLIP model (ViT-B-32 or configured variant)
- [ ] **FOR EACH photo IN inventory:**
  - Load image from filepath
  - Compute CLIP image embedding (vector)
  - Report progress: "Indexing... {current}/{total} ({pct}%)"
- [ ] Build FAISS index from all computed embeddings
- [ ] Save FAISS index to index_path
- [ ] Save filepath-to-index mapping alongside the index
- [ ] Report index build complete: vector count, dimensions, file size

### Step 3: Encode Text Query

- [ ] Load OpenCLIP text encoder (same model used for index)
- [ ] Encode text query into CLIP text embedding vector
- [ ] Normalize the query vector for cosine similarity search

### Step 4: Search FAISS Index

- [ ] Search FAISS index for top-K vectors most similar to the query vector
- [ ] Retrieve similarity scores and vector indices
- [ ] Map vector indices back to file paths using the filepath mapping
- [ ] Rank results by similarity score (descending)

### Step 5: Write search-results.json

- [ ] Write ranked results to search-results.json
- [ ] Include query, top_k, timestamp, and per-result details (rank, filepath, similarity_score, thumbnail_path)
- [ ] Validate output file is valid JSON before finalizing

### Step 6: Display Results

- [ ] Display top results to user with rank, filepath, and similarity score
- [ ] If thumbnails are available, reference thumbnail paths for visual preview
- [ ] Report total results returned and score range (highest to lowest)

## Error Handling

| Condition | Response |
|-----------|----------|
| FAISS index not found | Offer to build index, require inventory_path |
| inventory.json missing (for index build) | Fail fast with clear error, suggest running *scan first |
| clip-retrieval not installed | Fail fast with pip install instructions |
| faiss-cpu not installed | Fail fast with pip install instructions |
| OpenCLIP not installed | Fail fast with pip install instructions |
| Image load failure during indexing | Skip image, log warning, continue |
| Empty query string | Fail fast with error: query cannot be empty |
| FAISS search returns no results | Report no matches found for query |
| Index corrupted or incompatible | Suggest rebuilding index from inventory |
| GPU out of memory during indexing | Fall back to CPU, warn about slower speed |

## Acceptance Criteria

- [ ] **AC-1:** search-results.json produced with ranked results for text query
- [ ] **AC-2:** FAISS index built from CLIP embeddings and reused across queries
- [ ] **AC-3:** Index rebuild only triggered when explicitly requested or index missing
- [ ] **AC-4:** Results ranked by cosine similarity score (descending)
- [ ] **AC-5:** Top-K parameter configurable (default 20)
- [ ] **AC-6:** Individual image failures during indexing do not halt the build
- [ ] **AC-7:** Query encoding uses same CLIP model as index building

## Handoff

| Attribute | Value |
|-----------|-------|
| **Upstream** | `@scanner -> inventory.json (file paths for index building)`, `@auto-tagger -> classifications.json (optional context enrichment)` |
| **Primary Executor** | `@photo-chief` |
| **Downstream Consumers** | `@photo-chief (interactive search sessions)`, `@organizer -> *organize (search results inform manual curation)`, `@auto-tagger -> *classify (similarity scores can validate classifications)` |

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
