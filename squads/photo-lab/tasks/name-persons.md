# Name Persons

**Task ID:** `name-persons`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.0
**Last Updated:** 2026-03-13

> **Rosto é dado biométrico (LGPD).** Só rode com pedido explícito e com fotos suas ou de quem autorizou. Apague os embeddings ao terminar.

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Name Persons |
| **status** | `pending` |
| **responsible_executor** | @face-clusterer |
| **execution_type** | `Hybrid` (AI clusters, human names) |
| **input** | face-clusters.json, optional existing face-map.json |
| **output** | face-map.json, naming summary |
| **action_items** | 6 steps |
| **acceptance_criteria** | 7 criteria |

## Overview

Present face clusters to the user with representative photos for interactive naming:
validate input, load cluster data, display each cluster with representative photo and
member count, prompt user for person name (or skip), persist `face-map.json` with
person_name -> photo_ids mapping, and report naming summary.

This task is a Hybrid execution type: AI performs clustering (upstream), human provides
names. The naming loop is always human-in-the-loop. Users can skip unknown persons,
merge clusters under one name, or split clusters if requested.

This task is the operational contract behind `@face-clusterer -> *name-persons` and the
final step of the face clustering pipeline.

## Input

- **face_clusters_path** (path)
  - Description: Path to face-clusters.json produced by the cluster-faces task, containing clusters with representative photos and member lists.
  - Required: Yes
- **existing_face_map** (path)
  - Description: Optional path to an existing face-map.json for incremental naming (merge new clusters with previously named persons).
  - Required: No

## Output

- **face-map.json**
  - Description: Named person clusters with person_name -> photo_ids mapping, unmatched faces count, detection parameters.
- **naming_summary**
  - Description: Total persons named, photos mapped, unmatched faces, skipped clusters.

## Face Map Schema

```json
{
  "persons": [
    {
      "person_name": "Bia",
      "cluster_id": "cluster-001",
      "representative_photo": "/Photos/IMG_0042.jpg",
      "photo_ids": [
        "/Photos/IMG_0042.jpg",
        "/Photos/IMG_0089.jpg",
        "/Photos/IMG_0156.jpg"
      ],
      "photo_count": 234,
      "attributes": {
        "estimated_age": "30-40",
        "dominant_expression": "happy"
      }
    },
    {
      "person_name": "Maria",
      "cluster_id": "cluster-002",
      "representative_photo": "/Photos/IMG_0067.jpg",
      "photo_ids": [
        "/Photos/IMG_0067.jpg",
        "/Photos/IMG_0134.jpg"
      ],
      "photo_count": 156,
      "attributes": {
        "estimated_age": "30-35",
        "dominant_expression": "neutral"
      }
    }
  ],
  "unmatched_faces": 12,
  "photos_without_faces": 456,
  "total_faces_detected": 1847,
  "detection_params": {
    "confidence_threshold": 0.8,
    "algorithm": "deepface",
    "clustering_method": "DBSCAN",
    "eps": 0.6,
    "min_cluster_size": 3
  },
  "generated_at": "2026-03-13T14:40:00Z"
}
```

## Action Items

### Step 1: Validate Input

- [ ] Confirm face-clusters.json exists at the provided path
- [ ] Confirm face-clusters.json is valid JSON with expected schema
- [ ] Confirm clusters contain representative_photo and member_faces fields
- [ ] If existing face-map.json is provided, load it for incremental naming
- [ ] If face-clusters.json is missing, fail fast suggesting `*cluster-faces` first

### Step 2: Load Clusters

- [ ] Read all cluster data from face-clusters.json
- [ ] Extract representative photo paths per cluster
- [ ] Sort clusters by member_count descending (largest clusters first)
- [ ] If existing face-map.json loaded, identify already-named clusters

### Step 3: Interactive Naming Loop

- [ ] For each unnamed cluster, display:
  - Cluster ID and member count
  - Representative photo path
  - Optional: dominant attributes (age, expression) if available
- [ ] Prompt user: "Cluster {id}: {count} photos [representative: {path}]. Who is this person? (or type 'skip')"
- [ ] Accept user input for person name
- [ ] Support special commands:
  - `skip` -- Leave cluster unnamed (added to unmatched_faces)
  - `merge {cluster_id}` -- Merge this cluster with a previously named cluster
  - `done` -- Stop naming remaining clusters (all remaining become unmatched)

### Step 4: Collect Names

- [ ] Map each provided name to the cluster's photo_ids
- [ ] Handle duplicate names (same person across multiple clusters) by merging photo_ids
- [ ] Track skipped clusters separately
- [ ] Validate names are non-empty strings

### Step 5: Generate Face Map

- [ ] Build face-map.json following the canonical schema
- [ ] Include all named persons with person_name, cluster_id, representative_photo, photo_ids, photo_count
- [ ] Include attributes from face-detections.json if available (dominant age, expression per cluster)
- [ ] Compute unmatched_faces count (outliers + skipped clusters)
- [ ] Include detection_params from upstream pipeline
- [ ] If incremental naming, merge with existing face-map.json entries
- [ ] Write face-map.json to output path

### Step 6: Report Summary

- [ ] Display naming summary:
  - Total persons named
  - Total photos mapped to persons
  - Unmatched faces (outliers + skipped)
  - Photos without faces (from detection phase)
- [ ] Report: "Face clustering complete. {persons} persons named, {photos} photos mapped, {unmatched} unmatched faces."

## Error Handling

| Condition | Response |
|-----------|----------|
| face-clusters.json missing | Fail fast with clear error, suggest running *cluster-faces first |
| face-clusters.json invalid JSON | Fail fast with parse error details |
| User skips all clusters | Persist face-map.json with all clusters as unmatched, report zero persons named |
| User provides empty name | Prompt again with "Please provide a name or type 'skip'" |
| User requests merge with non-existent cluster | Warn user, list valid cluster IDs, prompt again |
| User types 'done' mid-naming | Stop naming loop, remaining clusters become unmatched |
| Existing face-map.json invalid | Warn user, proceed with fresh naming (ignore invalid existing map) |
| Representative photo not accessible | Log warning, display cluster stats without photo preview |

## Acceptance Criteria

- [ ] **AC-1:** face-map.json produced with canonical schema per person
- [ ] **AC-2:** Interactive naming loop presents representative photo per cluster
- [ ] **AC-3:** User can skip clusters (unknown persons remain in unmatched_faces)
- [ ] **AC-4:** Photo IDs are mapped to person_name for all named clusters
- [ ] **AC-5:** Naming summary reports persons named, photos mapped, unmatched faces
- [ ] **AC-6:** Incremental naming support (merge with existing face-map.json if present)
- [ ] **AC-7:** Workflow follows validate -> load -> prompt -> collect -> generate -> report

## Handoff

| Attribute | Value |
|-----------|-------|
| **Upstream** | `@face-clusterer -> *cluster-faces (produces face-clusters.json with clusters and representatives)` |
| **Primary Executor** | `@face-clusterer` |
| **Downstream Consumers** | `@organizer (uses face-map.json for person-based folder organization)`, `@auto-tagger (uses face data for person tagging context)` |

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
