# Task: Design Prompt
# ID: VL-TP-002
# Executor: loop-designer
# Trigger: automatic after intake-brief

task:
  name: "Design Prompt"
  status: ready
  responsible_executor: loop-designer
  execution_type: agent
  elicit: false
  output_persistence: transient_output

  description: |
    Generates two SCDS (Scene, Camera, Detail, Style) prompts from the approved brief:
    one prompt for base image generation and one prompt for video generation.
    Uses data/prompt-templates.yaml as a base and customizes with the mood, colors and
    camera instruction from the brief. Validates against checklists/prompt-quality.md.

  input:
    - "outputs/video-loops/{business}/briefs/{brief_id}.yaml — approved brief (T1)"
    - "data/prompt-templates.yaml — SCDS templates by style"
    - "checklists/prompt-quality.md — prompt quality checklist"

  output:
    - "Image prompt (string interpolated into the image_prompt template)"
    - "Video prompt (string interpolated into the video_prompt template)"
    - "Negative prompts for image and video"
    - "Prompts are passed in-memory to T3/T4 (not persisted as a separate file)"

  steps:
    - id: "1"
      name: "Load brief and templates"
      action: |
        1. Read approved brief from outputs/video-loops/{business}/briefs/{brief_id}.yaml
        2. Read data/prompt-templates.yaml
        3. Extract the block for the corresponding style (e.g.: styles.particles)

    - id: "2"
      name: "Build image prompt"
      action: |
        Interpolate the image_prompt template with style and brief data:

        Base template:
        ```
        {scene_description}, cinematic composition, wide shot, no text, no people,
        {lighting_style}, {color_palette}, high detail, professional photography,
        suitable for website background, 16:9 aspect ratio
        ```

        Substitutions:
        - {scene_description} -> styles.{style}.scene + mood from brief
        - {lighting_style} -> styles.{style}.lighting
        - {color_palette} -> colors from brief (if custom) OR styles.{style}.colors

        Negative prompt:
        ```
        text, watermark, logo, people, faces, hands, fingers, blurry,
        low quality, pixelated, distorted, ugly, deformed
        ```

    - id: "3"
      name: "Build video prompt"
      action: |
        Interpolate the video_prompt template with style and brief data:

        Base template:
        ```
        {motion_description}, seamless loop, {camera_instruction},
        cinematic lighting, slow motion, ambient atmosphere,
        no sudden changes, continuous flowing motion
        ```

        Substitutions:
        - {motion_description} -> styles.{style}.motion
        - {camera_instruction} -> camera_instructions.{brief.camera} (default: "static camera, no camera movement")

        Negative prompt:
        ```
        fast movement, abrupt changes, jerky motion, text overlay,
        people walking, jump cuts, camera shake
        ```

    - id: "4"
      name: "Validate prompts against checklist"
      action: |
        Run checklists/prompt-quality.md:

        - [ ] Contains "seamless loop" or "perfect endless loop"
        - [ ] Motion description present and aligned with style
        - [ ] Camera instruction present (static/orbit/drift)
        - [ ] Negative prompt present
        - [ ] Aligned with approved brief
        - [ ] Aspect ratio 16:9 specified (in image prompt)

        If any check fails: auto-correct before proceeding.

  acceptance_criteria:
    - id: AC1
      description: "Image prompt contains interpolated scene description, lighting and color palette"
    - id: AC2
      description: "Video prompt contains 'seamless loop' literally"
    - id: AC3
      description: "Video prompt contains motion description aligned with the brief style"
    - id: AC4
      description: "Video prompt contains camera instruction (static/orbit/drift/push)"
    - id: AC5
      description: "Negative prompts present for image and video"
    - id: AC6
      description: "Checklist prompt-quality.md 100% approved"

  veto_conditions:
    - "Video prompt without 'seamless loop' or equivalent"
    - "Video prompt without motion description"
    - "Camera instruction missing"
    - "Brief style not found in prompt-templates.yaml"

  error_handling:
    - trigger: "Brief style does not exist in prompt-templates.yaml"
      recovery: "Use 'abstract' style as fallback and log warning"
    - trigger: "Brief mood not mappable to scene description"
      recovery: "Use default scene description from style without mood modification"

  dependencies:
    upstream:
      - "intake-brief (T1) — approved brief"
    downstream:
      - "generate-image (T3) — consumes image prompt"
      - "generate-video (T4) — consumes video prompt"

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
_Last Updated: 2026-03-23_
_Compliant: Yes_
