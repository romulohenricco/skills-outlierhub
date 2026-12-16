# Video Loops Squad - Architecture

## Pipeline Overview

```
                         VIDEO LOOPS PIPELINE
  ============================================================

  [BRIEFING]     [PROMPT DESIGN]     [IMAGE GEN]     [VIDEO GEN]     [POST-PROCESS]
  ==========     ==============     ===========     ===========     ==============

  +--------+     +-------------+     +----------+     +----------+     +-------------+
  | INTAKE |---->| DESIGN      |---->| GENERATE |---->| GENERATE |---->| PROCESS     |
  | BRIEF  |     | PROMPT      |     | IMAGE    |     | VIDEO    |     | LOOP        |
  +--------+     +-------------+     +----------+     +----------+     +------+------+
  loop-chief     loop-designer       loop-generator   loop-generator          |
                                                                              v
  brief.yaml     image-prompt.txt    base-image.png   raw-video.mp4   +------+------+
                 video-prompt.txt                                      | OPTIMIZE    |
                                                                       | WEB         |
                                                                       +------+------+
                                                                              |
                                                                              v
                                                                       +------+------+
                                                                       | QA GATE     |
                                                                       +------+------+
                                                                       loop-chief
                                                                              |
                                                                              v
                                                                       loop-final.mp4
                                                                       loop-final.webm
                                                                       poster.jpg
                                                                       qa-report.json
```

## Component Map

### Agents (4)

```
+------------------+     +------------------+
| loop-chief       |     | loop-designer    |
| (Tier 0)         |     | (Tier 1)         |
|                  |     |                  |
| - Intake brief   |     | - SCDS prompts   |
| - Tier routing   |     | - Camera instr.  |
| - QA gate        |     | - Negative prompt|
| - Batch orchestr.|     | - Style matching |
+------------------+     +------------------+

+------------------+     +------------------+
| loop-generator   |     | loop-processor   |
| (Tier 1)         |     | (Tier 1)         |
|                  |     |                  |
| - Gemini image   |     | - ffmpeg process |
| - fal.ai calls   |     | - Seamless check |
| - First-last-frm |     | - Web optimize   |
| - Tier execution |     | - Poster extract |
+------------------+     +------------------+
```

### Tasks (8)

```
T1: intake-brief.md      -> loop-chief      [elicit=true]
T2: design-prompt.md     -> loop-designer   [elicit=false]
T3: generate-image.md    -> loop-generator  [elicit=false]
T4: generate-video.md    -> loop-generator  [elicit=false]
T5: process-loop.md      -> loop-processor  [elicit=false]
T6: optimize-web.md      -> loop-processor  [elicit=false]
T7: batch-generate.md    -> loop-chief      [elicit=true]
T8: qa-gate.md           -> loop-chief      [elicit=false]
```

### Data Flow

```
brief.yaml
    |
    v
+---+---+
| SCDS  |----> image-prompt.txt ----> Gemini API ----> base-image.png
| Engine|                                                    |
+---+---+                                                    |
    |                                                        v
    +---------> video-prompt.txt ----> fal.ai API ----> raw-video.mp4
                                       (+ base-image          |
                                        as first &            |
                                        last frame)           v
                                                     +--------+--------+
                                                     | ffmpeg pipeline  |
                                                     |                 |
                                                     | 1. Hash check   |
                                                     | 2. Crossfade?   |
                                                     | 3. H.264 encode |
                                                     | 4. VP9 encode   |
                                                     | 5. Remove audio |
                                                     | 6. Faststart    |
                                                     | 7. Poster JPG   |
                                                     +--------+--------+
                                                              |
                                                              v
                                                     loop-final.mp4
                                                     loop-final.webm
                                                     poster.jpg
```

## Tier Routing

```
page_type -----> tier-config.yaml -----> selected model

hero      -----> premium           -----> Veo 3.1 (fal.ai)
landing   -----> premium           -----> Veo 3.1 (fal.ai)
section   -----> standard          -----> Kling O1 (fal.ai)
feature   -----> standard          -----> Kling O1 (fal.ai)
internal  -----> budget            -----> Kling 2.5 Turbo Pro (fal.ai)
blog      -----> budget            -----> Kling 2.5 Turbo Pro (fal.ai)
footer    -----> budget            -----> Kling 2.5 Turbo Pro (fal.ai)
error     -----> fallback          -----> Wan 2.5 (fal.ai) + crossfade
```

## First-Last-Frame Technique

```
+-------+     +-------+     +-------+     +-------+
| Frame |     | Frame |     | Frame |     | Frame |
|   1   | --> |   2   | --> |  ...  | --> |   N   |
| (img) |     |       |     |       |     | (img) |
+-------+     +-------+     +-------+     +-------+
    ^                                         |
    |            SEAMLESS LOOP                |
    +-----------------------------------------+

Frame 1 = Frame N = base-image.png

Models with native support:
- Veo 3.1: last_frame_url = base-image.png
- Kling O1: end_image_url = base-image.png
- Kling 2.5 Turbo Pro: tail_image_url = base-image.png

Fallback (Wan 2.5):
- No native first-last-frame support
- ffmpeg crossfade of 0.5s between last and first frame
```

## Batch Pipeline

```
+---------------+
| batch-manifest|
| .yaml         |
+-------+-------+
        |
        v
+-------+-------+
| FOR EACH      |
| scene IN list |
+-------+-------+
        |
        v
+-------+-------+     +-------+-------+
| single-loop   | --> | single-loop   | --> ...
| (scene 1)     |     | (scene 2)     |
+-------+-------+     +-------+-------+
        |                      |
        v                      v
+-------+-------+     +-------+-------+
| qa-report 1   |     | qa-report 2   |
+-------+-------+     +-------+-------+
        |                      |
        +----------+-----------+
                   |
                   v
          +--------+--------+
          | batch-report     |
          | .yaml            |
          | (consolidated)   |
          +-----------------+
```

## External Dependencies

| Dependency | Type | Used By |
|------------|------|---------|
| Gemini API (gemini-2.5-flash-image) | Remote API | loop-generator (base image) |
| fal.ai (Veo/Kling/Wan) | Remote API | loop-generator (video) |
| ffmpeg | Local CLI | loop-processor (encode, crossfade) |
| ffprobe | Local CLI | loop-processor (inspection, QA) |

## Filesystem

```
squads/video-loops/
  config.yaml
  README.md
  CHANGELOG.md
  ARCHITECTURE.md
  agents/
    loop-chief.md
    loop-designer.md
    loop-generator.md
    loop-processor.md
  tasks/
    intake-brief.md
    design-prompt.md
    generate-image.md
    generate-video.md
    process-loop.md
    optimize-web.md
    batch-generate.md
    qa-gate.md
  workflows/
    single-loop.yaml
    batch-loops.yaml
  checklists/
    brief-completeness.md
    video-quality-gate.md
    prompt-quality.md
  templates/
    loop-brief-tmpl.yaml
    loop-output-tmpl.yaml
  data/
    prompt-templates.yaml
    tier-config.yaml
    connections.yaml
  scripts/
    loop-process.sh
    web-optimize.sh
    generate-poster.sh
```
