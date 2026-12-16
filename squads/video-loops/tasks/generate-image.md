# Task: Generate Image
# ID: VL-TP-003
# Executor: loop-generator
# Trigger: automatic after design-prompt

task:
  name: "Generate Image"
  status: ready
  responsible_executor: loop-generator
  execution_type: worker
  elicit: false
  output_persistence: transient_output

  description: |
    Generates the base image that will be used as the first frame (and last frame) of the video loop.
    Uses the Gemini API (gemini-2.5-flash-image) with the image prompt generated in T2.
    The image must be 16:9 and contain elements that can move cyclically
    (particles, waves, smoke, etc.). No text, no people.

  input:
    - "SCDS image prompt (output from T2)"
    - "Negative image prompt (output from T2)"
    - "data/connections.yaml — Gemini endpoint and configuration"
    - "Env var: GEMINI_API_KEY"

  output:
    - "16:9 PNG image — saved to outputs/video-loops/{business}/images/{brief_id}-base.png"

  steps:
    - id: "1"
      name: "Configure Gemini client"
      action: |
        Initialize the Google GenAI client:

        ```python
        from google import genai
        from google.genai import types

        client = genai.Client(api_key=os.environ["GEMINI_API_KEY"])
        ```

    - id: "2"
      name: "Generate image via API"
      action: |
        Call the gemini-2.5-flash-image model:

        ```python
        response = client.models.generate_content(
            model="gemini-2.5-flash-image",
            contents=image_prompt,
            config=types.GenerateContentConfig(
                response_modalities=["IMAGE"],
                image_config=types.ImageConfig(aspect_ratio="16:9"),  # without it, the image comes out square
            )
        )
        ```

        Extract the image from the response and save as PNG.

    - id: "3"
      name: "Validate generated image"
      action: |
        Automated checks:

        1. Image generated successfully (response not empty)
        2. Aspect ratio is 16:9 (2% tolerance)
           - Check: width / height ~= 1.778
        3. Minimum resolution: 1024x576
        4. Format: PNG

        If aspect ratio is wrong:
        - Apply center crop to 16:9
        - Log warning

    - id: "4"
      name: "Save image"
      action: |
        Save to: outputs/video-loops/{business}/images/{brief_id}-base.png
        Record path in context for T4.

  acceptance_criteria:
    - id: AC1
      description: "PNG image generated successfully via Gemini API"
    - id: AC2
      description: "Aspect ratio is 16:9 (2% tolerance)"
    - id: AC3
      description: "Minimum resolution 1024x576"
    - id: AC4
      description: "Image does not contain text, logos or people (per negative prompt)"
    - id: AC5
      description: "Image contains animatable elements (particles, waves, smoke, etc.)"

  veto_conditions:
    - "Aspect ratio outside 16:9 after crop attempt"
    - "Static elements incompatible with animation (charts, diagrams, text)"
    - "API returned error or empty image"
    - "GEMINI_API_KEY not configured"

  error_handling:
    - trigger: "API returns 429 error (rate limit)"
      recovery: "Wait 30s and retry (max 3 attempts)"
    - trigger: "API returns 500 error"
      recovery: "Retry with exponential backoff (10s, 30s, 60s)"
    - trigger: "Generated image with incorrect aspect ratio"
      recovery: "Apply center crop to 16:9"
    - trigger: "GEMINI_API_KEY missing"
      recovery: "HALT with message: 'Configure GEMINI_API_KEY in .env'"

  dependencies:
    upstream:
      - "design-prompt (T2) — image prompt + negative prompt"
    downstream:
      - "generate-video (T4) — consumes base image as first/last frame"

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
_Last Updated: 2026-03-23_
_Compliant: Yes_
