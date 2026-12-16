# Task: Generate Video
# ID: VL-TP-004
# Executor: loop-generator
# Trigger: automatic after generate-image

task:
  name: "Generate Video"
  status: ready
  responsible_executor: loop-generator
  execution_type: worker
  elicit: false
  output_persistence: transient_output

  description: |
    Generates the raw video loop using the first-last-frame technique (same image as
    first and last frame). The model is automatically selected by the tier
    defined in the brief (premium=Veo 3.1, standard=Kling O1, budget=Kling 2.5 Turbo Pro,
    fallback=Wan 2.5). Includes retry with fallback tier on error.

  input:
    - "Base PNG image (output from T3)"
    - "SCDS video prompt (output from T2)"
    - "Tier from brief (output from T1)"
    - "data/tier-config.yaml — model configuration per tier"
    - "data/connections.yaml — API endpoints and parameters"
    - "Env var: FAL_KEY"

  output:
    - "Raw MP4 video — saved to outputs/video-loops/{business}/raw/{brief_id}-raw.mp4"

  steps:
    - id: "1"
      name: "Resolve tier and model"
      action: |
        Read tier from brief and map to model via tier-config.yaml:

        | Tier | Model | Provider | Auth |
        |------|--------|----------|------|
        | premium | fal-ai/veo3.1/first-last-frame-to-video | fal | FAL_KEY |
        | standard | fal-ai/kling-video/o1/image-to-video | fal | FAL_KEY |
        | budget | fal-ai/kling-video/v2.5-turbo/pro/image-to-video | fal | FAL_KEY |
        | fallback | fal-ai/wan-25-preview/image-to-video | fal | FAL_KEY |

    - id: "2"
      name: "Generate video — PREMIUM tier (Veo 3.1)"
      action: |
        If tier == premium:

        ```python
        import fal_client

        result = fal_client.subscribe(
            "fal-ai/veo3.1/first-last-frame-to-video",
            arguments={
                "prompt": video_prompt,
                "first_frame_url": image_public_url,
                "last_frame_url": image_public_url,  # SAME = loop
                "duration": "8s",
                "aspect_ratio": "16:9",
                "resolution": "1080p",
                "generate_audio": False
            }
        )

        video_url = result["video"]["url"]
        ```

        Loop method: last_frame_url receives the SAME URL as first_frame_url.
        Cost: $0.20 per second without audio ($1.60 for 8s). `duration` accepts 4s, 6s or 8s. With audio it doubles, and the loop plays muted anyway.

    - id: "3"
      name: "Generate video — STANDARD tier (Kling O1)"
      action: |
        If tier == standard:

        ```python
        import fal_client

        result = fal_client.subscribe(
            "fal-ai/kling-video/o1/image-to-video",
            arguments={
                "prompt": video_prompt,
                "start_image_url": image_public_url,
                "end_image_url": image_public_url,  # SAME = loop
                "duration": "5"
            }
        )

        video_url = result["video"]["url"]
        ```

        Loop method: end_image_url receives the SAME URL as start_image_url.
        The aspect ratio comes from the base image. Cost: $0.56/5s.

    - id: "4"
      name: "Generate video — BUDGET tier (Kling 2.5 Turbo Pro)"
      action: |
        If tier == budget:

        ```python
        import fal_client

        result = fal_client.subscribe(
            "fal-ai/kling-video/v2.5-turbo/pro/image-to-video",
            arguments={
                "prompt": video_prompt,
                "image_url": image_public_url,
                "tail_image_url": image_public_url,  # SAME = loop
                "duration": "5"
            }
        )

        video_url = result["video"]["url"]
        ```

        Loop method: tail_image_url receives the SAME URL as image_url.
        Cost: $0.35/5s.

    - id: "5"
      name: "Generate video — FALLBACK tier (Wan 2.5)"
      action: |
        If tier == fallback OR if the primary tier failed:

        ```python
        import fal_client

        result = fal_client.subscribe(
            "fal-ai/wan-25-preview/image-to-video",
            arguments={
                "prompt": video_prompt,
                "image_url": image_public_url,
                "duration": "5",
                "resolution": "720p"
            }
        )

        video_url = result["video"]["url"]
        ```

        Wan 2.5 does NOT accept a last frame.
        The generated video REQUIRES mandatory ffmpeg crossfade in T5 (process-loop).
        Cost: $0.50 for 5s in 720p.

    - id: "6"
      name: "Download and save"
      action: |
        1. Download the video from the URL returned by the API
        2. Save to: outputs/video-loops/{business}/raw/{brief_id}-raw.mp4
        3. Verify that the file is not corrupted (ffprobe validates duration > 0)
        4. Record metadata: tier used, model, duration, estimated cost

    - id: "7"
      name: "Retry with fallback on error"
      action: |
        If generation fails (API error, timeout, corrupted video):

        1. Log error with details (status code, message, tier used)
        2. Try fallback tier according to cascade:
           - premium failed -> try standard
           - standard failed -> try budget
           - budget failed -> try fallback (Wan 2.5)
           - fallback failed -> HALT with error
        3. Maximum of 2 retries per tier
        4. Record final tier used in context

  acceptance_criteria:
    - id: AC1
      description: "Raw MP4 video generated with duration between 4-8 seconds"
    - id: AC2
      description: "Video generated using the correct tier from brief"
    - id: AC3
      description: "First-last-frame applied (except Wan 2.5, which does not support it)"
    - id: AC4
      description: "ffprobe confirms valid file (duration > 0, video codec present)"
    - id: AC5
      description: "On error, fallback tier executed before HALT"

  veto_conditions:
    - "API returned error and all fallback tiers failed"
    - "Timeout after the maximum wait (10 min)"
    - "Corrupted video (ffprobe fails)"
    - "No API key configured for the tier provider"

  error_handling:
    - trigger: "Veo 3.1 timeout (> 6 min)"
      recovery: "Retry 1x. If it persists, fallback to standard (Kling O1)"
    - trigger: "fal.ai returns 4xx error"
      recovery: "Verify FAL_KEY. If valid, retry. If invalid, HALT"
    - trigger: "Generated video with duration < 3s"
      recovery: "Retry with same tier. If it persists, fallback tier"
    - trigger: "404, or a notice that the model was removed"
      recovery: "Open the model page on fal.ai, pick the current ID and update tier-config.yaml and connections.yaml"

  dependencies:
    upstream:
      - "generate-image (T3) — base PNG image"
      - "design-prompt (T2) — video prompt"
      - "intake-brief (T1) — tier from brief"
    downstream:
      - "process-loop (T5) — consumes raw video"

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
_Last Updated: 2026-03-23_
_Compliant: Yes_
