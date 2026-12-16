# Photo Lab Squad - Changelog

All notable changes to this squad will be documented in this file.

> **Note:** Versions 1.0.0 through 1.7.0 were all created on 2026-03-13
> during the initial squad buildout (Epics 1-8). Version 1.8.0 reflects
> post-validation fixes.

## [1.9.0] - 2026-03-13

### Added
- **Tool Discovery:** 22 → 34 tools (12 new, all FREE)
  - **MCPs:** geocode-mcp (reverse geocoding), mcp-ocr (text extraction)
  - **Python:** reverse_geocoder, EasyOCR, Marqo NSFW-384, clip-retrieval, faiss-cpu, scikit-image, osxphotos, PySceneDetect
  - **CLI:** rclone (backup), ffmpeg/ffprobe (video), tesseract (OCR)
- **New Tasks (6):** backup-library, geocode-photos, detect-nsfw, ocr-photos, extract-video-thumbnails, semantic-search
- **Pipeline:** 6 → 10 phases (added backup, NSFW screening, OCR, geocoding)
- **New Commands:** *backup, *nsfw, *ocr, *geocode, *video-thumbs, *semantic-search
- **Agent Updates:**
  - photo-chief v1.8.0: 6 new commands, routing table, 10-phase pipeline greeting
  - auto-tagger v1.1.0: NSFW + OCR capabilities
  - scanner v1.1.0: video detection via ffmpeg/ffprobe
  - organizer v1.1.0: reverse geocoding + location-based organization patterns

### Discovery Source
- 4 parallel subagents: MCP Discovery, Python Lib Discovery, CLI Discovery, API Discovery
- Workflow: `wf-discover-tools.yaml` (squad-creator-pro)

## [1.8.0] - 2026-03-14

### Fixed
- **Workflow:** `batch-pipeline.yaml` migrated to canonical `workflow.sequence[]` contract (v1.1)
  - Added `sequence:[]` as executable contract (per `workflow-yaml-schema.yaml`)
  - Added `workflow.type: "pipeline"`
  - Added `handoff_prompts` for all 5 agent transitions
  - Added `creates` fields to resolve artifact chain validation
  - Removed `@` prefix from agent names (validator expects filenames without `@`)
- **photo-chief.md:** Fixed `*restore` command loader (`restore-photos.md` → `batch-restore.md`)
- **photo-chief.md:** Added `routes_to` field to all commands for transparent agent routing
- **config.yaml:** Updated `tested: true` (all 8 epics delivered)
- **README.md:** Removed stale "Planned for Later Epics" section, updated organizer to "Delivered"
- **Data:** Created `data/organization-patterns.yaml` and `data/rename-patterns.yaml` (referenced by organizer but missing)

### Root Cause
- Workflow created without consulting `workflow-yaml-schema.yaml` (existed since 2026-02-19)
- PRD templates lacked mandatory workflow compliance ACs — fixed upstream in squad-creator templates

## [1.7.0] - 2026-03-13

### Added
- **Epic 8.1:** Batch pipeline workflow (`workflows/batch-pipeline.yaml`)
  - 6-phase pipeline: scan -> dedup -> classify -> faces -> restore (optional) -> organize
  - Checkpoint system for resume capability
  - Progress tracking: `[Phase X/6] Processing photo N/total...`
  - Optional phase support (skip restoration if not needed)
  - Error handling with retry/skip prompts on phase failure
  - Quality gates between phases (checkpoint validation, output existence, data integrity)
  - Pipeline-level veto conditions (5 VETO rules)
  - Safety principles (original preservation, dry-run mandatory, VISUAL FIRST veto)
- **Task:** `tasks/generate-report.md` -- library report generation with comprehensive statistics
  - Summary, format/source/classification/quality/date distribution tables
  - Face clusters table, restoration summary, organization summary
  - Graceful handling of missing optional pipeline outputs ("N/A -- phase not executed")
  - Error handling for malformed JSON, empty inventory, partial pipeline runs
