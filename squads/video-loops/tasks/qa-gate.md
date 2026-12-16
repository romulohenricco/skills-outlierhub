# Task: QA Gate
# ID: VL-TP-008
# Executor: loop-chief
# Trigger: automatic after optimize-web

task:
  name: "QA Gate"
  status: ready
  responsible_executor: loop-chief
  execution_type: worker
  elicit: false
  output_persistence: transient_output

  description: |
    Validates the final artifacts (MP4, WebM, poster JPG) against the video
    quality checklist. Runs 10 automated checks via ffprobe and command-line
    tools. Issues a PASS or FAIL verdict with detailed reasons and a
    correction SOP for each failure.

  input:
    - "Optimized MP4 (output from T6)"
    - "Optimized WebM (output from T6)"
    - "Poster JPG (output from T6)"
    - "checklists/video-quality-gate.md — validation checklist"
    - "Local dependency: ffprobe (included with ffmpeg)"

  output:
    - "Verdict: PASS or FAIL"
    - "QA Report — outputs/video-loops/{business}/qa/{brief_id}-qa.yaml"

  steps:
    - id: "1"
      name: "Check 1: Seamless loop"
      action: |
        Verify that the first and last frame of the MP4 are identical (hash match)
        OR that crossfade was applied (recorded in T5).

        ```bash
        FIRST_HASH=$(ffmpeg -i input.mp4 -vf "select=eq(n\,0)" -vframes 1 -f image2pipe - 2>/dev/null | md5)
        LAST_FRAME=$(($(ffprobe -v error -count_frames -select_streams v:0 \
          -show_entries stream=nb_read_frames -of csv=p=0 input.mp4) - 1))
        LAST_HASH=$(ffmpeg -i input.mp4 -vf "select=eq(n\,$LAST_FRAME)" -vframes 1 -f image2pipe - 2>/dev/null | md5)
        ```

        PASS: hashes match OR crossfade confirmed in T5.
        FAIL: hashes differ and no crossfade applied.

    - id: "2"
      name: "Check 2: MP4 size"
      action: |
        ```bash
        MP4_SIZE=$(stat -f%z output.mp4)  # bytes
        ```

        PASS: < 2097152 bytes (2MB).
        FAIL: >= 2MB. SOP: re-encode with CRF 30 or reduce resolution.

    - id: "3"
      name: "Check 3: WebM size"
      action: |
        ```bash
        WEBM_SIZE=$(stat -f%z output.webm)  # bytes
        ```

        PASS: < 1572864 bytes (1.5MB).
        FAIL: >= 1.5MB. SOP: re-encode with CRF 38 or reduce resolution.

    - id: "4"
      name: "Check 4: Duration"
      action: |
        ```bash
        DURATION=$(ffprobe -v error -show_entries format=duration -of csv=p=0 output.mp4)
        ```

        PASS: >= 5.0 and <= 8.0 seconds.
        FAIL: outside range. SOP: re-generate video with adjusted duration_seconds.

    - id: "5"
      name: "Check 5: No audio"
      action: |
        ```bash
        AUDIO_STREAMS=$(ffprobe -v error -select_streams a -show_entries stream=codec_type -of csv=p=0 output.mp4 | wc -l)
        ```

        PASS: 0 audio streams.
        FAIL: audio present. SOP: re-encode with -an.

    - id: "6"
      name: "Check 6: Resolution"
      action: |
        ```bash
        HEIGHT=$(ffprobe -v error -select_streams v:0 -show_entries stream=height -of csv=p=0 output.mp4)
        ```

        PASS: 1080 or 720.
        FAIL: other resolution. SOP: re-encode with -vf "scale=-2:1080" or "scale=-2:720".

    - id: "7"
      name: "Check 7: FPS"
      action: |
        ```bash
        FPS=$(ffprobe -v error -select_streams v:0 -show_entries stream=r_frame_rate -of csv=p=0 output.mp4)
        ```

        PASS: 24/1 (24fps).
        FAIL: other value. SOP: re-encode with -r 24.

    - id: "8"
      name: "Check 8: Pixel format"
      action: |
        ```bash
        PIX_FMT=$(ffprobe -v error -select_streams v:0 -show_entries stream=pix_fmt -of csv=p=0 output.mp4)
        ```

        PASS: yuv420p.
        FAIL: other format. SOP: re-encode with -pix_fmt yuv420p.

    - id: "9"
      name: "Check 9: Faststart (MP4)"
      action: |
        ```bash
        # Verify that moov atom appears before mdat
        ffprobe -v trace output.mp4 2>&1 | grep -E "moov|mdat" | head -2
        ```

        PASS: moov appears before mdat.
        FAIL: mdat before moov. SOP: re-encode with -movflags +faststart.

    - id: "10"
      name: "Check 10: Poster JPG exists"
      action: |
        Verify that the poster JPG file exists and has size > 0:

        ```bash
        test -s output-poster.jpg && echo "PASS" || echo "FAIL"
        ```

        PASS: file exists and is not empty.
        FAIL: file missing or empty. SOP: run generate-poster.sh.

    - id: "11"
      name: "Issue verdict"
      action: |
        Consolidate results from all 10 checks:

        - PASS: all 10 checks approved
        - FAIL: 1+ checks failed

        Generate YAML report:

        ```yaml
        qa_report:
          brief_id: "{brief_id}"
          verdict: "PASS"  # or "FAIL"
          timestamp: "{ISO_timestamp}"
          checks:
            seamless_loop: { status: "PASS", detail: "hash match" }
            mp4_size: { status: "PASS", detail: "1.2MB" }
            webm_size: { status: "PASS", detail: "0.9MB" }
            duration: { status: "PASS", detail: "5.4s" }
            no_audio: { status: "PASS", detail: "0 audio streams" }
            resolution: { status: "PASS", detail: "1080p" }
            fps: { status: "PASS", detail: "24fps" }
            pixel_format: { status: "PASS", detail: "yuv420p" }
            faststart: { status: "PASS", detail: "moov before mdat" }
            poster_exists: { status: "PASS", detail: "142KB" }
          failures: []
          sop_corrections: []
        ```

        If FAIL, include for each failure:
        ```yaml
        failures:
          - check: "mp4_size"
            detail: "2.3MB (limit: 2MB)"
            sop: "Re-encode with CRF 30: ffmpeg -y -i input.mp4 -an -c:v libx264 -crf 30 -preset veryslow -movflags +faststart output.mp4"
        ```

  acceptance_criteria:
    - id: AC1
      description: "10 checks executed automatically via ffprobe/shell commands"
    - id: AC2
      description: "PASS verdict issued only if all 10 checks approved"
    - id: AC3
      description: "FAIL verdict includes list of failures with correction SOP"
    - id: AC4
      description: "YAML report saved to outputs/video-loops/{business}/qa/"
    - id: AC5
      description: "No check ignored or skipped"

  veto_conditions:
    - "Input files (MP4, WebM, poster) not found"
    - "ffprobe not available"

  error_handling:
    - trigger: "ffprobe fails to read file"
      recovery: "Mark file as corrupted, automatic FAIL verdict"
    - trigger: "MP4 file exists but WebM does not"
      recovery: "Mark webm_size check as FAIL, continue remaining checks"
    - trigger: "Poster not found"
      recovery: "Mark poster_exists check as FAIL with SOP to generate"

  dependencies:
    upstream:
      - "optimize-web (T6) — MP4 + WebM + poster"
    downstream: []

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
_Last Updated: 2026-03-23_
_Compliant: Yes_
