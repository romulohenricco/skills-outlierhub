# Task: Intake Brief
# ID: VL-TP-001
# Executor: loop-chief
# Trigger: *intake-brief command

task:
  name: "Intake Brief"
  status: ready
  responsible_executor: loop-chief
  execution_type: agent
  elicit: true
  output_persistence: transient_output

  description: |
    Collects all the information needed to generate a background video loop:
    visual style, mood, color palette, page type, tier (automatic or manual)
    and number of desired loops. Validates the brief against the completeness
    checklist before approving for the next phase.

  input:
    - "User interaction (elicitation)"
    - "data/prompt-templates.yaml — available styles and their descriptions"
    - "data/tier-config.yaml — tiers and auto-selection by page_type"
    - "checklists/brief-completeness.md — validation checklist"

  output:
    - "outputs/video-loops/{business}/briefs/{brief_id}.yaml — approved brief in loop-brief-tmpl.yaml format"

  steps:
    - id: "1"
      name: "Present style options"
      action: |
        Load data/prompt-templates.yaml and present the available styles to the user:

        1. particles — Luminous particles floating in dark space
        2. water — Ocean surface at twilight
        3. smoke — Smoke wisps against dark background
        4. cityscape — City skyline at golden hour
        5. abstract — Fluid gradients with organic shapes
        6. nature — Forest canopy with filtered light
        7. tech — Circuit landscape with neon traces
        8. nebula — Nebula in deep space

        Ask: "Which style do you want? (name or number)"

    - id: "2"
      name: "Collect mood and colors"
      action: |
        1. Ask for desired mood/atmosphere (e.g.: "mysterious", "calm", "energetic")
        2. Ask for preferred color palette or confirm the style's default palette
        3. Ask if there is a visual reference (URL or description) — optional

    - id: "3"
      name: "Define page type and tier"
      action: |
        1. Ask for page type/use:
           - hero — Main section (hero section)
           - landing — Landing page
           - section — Features section
           - feature — Product page
           - internal — Internal page
           - blog — Blog post
           - footer — Footer

        2. Present suggested tier (auto-selection via tier-config.yaml):
           - hero/landing -> premium (Veo 3.1, $0.20/s: $1.60 for the 8s clip, 1080p)
           - section/feature -> standard (Kling O1, $0.56/5s, 720p)
           - internal/blog/footer -> budget (Kling 2.5 Turbo Pro, $0.35/5s)

        3. Ask if they accept the suggested tier or want to force a different one

    - id: "4"
      name: "Define quantity"
      action: |
        Ask how many loops they want to generate in this session.
        If quantity > 1, suggest using the batch-generate workflow (T7).

    - id: "5"
      name: "Validate brief against checklist"
      action: |
        Run checklists/brief-completeness.md:

        - [ ] Style defined (particles/water/smoke/cityscape/abstract/nature/tech/nebula)
        - [ ] Mood/atmosphere defined
        - [ ] Color palette defined
        - [ ] Usage type defined (hero/section/footer/internal/landing/blog/feature)
        - [ ] Tier defined (premium/standard/budget/auto)
        - [ ] Quantity defined
        - [ ] Visual reference (optional, marked as N/A if not provided)

        If any required item is missing: request from user before proceeding.

    - id: "6"
      name: "Generate brief YAML"
      action: |
        Save approved brief in loop-brief-tmpl.yaml format:

        ```yaml
        brief:
          id: "{timestamp}-{style}"
          style: "{chosen_style}"
          mood: "{mood}"
          colors: "{palette}"
          page_type: "{page_type}"
          tier: "{tier}"
          quantity: {quantity}
          reference_url: "{url_or_null}"
          camera: "static"  # default, best for seamless
          created_at: "{ISO_timestamp}"
          status: approved
        ```

  acceptance_criteria:
    - id: AC1
      description: "Brief YAML generated with all required fields filled"
    - id: AC2
      description: "Style is one of the 8 recognized styles in prompt-templates.yaml"
    - id: AC3
      description: "Tier is valid (premium/standard/budget) and consistent with page_type"
    - id: AC4
      description: "Checklist brief-completeness.md 100% approved before saving"
    - id: AC5
      description: "Quantity is a positive integer"

  veto_conditions:
    - "Incomplete brief (required field empty or null)"
    - "Unrecognized style (outside the 8 styles in prompt-templates.yaml)"
    - "Invalid tier or unmappable page_type"

  error_handling:
    - trigger: "User does not know which style to choose"
      recovery: "Show description and colors of each style to help with the decision"
    - trigger: "User requests custom style outside the 8"
      recovery: "Suggest the closest style and allow mood/colors adjustment"

  dependencies:
    upstream: []
    downstream:
      - "design-prompt (T2) — consumes the approved brief"

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
_Last Updated: 2026-03-23_
_Compliant: Yes_