- **Checklist:** `checklists/batch-pipeline-checklist.md` -- pre/per/post-pipeline validation
  - Pre-pipeline: environment, tools, input validation
  - Per-phase: 7 checks per phase (output, checkpoint, integrity)
  - Post-pipeline: output verification, data integrity, rollback capability, user handoff
- **Commands:** `*batch` and `*report` now operational

### Changed
- `photo-chief.md`: Updated version to 1.7.0, marked `*batch` and `*report` as operational
- Moved `*batch` and `*report` from planned_commands to shell_ready_commands
- `*search` remains in planned_commands (Story 8.2)
- Added Epic 8.1 boundary description to delivery_state

## [1.6.0] - 2026-03-13

### Added
- **Agent:** `organizer.md` (Epic 7, Story 7.1)
  - Commands: *organize, *rename, *enrich, *rollback, *help, *exit
  - Core principles: CLASSIFICATION-DRIVEN NAMING, DRY-RUN MANDATORY, MANIFEST FOR ROLLBACK, PRESERVE ORIGINALS, NEVER GUESS CATEGORIES
  - 3 Frameworks: Smart Rename Workflow, Folder Organization Strategy, Metadata Enrichment Pipeline
  - Tools: ExifTool, exiftool_mcp, filesystem operations
  - Rename patterns: by_event, by_date, by_person, by_category, combined
  - Anti-pattern enforcement: VISUAL FIRST (NEVER rename by position/blocks, ALWAYS use classification data)
- **Task:** `organize-library.md` (Epic 7, Story 7.1)
  - Input: inventory.json, classifications.json, face-map.json, organization_pattern
  - Output: organized/ folder structure + _manifest.json
- **Task:** `rename-photos.md` (Epic 7, Story 7.1)
  - Input: inventory.json, classifications.json, face-map.json, rename_pattern, dry_run (default true)
  - Output: renamed files + _manifest.json for rollback
  - VETO requirement: Dry-run preview MANDATORY before execution
- **Task:** `enrich-metadata.md` (Epic 7, Story 7.1)
  - Input: inventory.json, classifications.json, face-map.json
  - Output: IPTC/XMP tags written to files
  - Metadata fields: IPTC:Keywords, IPTC:Caption-Abstract, XMP:Subject, XMP:PersonInImage

### Dependencies
- Epic 4: Auto-Tagger (classification data)
- Epic 5: Face Clusterer (face mapping data)

## [1.5.0] - 2026-03-13

### Added (Epic 6: Restorer)
- Restorer agent (`agents/restorer.md`) with 6-level hybrid architecture
- Upscale Photos task (`tasks/upscale-photos.md`) via Real-ESRGAN (2x/4x)
- Restore Faces task (`tasks/restore-faces.md`) via CodeFormer/GFPGAN with configurable fidelity
- Colorize Photos task (`tasks/colorize-photos.md`) via DeOldify with B&W detection safety
- Denoise Photos task (`tasks/denoise-photos.md`) with NLMeans/Bilateral algorithms
- Batch Restore task (`tasks/batch-restore.md`) with composable pipeline (upscale -> face restore -> colorize)
- GPU/cloud fallback support via Replicate API for all restoration models
- EXIF preservation and AI-Restored/AI-Colorized tagging across all operations
- Non-destructive workflow: all outputs to `{source_dir}/restored/` subdirectory

### Safety Features
- VETO: Never overwrite original files
- VETO: Never colorize already-colored photos without explicit `--force-colorize` flag
- Automatic B&W detection via histogram saturation and EXIF ColorSpace
- Face detection to skip photos without faces in restoration workflow
- Dry-run preview mode for all batch operations

### Integration
- Consumes inventory.json from @scanner (uses quality_score to prioritize damaged files)
- Consumes dedup-report.json from @dedup-detective (avoids restoring duplicates)
- Outputs restored/ folders for @organizer final organization
- Provides face-restored photos to @face-clusterer for improved clustering

## [1.4.0] - 2026-03-13

