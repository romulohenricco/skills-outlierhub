# Task: Optimize Web
# ID: VL-TP-006
# Executor: loop-processor
# Trigger: automatic after process-loop

task:
  name: "Optimize Web"
  status: ready
  responsible_executor: loop-processor
  execution_type: worker
  elicit: false
  output_persistence: transient_output

  description: |
    Optimizes the video loop for use as a website background. Generates three artifacts:
    MP4 (H.264, <2MB), WebM (VP9, <1.5MB) and poster JPG (fallback for mobile/prefers-reduced-motion).
    Removes audio, applies faststart, converts to yuv420p, limits to 24fps.
    Runs scripts/web-optimize.sh and scripts/generate-poster.sh.

  input:
    - "MP4 video with seamless loop (output from T5)"
    - "scripts/web-optimize.sh — optimization script"
    - "scripts/generate-poster.sh — poster generation script"
    - "Local dependency: ffmpeg 5.0+"

  output:
    - "Optimized MP4 (<2MB) — outputs/video-loops/{business}/final/{brief_id}.mp4"
    - "Optimized WebM (<1.5MB) — outputs/video-loops/{business}/final/{brief_id}.webm"
    - "Poster JPG — outputs/video-loops/{business}/final/{brief_id}-poster.jpg"

  steps:
    - id: "1"
      name: "Generate optimized MP4 (H.264)"
      action: |
        Run web-optimize.sh for H.264:

        ```bash
        ffmpeg -y -i input-loop.mp4 \
          -an \
          -c:v libx264 \
          -preset veryslow \
          -crf 28 \
          -profile:v main \
          -pix_fmt yuv420p \
          -movflags +faststart \
          -vf "scale=-2:${RESOLUTION}" \
          -r 24 \
          output.mp4
        ```

        Parameters:
        - -an: removes audio
        - preset veryslow: best compression
        - crf 28: quality/size balanced
        - profile main: mobile compatibility
        - yuv420p: universal compatibility
        - faststart: progressive streaming
        - 24fps: cinematic standard
        - Resolution: 1080p (premium) or 720p (standard/budget)

    - id: "2"
      name: "Generate optimized WebM (VP9)"
      action: |
        Run web-optimize.sh for VP9:

        ```bash
        ffmpeg -y -i input-loop.mp4 \
          -an \
          -c:v libvpx-vp9 \
          -crf 35 \
          -b:v 0 \
          -pix_fmt yuv420p \
          -vf "scale=-2:${RESOLUTION}" \
          -r 24 \
          -row-mt 1 \
          output.webm
        ```

        VP9 generally produces files 20-30% smaller than H.264 with similar quality.

    - id: "3"
      name: "Generate poster JPG"
      action: |
        Run generate-poster.sh:

        ```bash
        ffmpeg -y -i input-loop.mp4 \
          -vf "select=eq(n\,0)" \
          -vframes 1 \
          -q:v 2 \
          output-poster.jpg
        ```

        The poster is the first frame of the video, used as:
        - Fallback for browsers without autoplay
        - Background for users with prefers-reduced-motion
        - Placeholder during video loading

    - id: "4"
      name: "Validate file sizes"
      action: |
        Check size limits:

        1. MP4 < 2MB (2048 KB)
           - If exceeded: lower CRF to 30 and re-encode
           - If still exceeded: reduce resolution to 720p
        2. WebM < 1.5MB (1536 KB)
           - If exceeded: increase CRF to 38 and re-encode
           - If still exceeded: reduce resolution to 720p
        3. Poster JPG exists and has size > 0

        Log final sizes:
        ```
        MP4: {size}KB | WebM: {size}KB | Poster: {size}KB
        ```

    - id: "5"
      name: "Validate technical specifications"
      action: |
        Use ffprobe to confirm:

        1. No audio track (stream count == 1, type video)
        2. FPS == 24
        3. Pixel format == yuv420p
        4. Resolution == 1080p or 720p
        5. Duration between 5-8 seconds
        6. MP4: moov atom at the beginning (faststart)

  acceptance_criteria:
    - id: AC1
      description: "MP4 generated with size < 2MB"
    - id: AC2
      description: "WebM generated with size < 1.5MB"
    - id: AC3
      description: "Poster JPG generated from the first frame"
    - id: AC4
      description: "No audio in either video"
    - id: AC5
      description: "24fps, yuv420p, resolution 1080p or 720p"
    - id: AC6
      description: "MP4 with faststart enabled"
    - id: AC7
      description: "Duration between 5-8 seconds"

  veto_conditions:
    - "MP4 > 2MB after all compression attempts"
    - "WebM > 1.5MB after all compression attempts"
    - "Audio present in final video"
    - "Poster JPG not generated"

  error_handling:
    - trigger: "MP4 exceeds 2MB with CRF 28"
      recovery: "Re-encode with CRF 30. If still exceeded, reduce to 720p"
    - trigger: "WebM exceeds 1.5MB with CRF 35"
      recovery: "Re-encode with CRF 38. If still exceeded, reduce to 720p"
    - trigger: "ffmpeg fails on VP9 encoding"
      recovery: "Try without -row-mt 1. If it persists, generate MP4 only and log warning"
    - trigger: "Input video too short (< 4s)"
      recovery: "Log warning. Not a blocking error, but QA gate may reject"

  dependencies:
    upstream:
      - "process-loop (T5) — video with seamless loop"
    downstream:
      - "qa-gate (T8) — consumes MP4 + WebM + poster for validation"

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
_Last Updated: 2026-03-23_
_Compliant: Yes_
