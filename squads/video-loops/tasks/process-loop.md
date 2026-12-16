# Task: Process Loop
# ID: VL-TP-005
# Executor: loop-processor
# Trigger: automatic after generate-video

task:
  name: "Process Loop"
  status: ready
  responsible_executor: loop-processor
  execution_type: worker
  elicit: false
  output_persistence: transient_output

  description: |
    Processes the raw video to ensure a seamless loop. Compares the hash of the first
    and last frame: if identical, the video is already a perfect loop (skip crossfade).
    If different, applies crossfade via ffmpeg to smooth the transition.
    Runs scripts/loop-process.sh.

  input:
    - "Raw MP4 video (output from T4)"
    - "scripts/loop-process.sh — processing script"
    - "Local dependency: ffmpeg 5.0+"

  output:
    - "MP4 video with seamless loop — outputs/video-loops/{business}/processed/{brief_id}-loop.mp4"

  steps:
    - id: "1"
      name: "Extract first and last frame"
      action: |
        Use ffmpeg to extract the first and last frame of the video:

        ```bash
        # First frame
        ffmpeg -i input.mp4 -vf "select=eq(n\,0)" -vframes 1 -f image2pipe - | md5

        # Count total frames
        LAST_FRAME=$(($(ffprobe -v error -count_frames -select_streams v:0 \
          -show_entries stream=nb_read_frames -of csv=p=0 input.mp4) - 1))

        # Last frame
        ffmpeg -i input.mp4 -vf "select=eq(n\,$LAST_FRAME)" -vframes 1 -f image2pipe - | md5
        ```

    - id: "2"
      name: "Compare frame hashes"
      action: |
        Compare FIRST_HASH with LAST_HASH:

        - If EQUAL: perfect loop detected. Copy video without modification.
          ```bash
          echo "Identical frames. Perfect loop detected."
          cp input.mp4 output-loop.mp4
          ```

        - If DIFFERENT: crossfade needed. Go to Step 3.

    - id: "3"
      name: "Apply crossfade (if needed)"
      action: |
        Run crossfade via ffmpeg:

        ```bash
        FADE=0.5  # crossfade duration in seconds
        DURATION=$(ffprobe -v error -show_entries format=duration -of csv=p=0 input.mp4)

        ffmpeg -y -i input.mp4 -filter_complex "
          [0]split[body][pre];
          [pre]trim=duration=${FADE},format=yuva420p,fade=d=${FADE}:alpha=1,setpts=PTS+(${DURATION}-${FADE})/TB[jt];
          [body]trim=${FADE},setpts=PTS-STARTPTS[main];
          [main][jt]overlay
        " -c:v libx264 -preset slow -crf 23 output-loop.mp4
        ```

        FADE adjustment by context:
        - Video with first-last-frame and micro-jump: 0.3s
        - Video WITHOUT first-last-frame (Wan 2.5 fallback): 0.5-1.0s

    - id: "4"
      name: "Validate processed loop"
      action: |
        1. Verify that the output file exists and is not empty
        2. ffprobe confirms duration > 0
        3. Log result: "perfect loop (skip)" or "crossfade applied ({FADE}s)"

  acceptance_criteria:
    - id: AC1
      description: "First and last frame hashes compared correctly"
    - id: AC2
      description: "If hashes match: video copied without modification"
    - id: AC3
      description: "If hashes differ: crossfade applied with ffmpeg"
    - id: AC4
      description: "Output video is valid (ffprobe confirms duration > 0)"
    - id: AC5
      description: "Script scripts/loop-process.sh executed successfully"

  veto_conditions:
    - "ffmpeg not installed or version < 5.0"
    - "Input video corrupted (ffprobe fails)"
    - "Crossfade results in video with duration < 3s"

  error_handling:
    - trigger: "ffmpeg not found"
      recovery: "HALT with message: 'Install ffmpeg 5.0+: brew install ffmpeg'"
    - trigger: "Input video empty or corrupted"
      recovery: "Request re-generation (go back to T4)"
    - trigger: "Crossfade fails (invalid complex filter)"
      recovery: "Try simple crossfade with fade=0.3s. If it fails, copy without crossfade and log warning"

  dependencies:
    upstream:
      - "generate-video (T4) — raw MP4 video"
    downstream:
      - "optimize-web (T6) — consumes video with seamless loop"

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
_Last Updated: 2026-03-23_
_Compliant: Yes_
