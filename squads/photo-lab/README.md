# Photo Lab Squad

## Overview

Squad operacional para gerenciamento completo de bibliotecas de fotos. Pipeline end-to-end que orquestra 34 ferramentas (MCPs, CLIs, Python libs) para processar milhares de fotos de multiplas fontes. Inclui backup, NSFW filter, OCR, reverse geocoding, semantic search e video thumbnails.

## Purpose

Organizar, classificar, deduplicar, restaurar e catalogar bibliotecas de fotos desorganizadas. Projetado para processar milhares de fotos de iPhone, DSLR, WhatsApp, Google Photos e HDs externos.

**Principio fundamental:** Classificacao de fotos REQUER visao computacional real -- cada foto e analisada individualmente. NUNCA por blocos numericos.

## When to Use This Squad

Use photo-lab quando voce quiser:

- Organizar milhares de fotos espalhadas em multiplas fontes
- Classificar fotos visualmente (por conteudo, nao por nome de arquivo)
- Eliminar duplicatas exatas e near-duplicates
- Restaurar e melhorar qualidade de fotos antigas (upscale, face restore, colorize)
- Catalogar com tags semanticos e reconhecimento facial
- Executar pipeline batch end-to-end com checkpoints

## Agent Topology

| Agent | Tier | Purpose |
|-------|------|---------|
| `photo-chief` | Orchestrator | Pipeline coordination, request routing, reporting |
| `scanner` | 0 (Diagnostic) | Scan, inventory, quality assessment |
| `dedup-detective` | 1 (Core) | Duplicate detection and resolution |
| `auto-tagger` | 1 (Core) | Visual classification and semantic tagging |
| `face-clusterer` | 1 (Core) | Face detection, clustering, naming |
| `restorer` | 1 (Core) | Upscale, face restore, colorize, denoise |
| `organizer` | 2 (Support) | Smart rename, folder organization, metadata enrichment |

## Tasks

### Squad Management
- `update-photo-lab.md` - Update squad
- `delete-photo-lab.md` - Remove squad

### Backup & Safety
- `backup-library.md` - Pre-operation backup via rclone to Google Drive/iCloud Drive

### Scan & Ingest
- `scan-library.md` - Multi-source recursive scan and inventory generation
- `extract-metadata.md` - EXIF/IPTC/XMP extraction contract with fallbacks
- `assess-quality.md` - Technical quality scoring (blur, exposure, corruption)
- `extract-video-thumbnails.md` - Video file detection + thumbnail extraction via ffmpeg

### Dedup
- `find-duplicates.md` - Exact + near-duplicate analysis with keeper recommendations
- `resolve-duplicates.md` - Moves duplicates to quarantine after confirmation, with rollback manifest

### Safety & Content Screening
- `detect-nsfw.md` - NSFW content detection via Marqo NSFW-384 (local, per-photo)

### Classify & Tag
- `classify-photos.md` - Per-photo visual classification contract with mode selection and confidence handling
- `tag-photos.md` - Vision LLM tagging contract with IPTC/XMP writeback via ExifTool
- `ocr-photos.md` - Text extraction from screenshots/documents via EasyOCR (80+ languages)

### Face Recognition
- `detect-faces.md` - Face detection contract with confidence threshold and 128-dimension embeddings
- `cluster-faces.md` - DBSCAN clustering contract with representative-photo selection
- `name-persons.md` - Human-in-the-loop naming contract that persists `face-map.json`

### Restoration
- `upscale-photos.md` - Real-ESRGAN contract with 2x/4x scaling, EXIF preservation, and cloud fallback
- `restore-faces.md` - CodeFormer/GFPGAN face restoration contract with configurable fidelity
- `colorize-photos.md` - DeOldify contract with B&W detection and anti-colorization veto
- `denoise-photos.md` - NLMeans/Bilateral denoise contract with EXIF preservation
- `batch-restore.md` - Composable restoration pipeline contract for upscale -> face restore -> colorize -> denoise

### Geocoding & Organization
- `geocode-photos.md` - Reverse geocoding GPS coords to city/country (offline, no API)
- `organize-library.md` - Classification-driven folder organization with manifest
- `rename-photos.md` - Smart rename with dry-run preview and rollback manifest
- `enrich-metadata.md` - IPTC/XMP tag writeback from classification and face data

### Search & Report
- `search-photos.md` - Multi-criteria photo search (text, person, date, category)
- `semantic-search.md` - Natural language photo search via CLIP embeddings + FAISS
- `generate-report.md` - Library statistics and pipeline summary report

### Workflows
- `batch-pipeline.yaml` - Full 10-phase end-to-end pipeline with checkpoints and resume (backup > scan > dedup > nsfw > classify > ocr > faces > restore > geocode > organize)

### Data
- `classification-categories.yaml` - Default + custom visual category catalog
- `tagging-prompts.yaml` - Optimized prompts for Vision LLM per category
- `dedup-config.yaml` - Duplicate detection thresholds and algorithms
- `source-profiles.yaml` - Source-specific ingestion profiles (iPhone, DSLR, WhatsApp, etc.)
- `organization-patterns.yaml` - Folder organization patterns
- `rename-patterns.yaml` - Smart rename patterns

## Squad Structure

```
squads/photo-lab/
├── agents/
│   ├── photo-chief.md          # Orchestrator
│   ├── scanner.md              # Tier 0 - Diagnostic
│   ├── dedup-detective.md      # Tier 1 - Core
│   ├── auto-tagger.md          # Tier 1 - Core
│   ├── face-clusterer.md       # Tier 1 - Core
│   ├── restorer.md             # Tier 1 - Core
│   └── organizer.md            # Tier 2 - Support
├── tasks/                      # 22 workflow tasks
├── workflows/                  # batch-pipeline.yaml
├── checklists/                 # batch-pipeline-checklist.md
├── data/                       # 6 data catalogs
├── config.yaml                 # Squad configuration
├── README.md                   # This file
├── CHANGELOG.md                # Version history
└── ARCHITECTURE.md             # Pipeline architecture
```

