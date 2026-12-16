# Batch Pipeline Checklist

**Version:** 1.0
**Last Updated:** 2026-03-13
**Pattern:** HO-CL-001 (Checklist Standard)
**IDS Assessment:** ADAPT (80% match with squad-creator/checklists structure)

## Pre-Pipeline Checks

### Environment

- [ ] All source directories exist and are readable
- [ ] Photo Lab squad installed (squads/photo-lab/ present)
- [ ] Checkpoint directory writable (.data/photo-lab/checkpoints/)
- [ ] Output directory writable (outputs/photo-lab/)
- [ ] Sufficient disk space available (2x library size recommended)

### Tools

- [ ] ExifTool installed and accessible (`exiftool -ver`)
- [ ] Python environment available (for imagededup, deepface, ESRGAN, etc.)
- [ ] Required Python packages installed (pillow, pillow-heif, imagededup, deepface, etc.)
- [ ] Vision LLM endpoint available (if using for classification)
- [ ] GPU available (optional -- cloud fallback via Replicate if not)

### Input Validation

- [ ] Source paths contain at least one supported format (JPEG, PNG, HEIC, RAW, TIFF, WebP, BMP)
- [ ] Source paths do not overlap (no nested directories that would cause double-counting)
- [ ] No existing checkpoint conflict (if not resuming, confirm fresh start)

## Per-Phase Checks

### Phase 1: Scan & Inventory

- [ ] inventory.json created and non-empty
- [ ] scan-summary.md created
- [ ] Total photos count > 0
- [ ] All source directories scanned (cross-check with input list)
- [ ] corruption-log.json created (even if empty)
- [ ] Checkpoint saved (.data/photo-lab/checkpoints/phase-1.json)
- [ ] Checkpoint contains required fields: total_photos, formats_detected, source_types, directories_scanned

### Phase 2: Deduplication

- [ ] dedup-report.json created and non-empty
- [ ] Exact duplicates count reported
- [ ] Near-duplicate groups reported with similarity scores
- [ ] Dry-run preview available for user review
- [ ] No files deleted without user confirmation
- [ ] Checkpoint saved (.data/photo-lab/checkpoints/phase-2.json)
- [ ] Checkpoint contains required fields: exact_duplicates_count, near_duplicates_groups, dry_run_verified

### Phase 3: Classification & Tagging

- [ ] classifications.json created and non-empty
- [ ] All unique photos classified (post-dedup inventory)
- [ ] Each photo was visually analyzed individually (no block classification)
- [ ] Average confidence > threshold (e.g., 0.7)
- [ ] Category distribution reviewed (no single category dominance without cause)
- [ ] Checkpoint saved (.data/photo-lab/checkpoints/phase-3.json)
- [ ] Checkpoint contains required fields: photos_classified, average_confidence, categories_distribution

### Phase 4: Face Recognition

- [ ] face-clusters.json created
- [ ] face-map.json created
- [ ] Faces detected count > 0 (if portraits/group photos exist in classifications)
- [ ] Clusters created with detection confidence > 0.8
- [ ] User prompted to name clusters (human-in-the-loop)
- [ ] Checkpoint saved (.data/photo-lab/checkpoints/phase-4.json)
- [ ] Checkpoint contains required fields: faces_detected, clusters_created, detection_confidence

### Phase 5: Restoration (Optional)

- [ ] If phase executed: restored/ folder created with enhanced copies
- [ ] If phase executed: restoration-report.json created with per-photo metrics
- [ ] If phase executed: Originals preserved (restored/ is a separate directory)
- [ ] If phase executed: Quality improvement measured and positive on average
- [ ] If phase executed: AI-Restored / AI-Colorized tags added to restored copies
- [ ] If phase skipped: Checkpoint notes phase_skipped=true
- [ ] Checkpoint saved (.data/photo-lab/checkpoints/phase-5.json)
- [ ] Checkpoint contains required fields: photos_restored, quality_improvement_avg, originals_preserved

### Phase 6: Organization

- [ ] organized/ folder created with structured hierarchy
- [ ] _manifest.json created with complete old->new path mapping
- [ ] All unique photos placed (post-dedup, accounting for all pipeline outputs)
- [ ] Orphan count = 0 (or orphans documented in manifest with reason)
- [ ] Manifest is valid JSON with all required fields
- [ ] Dry-run was previewed and approved by user before execution
- [ ] Rename was driven by classification data, not guessed categories
- [ ] Checkpoint saved (.data/photo-lab/checkpoints/phase-6.json)
- [ ] Checkpoint contains required fields: photos_organized, orphans_count, manifest_complete

## Post-Pipeline Checks

### Output Verification

- [ ] library-report.md generated via tasks/generate-report.md
- [ ] Report includes summary table (total, unique, dedup, classified, faces, restored, organized)
- [ ] Report includes format distribution table
- [ ] Report includes source distribution table
- [ ] Report includes classification distribution table
- [ ] Report includes quality distribution table
- [ ] Report includes date coverage table
- [ ] Report includes face clusters table (if faces phase executed)
- [ ] Report includes restoration summary (if restoration phase executed)
- [ ] Report includes organization summary

### Data Integrity

- [ ] Total photos scanned = count of entries in inventory.json
- [ ] Unique photos (post-dedup) = total photos - exact duplicates
- [ ] Organized photos = unique photos - orphans
- [ ] No data loss: all original files still exist in source directories
- [ ] No files were overwritten or modified in source directories

### Rollback Capability

- [ ] _manifest.json allows full rollback of organization phase
- [ ] Checkpoint files allow resume from any completed phase
- [ ] restored/ folder does not overwrite originals (separate directory)
- [ ] All checkpoints contain valid JSON with required fields

### User Handoff

- [ ] Report presented to user with file path
- [ ] User informed of organized library location
- [ ] User informed of backup/rollback capability via _manifest.json
- [ ] User prompted for cleanup of duplicates (if dedup phase identified duplicates)
- [ ] Pipeline completion summary displayed:
  - Photos processed across N phases
  - Time elapsed
  - Key metrics per phase

---

_Checklist Version: 1.0_
_Pattern: HO-CL-001 (Checklist Standard)_
_IDS Assessment: ADAPT (80% match with squad-creator checklist structure, adapted for Photo Lab pipeline phases)_
