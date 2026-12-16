# Extract Video Thumbnails

**Task ID:** `extract-video-thumbnails`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.0
**Last Updated:** 2026-03-13

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Extract Video Thumbnails |
| **status** | `pending` |
| **responsible_executor** | @scanner |
| **execution_type** | `Worker` |
| **input** | source path(s) from scan, video extensions (.mp4, .mov, .avi, .mkv, .3gp) |
| **output** | video-inventory.json (per-video metadata + thumbnail_path), thumbnails/ folder |
| **action_items** | 6 steps |
| **acceptance_criteria** | 7 criteria |

## Overview

Detect video files mixed in photo libraries and extract representative thumbnails using
ffmpeg/ffprobe. Videos are inventoried alongside photos with full metadata (duration,
resolution, codec). Thumbnails enable visual browsing of video content. Originals are
never modified.

## Input

- **source_paths** (path[])
  - Description: One or more source directories to scan for video files.
  - Required: Yes
- **video_extensions** (string[])
  - Description: File extensions to identify as video files.
  - Required: No
  - Default: `[".mp4", ".mov", ".avi", ".mkv", ".3gp"]`
- **thumbnail_output_dir** (path)
  - Description: Directory to write extracted thumbnails.
  - Required: No
  - Default: `thumbnails/` (relative to output directory)
- **keyframe_extraction** (boolean)
  - Description: If true, extract additional keyframes via PySceneDetect.
  - Required: No
  - Default: `false`

## Output

- **video-inventory.json**
  - Description: Per-video metadata including filepath, duration, resolution, codec, and thumbnail path.
- **thumbnails/**
  - Description: Folder containing extracted thumbnail images (one per video, JPEG format).
- **video-summary**
  - Description: Aggregate stats: video count, total duration, format distribution.

## Video Inventory Schema

```json
{
  "filepath": "/path/to/video.mp4",
  "duration_seconds": 145.3,
  "resolution": "1920x1080",
  "codec": "h264",
  "format": "mp4",
  "file_size_bytes": 52428800,
  "thumbnail_path": "thumbnails/video_thumb_001.jpg",
  "keyframes": [],
  "timestamp": "2026-03-13T14:30:00Z"
}
```

## Action Items

### Step 1: Scan for Video Files

- [ ] Walk source paths recursively looking for files matching video extensions
- [ ] Filter by extension: .mp4, .mov, .avi, .mkv, .3gp (or custom list)
- [ ] Report total video files found across all source paths
- [ ] Report total size of video files

### Step 2: Extract Metadata via ffprobe

- [ ] Verify ffprobe is installed and accessible in PATH
- [ ] **FOR EACH video file:**
  - Run `ffprobe -v quiet -print_format json -show_format -show_streams` on the file
  - Extract: duration, resolution (width x height), video codec, container format, file size
  - Report progress: "Probing... {current}/{total} ({pct}%)"
- [ ] Log any files that ffprobe cannot read (corrupted or unsupported)

### Step 3: Extract Thumbnail at 25% Mark via ffmpeg

- [ ] Verify ffmpeg is installed and accessible in PATH
- [ ] Create thumbnail output directory if it does not exist
- [ ] **FOR EACH video file:**
  - Calculate 25% timestamp from duration
  - Run `ffmpeg -ss {timestamp} -i {filepath} -vframes 1 -q:v 2 {thumbnail_path}`
  - Generate thumbnail filename: `{video_name}_thumb.jpg`
  - Record thumbnail_path in video inventory entry
  - Report progress: "Extracting thumbnails... {current}/{total} ({pct}%)"

### Step 4: Optional Keyframe Extraction via PySceneDetect

- [ ] If keyframe_extraction is enabled, verify PySceneDetect is installed
- [ ] **FOR EACH video file (if enabled):**
  - Run scene detection to identify keyframe timestamps
  - Extract keyframe images at detected scene changes
  - Record keyframe paths in video inventory entry
- [ ] If keyframe_extraction is disabled, skip this step entirely

### Step 5: Write video-inventory.json

- [ ] Write all video metadata and thumbnail paths to video-inventory.json
- [ ] Ensure each entry follows the video inventory schema
- [ ] Include metadata header: total_videos, timestamp, source_paths
- [ ] Validate output file is valid JSON before finalizing

### Step 6: Generate Video Summary

- [ ] Report total video count and total duration (formatted as HH:MM:SS)
- [ ] Report format distribution (count per container format)
- [ ] Report resolution distribution (count per resolution)
- [ ] Report codec distribution (count per codec)
- [ ] Report total video size vs total library size
- [ ] Display summary table to user

## Error Handling

| Condition | Response |
|-----------|----------|
| Source path not found | Fail fast with clear error listing missing paths |
| ffmpeg not installed | Fail fast with installation instructions |
| ffprobe not installed | Fail fast with installation instructions |
| No video files found | Report zero videos, exit gracefully |
| Corrupted video file | Log warning, skip file, continue to next |
| ffmpeg thumbnail extraction fails | Log error, record null thumbnail_path, continue |
| PySceneDetect not installed (keyframes enabled) | Warn user, skip keyframe extraction, continue with thumbnails only |
| Disk full during thumbnail write | Fail fast with disk space error |
| Permission denied on output directory | Fail fast with permissions error details |

## Acceptance Criteria

- [ ] **AC-1:** video-inventory.json produced with metadata for each video file
- [ ] **AC-2:** Thumbnail extracted for each video at 25% duration mark
- [ ] **AC-3:** ffprobe metadata includes duration, resolution, codec, format
- [ ] **AC-4:** Individual video failures do not halt the full extraction pass
- [ ] **AC-5:** Original video files are never modified
- [ ] **AC-6:** Video summary reports count, total duration, format distribution
- [ ] **AC-7:** Optional keyframe extraction available via PySceneDetect

## Handoff

| Attribute | Value |
|-----------|-------|
| **Upstream** | `@scanner -> *scan (video files discovered alongside photos)` |
| **Primary Executor** | `@scanner` |
| **Downstream Consumers** | `@auto-tagger -> *classify (thumbnails enable visual classification of video content)`, `@organizer -> *organize (video metadata used for folder organization)`, `@photo-chief (video inventory enables library-wide media management)` |

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