## Key Features

1. **Visual-First Classification** -- Every photo analyzed individually via CLIP + Vision LLM
2. **Multi-Source Support** -- iPhone HEIC, DSLR RAW, WhatsApp, Google Takeout, Apple Photos
3. **Non-Destructive** -- Originals NEVER overwritten. Dry-run mandatory before changes.
4. **Checkpoint Resume** -- Long pipelines resume from last checkpoint if interrupted
5. **Cloud Fallback** -- GPU-heavy tasks can use the Replicate API, after asking the user
6. **Pre-Backup** -- rclone copy to Google Drive/iCloud before destructive operations
7. **NSFW Safety** -- Automatic content screening via Marqo NSFW-384 (local, private)
8. **OCR Text Extraction** -- EasyOCR detects text in screenshots and documents (80+ languages)
9. **Reverse Geocoding** -- Offline GPS-to-location enrichment (no API calls)
10. **Semantic Search** -- Natural language photo search via CLIP + FAISS

## Getting Started

### 1. Activate the entry agent

```
squads/photo-lab/agents/photo-chief.md
```

Use the `photo-chief` entry agent in your current Mega Brain-compatible IDE/runtime.

### 2. Scan your library

```
*scan /path/to/photos
```

Scan, extract metadata, and assess quality via `photo-chief -> @scanner`.

### 3. Find duplicates safely

```
*dedup outputs/photo-lab/inventory.json
```

Detect and resolve duplicates via `photo-chief -> @dedup-detective` with dry-run-first safety rules.

### 4. Classify and tag visually

```
*classify outputs/photo-lab/inventory.json
```

Per-photo visual classification and semantic tagging via `photo-chief -> @auto-tagger`.

### 5. Detect and cluster faces

```
*faces outputs/photo-lab/inventory.json
```

Face detection, DBSCAN clustering, and human-in-the-loop naming via `photo-chief -> @face-clusterer`.

### 6. Restore damaged or old photos

```
*restore /path/to/photos
```

Upscale, face restore, colorize, and denoise via `photo-chief -> @restorer` with non-destructive output rules.

### 7. Organize and rename

```
*organize outputs/photo-lab/inventory.json
```

Classification-driven folder organization and smart rename via `photo-chief -> @organizer`.

### 8. Run full pipeline

```
*batch /path/to/photos
```

Full 6-phase pipeline (scan -> dedup -> classify -> faces -> restore -> organize) with checkpoint resume.

### 9. Generate report

```
*report outputs/photo-lab/inventory.json
```

Comprehensive library statistics and pipeline summary.

### Command Surface

All commands are operational through `photo-chief`.

| Command | Description |
|---------|-------------|
| `*backup` | Backup library to Google Drive/iCloud via rclone |
| `*scan` | Scan directories, extract metadata |
| `*dedup` | Find and resolve duplicates |
| `*nsfw` | Screen photos for NSFW content |
| `*classify` | Visually classify and tag photos |
| `*ocr` | Extract text from screenshots/documents |
| `*faces` | Detect, cluster, and name faces |
| `*restore` | Upscale, restore faces, colorize |
| `*geocode` | Add location names from GPS data |
| `*organize` | Smart rename and folder organization |
| `*batch` | Full 10-phase pipeline |
| `*search` | Search photos by text, person, date |
| `*semantic-search` | Natural language search via CLIP |
| `*video-thumbs` | Extract thumbnails from videos |
| `*report` | Generate library statistics |
| `*status` | Show current pipeline progress |
| `*help` | Show all commands |
| `*exit` | Exit Photo Lab |

## Dependencies

### System

```bash
brew install exiftool cmake jdupes
```

### Python

```bash
pip install Pillow pillow-heif open-clip-torch deepface imagededup realesrgan gfpgan replicate
pip install reverse_geocoder easyocr scenedetect clip-retrieval faiss-cpu scikit-image osxphotos transformers
```

### Optional

```bash
pip install fastdup          # Non-Commercial license
pip install rawpy             # RAW preview extraction
```

### CLI (new in v1.9.0)

```bash
brew install rclone ffmpeg tesseract
```

## Workspace Integration Governance

- **Integration level:** `none`
- **Rationale:** Squad operacional standalone. Processa fotos locais sem dependencia de workspace.
- **Read paths:** None
- **Write paths:** None

## Version History

- **v1.9.0** - Tool discovery: 22→34 tools, 6→10 pipeline phases, added backup, NSFW, OCR, geocode, video thumbnails, semantic search
- **v1.8.0** - Post-validation fixes: batch-pipeline migrated to workflow v1.1 schema, missing data files created
- **v1.7.0** - Epic 8 delivered batch-pipeline workflow, generate-report task, batch-pipeline-checklist
- **v1.6.0** - Epic 7 delivered organizer agent + organize-library, rename-photos, enrich-metadata tasks
- **v1.5.0** - Epic 6 delivered restorer + restoration pipeline contracts
- **v1.4.0** - Epic 5 delivered face-clusterer + face detection/clustering/naming contracts
- **v1.3.0** - Epic 4 delivered auto-tagger + classification/tagging contracts
- **v1.2.0** - Epic 3 delivered dedup-detective + duplicate safety contracts
- **v1.1.0** - Epic 2 delivered scanner + ingestion contracts
- **v1.0.0** - Initial squad creation from PRD v1.2 (7 agents, 22 tools)

---

_Version: 1.9.0_
_PRD: docs/projects/photo-lab/prd.md (v1.2)_
