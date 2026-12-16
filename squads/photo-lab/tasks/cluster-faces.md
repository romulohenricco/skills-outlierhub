# Cluster Faces

**Task ID:** `cluster-faces`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.0
**Last Updated:** 2026-03-13

> **Rosto é dado biométrico (LGPD).** Só rode com pedido explícito e com fotos suas ou de quem autorizou. Apague os embeddings ao terminar.

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Cluster Faces |
| **status** | `pending` |
| **responsible_executor** | @face-clusterer |
| **execution_type** | `Worker` |
| **input** | face-detections.json, eps (default 0.6), min_cluster_size (default 3) |
| **output** | face-clusters.json, clustering summary |
| **action_items** | 6 steps |
| **acceptance_criteria** | 7 criteria |

## Overview

Cluster all detected face embeddings using DBSCAN: validate input, load embeddings from
face-detections.json, run density-based clustering with configurable parameters, select
representative photos per cluster, compute cluster statistics, and write `face-clusters.json`
with cluster memberships and representatives.

DBSCAN does NOT require a predefined number of clusters. The algorithm discovers the natural
cluster count from embedding density. Noise points (outliers) are faces that don't belong
to any dense cluster.

This task is the operational contract behind `@face-clusterer -> *cluster-faces` and the
second step of the face clustering pipeline.

## Input

- **face_detections_path** (path)
  - Description: Path to face-detections.json produced by the detect-faces task, containing 128-dimension embeddings per face.
  - Required: Yes
- **eps** (float)
  - Description: DBSCAN distance threshold -- maximum distance between two samples to be considered in the same neighborhood.
  - Required: No
  - Default: 0.6
- **min_cluster_size** (int)
  - Description: Minimum number of faces required to form a cluster (DBSCAN min_samples parameter).
  - Required: No
  - Default: 3

## Output

- **face-clusters.json**
  - Description: Clusters with representative photos, member face lists, cluster statistics, and outlier count.
- **clustering_summary**
  - Description: Cluster count, outlier count, size distribution, largest/smallest cluster sizes.

## Face Cluster Schema

```json
{
  "clusters": [
    {
      "cluster_id": "cluster-001",
      "member_count": 234,
      "representative_photo": "/Photos/IMG_0042.jpg",
      "representative_face_id": "face-0001",
      "member_faces": [
        { "photo_id": "/Photos/IMG_0042.jpg", "face_id": "face-0001" },
        { "photo_id": "/Photos/IMG_0089.jpg", "face_id": "face-0123" }
      ]
    },
    {
      "cluster_id": "cluster-002",
      "member_count": 156,
      "representative_photo": "/Photos/IMG_0067.jpg",
      "representative_face_id": "face-0045",
      "member_faces": [
        { "photo_id": "/Photos/IMG_0067.jpg", "face_id": "face-0045" },
        { "photo_id": "/Photos/IMG_0134.jpg", "face_id": "face-0201" }
      ]
    }
  ],
  "outliers": {
    "count": 12,
    "faces": [
      { "photo_id": "/Photos/IMG_0999.jpg", "face_id": "face-0888" }
    ]
  },
  "summary": {
    "total_clusters": 23,
    "total_faces_clustered": 1847,
    "total_outliers": 12,
    "largest_cluster": 234,
    "smallest_cluster": 4,
    "avg_cluster_size": 80.3,
    "clustering_params": {
      "algorithm": "DBSCAN",
      "eps": 0.6,
      "min_samples": 3
    }
  },
  "generated_at": "2026-03-13T14:35:00Z"
}
```

## Action Items

### Step 1: Validate Input

- [ ] Confirm face-detections.json exists at the provided path
- [ ] Confirm face-detections.json is valid JSON with expected schema
- [ ] Confirm each detection entry contains `embedding` field with 128 dimensions
- [ ] If face-detections.json is missing, fail fast suggesting `*detect-faces` first

### Step 2: Load Configuration

- [ ] Read eps value (default 0.6 if not provided)
- [ ] Read min_cluster_size value (default 3 if not provided)
- [ ] Validate eps is a positive float
- [ ] Validate min_cluster_size is a positive integer >= 2

### Step 3: Prepare Embeddings

- [ ] Extract all 128-dimension embeddings from face-detections.json
- [ ] Build embedding matrix (N faces x 128 dimensions) for clustering
- [ ] Track face_id and photo_id mapping for each embedding row
- [ ] Report: "Loading embeddings... {n} faces prepared for clustering"

### Step 4: Run DBSCAN

- [ ] Execute DBSCAN clustering with configured eps and min_samples parameters
- [ ] Assign cluster IDs to each face (cluster-001, cluster-002, ...)
- [ ] Identify noise points (label=-1 in DBSCAN output) as outliers
- [ ] Report progress: "Clustering... {n} faces processed"

### Step 5: Select Representatives

- [ ] For each cluster, compute the centroid embedding (mean of member embeddings)
- [ ] Select the face closest to the centroid as the representative (most central embedding)
- [ ] Alternatively, if quality_score is available, select the highest quality face
- [ ] Record representative_photo and representative_face_id per cluster

### Step 6: Generate Report

- [ ] Write face-clusters.json with all clusters following the schema above
- [ ] Compute summary: total_clusters, total_faces_clustered, total_outliers, largest_cluster, smallest_cluster, avg_cluster_size
- [ ] Display cluster summary table to user
- [ ] Report: "Clustering complete. {clusters} clusters identified, {outliers} outlier faces."

## Error Handling

| Condition | Response |
|-----------|----------|
| face-detections.json missing | Fail fast with clear error, suggest running *detect-faces first |
| face-detections.json invalid JSON | Fail fast with parse error details |
| Embedding dimension mismatch | Log error, skip face, continue with valid embeddings |
| Zero faces in detections | Report no faces available for clustering, suggest checking detection results |
| Zero clusters formed | Report all faces as outliers, suggest adjusting eps (increase) or min_samples (decrease) |
| eps out of reasonable range | Warn user, suggest 0.4-0.8 range for face embeddings |
| Memory limit on large libraries | Suggest batch processing or reducing library to deduplicated set |

## Acceptance Criteria

- [ ] **AC-1:** face-clusters.json produced with canonical schema per cluster
- [ ] **AC-2:** DBSCAN clustering does not require predefined N clusters
- [ ] **AC-3:** Representative photo selected per cluster (highest quality_score or most central embedding)
- [ ] **AC-4:** Outlier faces (noise points) are logged separately
- [ ] **AC-5:** Clustering summary reports cluster count, outlier count, size distribution
- [ ] **AC-6:** Workflow follows validate -> load config -> prepare -> cluster -> select -> generate
- [ ] **AC-7:** Progress reporting uses "Clustering... {n} faces processed"

## Handoff

| Attribute | Value |
|-----------|-------|
| **Upstream** | `@face-clusterer -> *detect-faces (produces face-detections.json with embeddings)` |
| **Primary Executor** | `@face-clusterer` |
| **Downstream Consumers** | `@face-clusterer -> *name-persons (consumes face-clusters.json for interactive naming)` |

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
