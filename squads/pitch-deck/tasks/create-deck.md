# Create Pitch Deck

## Task Anatomy

```yaml
task_name: "Create Pitch Deck"
status: pending
responsible_executor: "pitch-chief → specialist agents"
execution_type: Agent
input:
  - business_description: "What the company does"
  - pitch_type: "investor | sales | demo_day | board | one_pager"
  - funding_stage: "pre_seed | seed | series_a | series_b | growth"
  - target_audience: "Who will see this deck"
  - existing_materials: "Any existing deck, BMC, or docs (optional)"
output:
  - pitch_deck_structure: "Complete slide-by-slide outline with content"
  - narrative_framework: "Strategic narrative using appropriate framework"
  - visual_direction: "Design brief for visual execution"
  - delivery_notes: "Presentation coaching notes"
action_items:
  - "Phase 1: Briefing Intake"
  - "Phase 2: Business Model Diagnosis (osterwalder)"
  - "Phase 3: Deck Structure (kawasaki / sequoia-deck)"
  - "Phase 4: Strategic Narrative (raskin)"
  - "Phase 5: Investor Optimization (cooley) — if investor pitch"
  - "Phase 6: Visual Direction (reynolds)"
  - "Phase 7: Delivery Prep (gallo) — if presentation"
  - "Phase 8: Multi-Expert Review"
acceptance_criteria:
  - "Business model validated via BMC/VPC"
  - "Deck follows appropriate structure (10-slide or adapted)"
  - "Strategic narrative follows 5-Element or equivalent"
  - "Visual direction defined with Presentation Zen principles"
  - "Score >= 7/10 on Deck Quality Scorecard"
```

## Execution Flow

### Phase 1: Briefing Intake
**Executor:** pitch-chief
**Elicit:** true

Collect from user:
1. Company name and one-line description
2. Pitch type (investor / sales / demo day / board / one-pager)
3. Funding stage (if investor pitch)
4. Target audience (specific VCs, accelerator, board members)
5. Key metrics / traction
6. Existing materials (deck, BMC, financials)
7. Timeline and constraints

**Output:** Briefing document with routing decision.

### Phase 2: Business Model Diagnosis
**Executor:** osterwalder
**Blocking:** true

1. Run Business Model Canvas diagnostic
2. Identify strongest and weakest blocks
3. Run Value Proposition Canvas if needed
4. Determine pitch-ready vs needs-work status
5. Identify key angles for the pitch based on BMC strength

**Veto Condition:** If 3+ BMC blocks are empty/vague, HALT and request founder input before proceeding.

**Output:** BMC analysis with pitch angles identified.

### Phase 3: Deck Structure
**Executor:** kawasaki (default) or sequoia-deck (if standard format requested)

1. Apply 10/20/30 Rule constraints
2. Generate slide-by-slide structure
3. Define content requirements per slide
4. Identify which slides need most attention based on BMC analysis

**Output:** 10-slide structure with content brief per slide.

### Phase 4: Strategic Narrative
**Executor:** raskin

1. Identify the Big Shift (macro change enabling this company)
2. Frame Winners vs Losers
3. Define the Promised Land
4. Position features as Magic Gifts
5. Assemble evidence/proof points

**Output:** Complete 5-Element narrative woven into deck structure.

### Phase 5: Investor Optimization (Conditional)
**Executor:** cooley
**Condition:** pitch_type == investor

1. Apply investor screening lens
2. Check for red flags
3. Optimize traction metrics presentation
4. Structure The Ask slide
5. Validate financial projections format

**Output:** Investor-optimized deck with red flags resolved.

### Phase 6: Visual Direction
**Executor:** reynolds

1. Apply Presentation Zen audit
2. Define visual style (color, typography, imagery)
3. Identify slides needing visual treatment
4. Create design brief for design squad handoff

**Handoff:** design squad for visual execution.

**Output:** Visual direction document / design brief.

### Phase 7: Delivery Prep (Conditional)
**Executor:** gallo
**Condition:** User requests coaching OR pitch_type == demo_day

1. Create Message Map (headline + 3 supporting + stories)
2. Identify jaw-dropping moment
3. Apply 18-minute rule
4. Define practice plan

**Output:** Delivery coaching notes.

### Phase 8: Multi-Expert Review
**Executor:** pitch-chief (coordinates)

Score deck against:
- Structure (kawasaki): /10
- Narrative (raskin): /10
- Business Clarity (osterwalder): /10
- Investor Readiness (cooley): /10
- Visual Design (reynolds): /10
- Delivery Readiness (gallo): /10

**Veto Condition:** If any dimension < 5/10, flag for remediation.

**Output:** Final Deck Quality Scorecard with overall score.

## Checkpoint

**ID:** PD-CP-CREATE
**Blocking:** true
**Criteria:**
- All phases completed
- Overall score >= 7/10
- No dimension below 5/10
- No unresolved red flags