### Added - Epic 5: Face Clusterer
- **Agent:** `face-clusterer.md` - Tier 1 core specialist for face detection, clustering, and naming
- **Task:** `detect-faces.md` - Detect faces with confidence threshold, generate 128-dimension embeddings
- **Task:** `cluster-faces.md` - DBSCAN clustering without predefined N clusters
- **Task:** `name-persons.md` - Human-in-the-loop naming protocol for clusters
- **Output:** `face-map.json` schema for person_name -> photo_ids mapping

### Technical Details
- Face detection: deepface (primary), face_recognition (fallback)
- Clustering: DBSCAN (scikit-learn) with eps=0.6, min_samples=3
- Embeddings: 128-dimension per face
- Confidence threshold: 0.8 (configurable)
- Optional attributes: age estimation, expression detection

## [1.3.0] - 2026-03-13

### Added - Epic 4: Auto Tagger + Classification
- **Agent:** `auto-tagger.md` (visual classification & semantic tagging specialist, Tier 1 core)
- **Task:** `classify-photos.md` (classify photos into categories via CLIP or Vision API)
- **Task:** `tag-photos.md` (generate semantic tags via Vision LLM, write to IPTC/XMP)
- **Data:** `classification-categories.yaml` (16 default categories + custom category extension schema)
- **Data:** `tagging-prompts.yaml` (optimized prompts for Vision LLM per category)
- **3 Modes:** Local-only (CLIP + Ollama), Hybrid (CLIP + API fallback), API-only (Claude/GPT Vision)
- **Output:** classifications.json with category, tags[], confidence, description per photo
- **Critical Rule:** VISUAL FIRST -- agent MUST see each photo before classification (never classify by filename or position)
- **VISUAL FIRST Veto:** Classification without per-photo vision is INVALID and must be discarded

## [1.2.0] - 2026-03-13

### Added - Epic 3: Dedup Detective
- Agent: `dedup-detective.md` (Tier 1 specialist for duplicate detection and resolution)
- Task: `find-duplicates.md` (exact and near-duplicate detection workflow)
- Task: `resolve-duplicates.md` (moves duplicates to quarantine, with dry-run and confirmation)
- Features:
  - Exact duplicates via SHA256 hash grouping (ultra-fast)
  - Near-duplicates via PHash/CNN similarity (imagededup, threshold configurable)
  - Resolution heuristics: resolution > quality > date
  - Mandatory dry-run preview before moving files
  - User confirmation required for all destructive operations
  - Rollback manifest (original_path, quarantine_path)
  - Space recovery reporting

### Changed
- `photo-chief.md` now marks `*dedup` as operational and routes it through concrete dedup task contracts
- `README.md` and epic artifacts now reflect Epic 3 as delivered

## [1.1.0] - 2026-03-13

### Added
- Agent: scanner (tier 0 diagnostic) - scan, inventory, quality-check contracts
- Task: scan-library.md - multi-source recursive scan and inventory generation
- Task: extract-metadata.md - EXIF/IPTC/XMP extraction with source-specific fallbacks
- Task: assess-quality.md - blur, exposure, corruption scoring contract
- Data: source-profiles.yaml - source-specific ingestion profiles for iPhone, DSLR, WhatsApp, Google Photos, Apple Photos, HD externo, screenshots

### Changed
- photo-chief delivery state now marks `*scan` as operational via the scanner agent

## [1.0.0] - 2026-03-13

### Added
- Initial squad structure: directories (agents/, tasks/, workflows/, data/, checklists/, templates/)
- config.yaml with squad metadata, pattern library, task standards, executor types, tool inventory
- README.md with activation, usage instructions, commands, dependencies
- ARCHITECTURE.md with pipeline diagram, agent architecture, data flow, batch phases
- CHANGELOG.md initialized
- Agent: photo-chief (orchestrator) - routing for 6 sub-agents, batch pipeline orchestration, progress tracking
- Task: update-photo-lab.md - safe update protocol with backup
- Task: delete-photo-lab.md - safe deletion with user confirmation
- PRD: docs/projects/photo-lab/prd.md (v1.2)
- Research: docs/research/2026-03-13-photo-lab-tools/
