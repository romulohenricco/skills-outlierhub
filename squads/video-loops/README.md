# Video Loops Squad

Operational squad for autonomous generation of seamless video background loops using AI.

## When to Use

- Need video backgrounds in loop for websites
- Hero sections, landing pages, feature sections, footers
- Subtle backgrounds with particles, water, smoke, nebulas, cityscapes
- Batch of multiple loops with different styles

## Pipeline

```
Briefing -> Prompt Design -> Image Gen (Gemini) -> Video Gen (fal.ai) -> Loop Process (ffmpeg) -> Web Optimize -> QA Gate
```

## Agents

| Agent | Role |
|-------|------|
| loop-chief | Orchestrator: intake, tier routing, QA gate, batch |
| loop-designer | Prompt engineering: SCDS image + animation prompt |
| loop-generator | API execution: Gemini (image) + fal.ai (video) |
| loop-processor | Post-processing: seamless check, crossfade, web optimize |

## Tier System

| Tier | Model | Cost/5s | When to Use |
|------|-------|---------|-------------|
| Premium | Veo 3.1 | $1.00 ($1.60 for the 8s clip used here) | Hero sections, landing pages |
| Standard | Kling O1 | $0.56 | Sections, features (default) |
| Budget | Kling 2.5 Turbo Pro | $0.35 | Subtle backgrounds, internal pages |
| Fallback | Wan 2.5 + crossfade | $0.50 | When others fail |

All four run on fal.ai. Veo 3.1 only makes clips of 4s, 6s or 8s. Models, parameters and prices were read on the model pages on
2026-12-16; they change, so check them before a large batch. The exact IDs are in `data/tier-config.yaml`.

## Commands

| Command | Description |
|---------|-------------|
| `*generate` | Generate 1 video loop (single-loop pipeline) |
| `*batch` | Generate multiple loops (batch pipeline) |
| `*qa` | Run QA gate on existing video |

## Workflows

| Workflow | Phases | Description |
|----------|--------|-------------|
| `single-loop.yaml` | 5 | Full pipeline for 1 video |
| `batch-loops.yaml` | 3 | Pipeline for multiple videos |

## Tasks

| Task | Agent | Description |
|------|-------|-------------|
| `intake-brief.md` | loop-chief | Collects style, mood, colors, usage, tier |
| `design-prompt.md` | loop-designer | Generates SCDS + animation prompts |
| `generate-image.md` | loop-generator | Base 16:9 image via Gemini |
| `generate-video.md` | loop-generator | First-last-frame video via tier |
| `process-loop.md` | loop-processor | Verifies seamless, crossfade |
| `optimize-web.md` | loop-processor | MP4+WebM, compress, faststart |
| `batch-generate.md` | loop-chief | Orchestrates multiple loops |
| `qa-gate.md` | loop-chief | Validates final quality |

## Scripts

| Script | Function |
|--------|----------|
| `loop-process.sh` | Hash comparison first/last frame + crossfade ffmpeg |
| `web-optimize.sh` | H.264+VP9, remove audio, compress <2MB, faststart |
| `generate-poster.sh` | Extracts frame 0 as JPG for poster |

## Setup

### Required API Keys

| Variable | Service | Used For |
|----------|---------|----------|
| `GEMINI_API_KEY` | Google AI Studio | Base image generation (gemini-2.5-flash-image) |
| `FAL_KEY` | fal.ai | Video generation (Veo 3.1, Kling O1, Kling 2.5 Turbo Pro, Wan 2.5) |

### Local Dependencies

- **ffmpeg** with libx264 and libvpx-vp9 support
- **ffprobe** for metadata inspection

### Verify Setup

```bash
# Confirm ffmpeg
ffmpeg -version | head -1

# Confirm codecs
ffmpeg -codecs 2>/dev/null | grep -E "libx264|libvpx"

# Confirm API keys
echo "GEMINI_API_KEY: ${GEMINI_API_KEY:+SET}"
echo "FAL_KEY: ${FAL_KEY:+SET}"
```

## Usage Examples

### Generate 1 loop for hero section

```
@loop-chief *generate
> Style: particles
> Mood: futuristic
> Colors: #0A0F1C, #00D4FF, #7B2FFF
> Usage type: hero
> Tier: premium
```

### Batch of 3 loops for landing page

```
@loop-chief *batch
> Scene 1: particles, hero, premium
> Scene 2: abstract, section, standard
> Scene 3: smoke, footer, budget
```

### QA on existing video

```
@loop-chief *qa outputs/video-loops/loop-001.mp4
```

## Output Structure

```
outputs/video-loops/
  loop-{timestamp}/
    brief.yaml
    base-image.png
    raw-video.mp4
    loop-final.mp4
    loop-final.webm
    poster.jpg
    qa-report.json
    output.yaml
```

## Core Technique: First-Last-Frame

Same image as both first AND last frame forces the video to loop seamlessly.
Natively supported by Veo 3.1 (`last_frame_url`), Kling O1 (`end_image_url`)
and Kling 2.5 Turbo Pro (`tail_image_url`). Fallback uses ffmpeg crossfade of 0.5s.
