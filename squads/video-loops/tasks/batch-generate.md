# Task: Batch Generate
# ID: VL-TP-007
# Executor: loop-chief
# Trigger: *batch-generate command

task:
  name: "Batch Generate"
  status: ready
  responsible_executor: loop-chief
  execution_type: agent
  elicit: true
  output_persistence: transient_output

  description: |
    Orchestrates the generation of multiple video loops from a single briefing.
    Collects a list of styles/scenes, global tier and output directory.
    Executes the single-loop workflow (W1) for each item in the list.
    Generates a batch report with status per item at the end.

  input:
    - "User interaction (elicitation) — list of desired loops"
    - "data/prompt-templates.yaml — available styles"
    - "data/tier-config.yaml — available tiers"
    - "workflows/single-loop.yaml — single-item workflow"

  output:
    - "Multiple sets of MP4 + WebM + poster (via single-loop per item)"
    - "Batch report — outputs/video-loops/{business}/reports/batch-{timestamp}.yaml"

  steps:
    - id: "1"
      name: "Collect loop list"
      action: |
        Ask the user:

        1. How many loops do you want to generate?
        2. For each loop, collect:
           - Style (particles/water/smoke/cityscape/abstract/nature/tech/nebula)
           - Mood (optional, uses style default if not provided)
           - Page type (hero/landing/section/feature/internal/blog/footer)

        Accepted input format:
        - Interactive list (one by one)
        - All-at-once table (style | mood | page_type)

    - id: "2"
      name: "Define global tier and output directory"
      action: |
        1. Ask for global tier:
           - auto (default): tier selected by page_type of each item
           - premium/standard/budget: force same tier for all items
        2. Confirm output directory: outputs/video-loops/{business}/

    - id: "3"
      name: "Validate list and estimate cost"
      action: |
        For each item in the list:
        1. Validate style against prompt-templates.yaml
        2. Resolve tier (auto or forced)
        3. Calculate estimated cost per item and total

        Present summary to the user:
        ```
        Item 1: particles | hero | premium | ~$1.60
        Item 2: water | section | standard | ~$0.56
        Item 3: abstract | blog | budget | ~$0.35
        ---
        Estimated total: ~$2.51
        ```

        Request confirmation before starting.

    - id: "4"
      name: "Execute single-loop for each item"
      action: |
        For each item in the list (sequentially):

        1. Generate automatic brief (T1 without elicitation, data already collected)
        2. Execute workflow single-loop: T2 -> T3 -> T4 -> T5 -> T6
        3. Record result: SUCCESS / FAILED + reason
        4. If it fails: log error, continue with next item (do not block batch)

    - id: "5"
      name: "Generate batch report"
      action: |
        Generate YAML report with status of each item:

        ```yaml
        batch_report:
          id: "batch-{timestamp}"
          total_items: {N}
          success: {S}
          failed: {F}
          total_cost_estimated: "${cost}"
          items:
            - index: 1
              style: "particles"
              tier: "premium"
              status: "SUCCESS"
              files:
                mp4: "outputs/video-loops/{business}/final/{id}.mp4"
                webm: "outputs/video-loops/{business}/final/{id}.webm"
                poster: "outputs/video-loops/{business}/final/{id}-poster.jpg"
            - index: 2
              style: "water"
              tier: "standard"
              status: "FAILED"
              error: "API timeout after retry"
          created_at: "{ISO_timestamp}"
        ```

        Save to: outputs/video-loops/{business}/reports/batch-{timestamp}.yaml

  acceptance_criteria:
    - id: AC1
      description: "Loop list collected with valid style and page_type for each item"
    - id: AC2
      description: "Estimated cost presented and confirmed by user before starting"
    - id: AC3
      description: "Single-loop workflow executed for each item in the list"
    - id: AC4
      description: "Failure in one item does not block the others"
    - id: AC5
      description: "Batch YAML report generated with status per item"
    - id: AC6
      description: "Success/failed counters correct in the report"

  veto_conditions:
    - "Loop list is empty"
    - "No valid style in the list"
    - "User did not confirm start after cost estimate"

  error_handling:
    - trigger: "Individual item fails in T4 (generate-video)"
      recovery: "Record FAILED in report, continue with next item"
    - trigger: "All APIs are down"
      recovery: "HALT batch, save partial progress in report, notify user"
    - trigger: "Disk full during generation"
      recovery: "HALT, log pending items, allow resumption"

  dependencies:
    upstream: []
    downstream:
      - "qa-gate (T8) — batch validation of generated artifacts"

---

_Task Version: 1.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
_Last Updated: 2026-03-23_
_Compliant: Yes_
