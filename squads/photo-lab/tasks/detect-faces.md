# Detect Faces

**Task ID:** `detect-faces`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.0
**Last Updated:** 2026-03-13

> **Rosto é dado biométrico (LGPD).** Só rode com pedido explícito e com fotos suas ou de quem autorizou. Apague os embeddings ao terminar.

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Detect Faces |
| **status** | `pending` |
| **responsible_executor** | @face-clusterer |
| **execution_type** | `Worker` |
| **input** | inventory.json, confidence_threshold (default 0.8), detect_attributes (boolean), algorithm |
| **output** | face-detections.json, detection summary |
| **action_items** | 7 steps |
| **acceptance_criteria** | 8 criteria |

## Overview

Run face detection across all photos in inventory.json: validate input, load detection
model, detect faces per photo with confidence filtering, generate 128-dimension embeddings,
extract optional attributes (age, expression), log no-face photos gracefully, and write
`face-detections.json` with per-photo face metadata.

This task is the operational contract behind `@face-clusterer -> *detect-faces` and the
first functional step of the face clustering pipeline.

## Input

- **inventory_path** (path)
  - Description: Path to inventory.json produced by @scanner, containing file paths for all photos.
  - Required: Yes
- **confidence_threshold** (float)
  - Description: Minimum confidence score for face detection (faces below this threshold are discarded).
  - Required: No
  - Default: 0.8
- **detect_attributes** (boolean)
  - Description: Enable optional attribute detection (age estimation, expression).
  - Required: No
  - Default: false
- **algorithm** (string)
  - Description: Face detection algorithm: `deepface` (primary) or `face_recognition` (fallback).
  - Required: No
  - Default: "deepface"

## Output

- **face-detections.json**
  - Description: Per-photo face detection results with bounding boxes, embeddings, confidence scores, and optional attributes.
- **detection_summary**
  - Description: Counts of photos processed, faces detected, no-face photos, confidence distribution.

## Face Detection Schema

```json
{
  "detections": [
    {
      "photo_id": "/Photos/IMG_0042.jpg",
      "faces": [
        {
          "face_id": "face-0001",
          "bounding_box": { "x": 120, "y": 80, "width": 200, "height": 240 },
          "confidence": 0.94,
          "embedding": [0.123, -0.456, "... (128 dimensions)"],
          "attributes": {
            "estimated_age": "2-3",
            "expression": "happy"
          }
        }
      ],
      "face_count": 1,
      "detection_method": "deepface"
    },
    {
      "photo_id": "/Photos/IMG_0089.jpg",
      "faces": [],
      "face_count": 0,
      "detection_method": "deepface"
    }
  ],
  "summary": {
    "photos_processed": 2109,
    "photos_with_faces": 1653,
    "photos_without_faces": 456,
    "total_faces_detected": 3847,
    "avg_confidence": 0.91,
    "confidence_threshold": 0.8,
    "algorithm": "deepface",
    "attributes_enabled": true
  },
  "generated_at": "2026-03-13T14:30:00Z"
}
```

## Action Items

### Step 1: Validate Input

- [ ] Confirm inventory.json exists at the provided path
- [ ] Confirm inventory.json is valid JSON with file path entries
- [ ] Confirm at least one photo file path is present and accessible
- [ ] If inventory.json is missing, fail fast with clear error suggesting `*scan` first

### Step 2: Load Configuration

- [ ] Read confidence_threshold value (default 0.8 if not provided)
- [ ] Read algorithm selection (default "deepface" if not provided)
- [ ] Read detect_attributes flag (default false if not provided)
- [ ] Validate confidence_threshold is within 0.0-1.0 range

### Step 3: Process Photos

- [ ] For each photo in inventory.json, load the image file
- [ ] Run face detection using the selected algorithm (deepface primary)
- [ ] Extract bounding boxes for each detected face
- [ ] Report progress: "Detecting faces... {n}/{total} photos processed"

### Step 4: Filter by Confidence

- [ ] For each detected face, compare confidence score to threshold
- [ ] Keep only faces with confidence >= confidence_threshold
- [ ] Log discarded low-confidence faces with their scores for transparency

### Step 5: Generate Embeddings

- [ ] For each detected face above threshold, compute 128-dimension embedding
- [ ] Use deepface (primary) or face_recognition (fallback) for embedding generation
- [ ] Validate embedding dimension is exactly 128

### Step 6: Extract Attributes

- [ ] If detect_attributes is true, detect age estimation per face
- [ ] If detect_attributes is true, detect expression per face
- [ ] Attributes are optional and non-blocking -- failures logged and skipped

### Step 7: Generate Report

- [ ] Write face-detections.json with all detections following the schema above
- [ ] Compute summary: photos_processed, photos_with_faces, photos_without_faces, total_faces_detected, avg_confidence
- [ ] List photos without faces in the no-face log
- [ ] Display summary table to user
- [ ] Report: "Faces detected: {faces} faces across {photos} photos"

## Error Handling

| Condition | Response |
|-----------|----------|
| inventory.json missing | Fail fast with clear error, suggest running *scan first |
| inventory.json invalid JSON | Fail fast with parse error details |
| Photo file unreadable | Log error, skip photo, continue processing |
| No faces detected in photo | Log as no_faces, skip photo gracefully, continue |
| Embedding generation failure | Log error, skip face, continue with other faces in photo |
| Attribute detection failure | Log warning, set attributes to null, continue |
| Algorithm not available | Fall back from deepface to face_recognition with warning |
| Confidence threshold out of range | Warn user, fall back to default 0.8 |

## Acceptance Criteria

- [ ] **AC-1:** face-detections.json produced with canonical schema per photo
- [ ] **AC-2:** Only faces with confidence >= threshold are included
- [ ] **AC-3:** Embeddings are 128-dimension vectors
- [ ] **AC-4:** Photos without faces are logged gracefully without error
- [ ] **AC-5:** Optional attributes (age, expression) are populated if detect_attributes=true
- [ ] **AC-6:** Detection summary reports total faces, photos processed, no-face photos
- [ ] **AC-7:** Algorithm fallback from deepface to face_recognition is documented
- [ ] **AC-8:** Progress reporting uses "Detecting faces... {n}/{total} photos processed"

## Handoff

| Attribute | Value |
|-----------|-------|
| **Upstream** | `@scanner -> inventory.json (with file paths)` |
| **Primary Executor** | `@face-clusterer` |
| **Downstream Consumers** | `@face-clusterer -> *cluster-faces (consumes face-detections.json with embeddings)` |

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
