# Photo Lab Squad - Architecture

## Pipeline Overview

Target architecture for the full squad after Epics 1-8.

```
FONTES                  PIPELINE                                    OUTPUT
iPhone ---+
DSLR -----+              +----------------+
WhatsApp--+---> INGEST -->|    DEDUP       |--> CLASSIFY --> FACES --> RESTORE --> ORGANIZE
GPhotos --+   exif-mcp   | SHA256 native  |   CLIP       deepface   ESRGAN     ExifTool
HD ext ---+   ExifTool   | imagededup     |   STAG(*)    DBSCAN     CodeFormer exiftool_mcp
Apple ----+   Pillow     | fastdup(**)    |   Vision LLM            Replicate  filesystem
                          +----------------+
                                                                        |
                            SQLite index (custom)                       v
                                                               ORGANIZED LIBRARY
                                                               + library.db (SQLite)
                                                               + face-clusters.json
                                                               + library-report.md

(*)  STAG: generic tags (objects/scenes), use as pre-filter before Vision LLM
(**) fastdup: Non-Commercial license, OK for personal use
```

## Agent Architecture

```
                    User Request
                         |
                         v
                  @photo-chief (Orchestrator)
                         |
    +--------+-----------+-----------+----------+---------+
    |        |           |           |          |         |
    v        v           v           v          v         v
@scanner  @dedup     @auto-tagger  @face    @restorer  @organizer
(Tier 0)  detective  (Tier 1)     clusterer (Tier 1)   (Tier 2)
          (Tier 1)                (Tier 1)
```

## Tier System

| Tier | Agent | Purpose | Tools |
|------|-------|---------|-------|
| Orchestrator | photo-chief | Route, coordinate pipeline, report | All (via delegation) |
| 0 (Diagnostic) | scanner | Scan, extract metadata, assess quality | exif-mcp, ExifTool, Pillow, pillow-heif |
| 1 (Core) | dedup-detective | Find and resolve duplicates | hashlib, imagededup, jdupes, fastdup |
| 1 (Core) | auto-tagger | Visual classification + semantic tagging | OpenCLIP, STAG, Vision LLM, ExifTool |
| 1 (Core) | face-clusterer | Face detection, clustering, naming | deepface, DBSCAN, face_recognition |
| 1 (Core) | restorer | Upscale, face restore, colorize, denoise | Real-ESRGAN, CodeFormer, GFPGAN, DeOldify, Replicate |
| 2 (Support) | organizer | Smart rename, folder org, metadata write | ExifTool, exiftool_mcp, filesystem |

## Data Flow

```
@scanner --> inventory.json
                |
                v
@dedup-detective --> dedup-report.json (groups, suggestions)
                |
                v
@auto-tagger --> classifications.json (category, tags, confidence, description)
                |
                +---> @face-clusterer --> face-clusters.json (person, photos, representative)
                |                              |
                v                              v
@restorer --> restored/ folder (NEVER overwrites originals)
                |
                v
@organizer --> organized/ folder + _manifest.json (old->new mapping, rollback)
                |
                v
@photo-chief --> library-report.md (stats, quality, coverage)
```

## Batch Pipeline Phases

| Phase | Agent | Input | Output | Checkpoint |
|-------|-------|-------|--------|------------|
| 1. Scan | @scanner | Source directories | inventory.json | Inventory completeness |
| 2. Dedup | @dedup-detective | inventory.json | dedup-report.json | Zero false positives |
| 3. Classify | @auto-tagger | Deduplicated photos | classifications.json | Per-photo visual verification |
| 4. Faces | @face-clusterer | Photos | face-clusters.json | Detection confidence > 0.8 |
| 5. Restore | @restorer | Photos needing restoration | restored/ folder | Output quality improvement |
| 6. Organize | @organizer | classifications + faces | Organized structure | All files placed, zero orphans |

## Safety Principles

1. **NEVER overwrite originals** - All outputs go to separate folders
2. **NEVER delete duplicates** - Move to quarantine after dry-run and confirmation
3. **NEVER classify without seeing** - Each photo MUST be visually analyzed individually
4. **Manifest for rollback** - Every rename/move operation logged for reversal
5. **Checkpoint resume** - Long pipelines can resume from last checkpoint
