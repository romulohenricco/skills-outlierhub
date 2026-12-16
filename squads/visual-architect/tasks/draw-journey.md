# Draw Customer Journey

**Task ID:** `draw-journey`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.0.0
**Last Updated:** 2026-03-28

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Draw Customer Journey |
| **status** | `pending` |
| **responsible_executor** | journey-designer (agent) |
| **execution_type** | `Agent` |
| **input** | Journey briefing (persona, phases, touchpoints, emotions) |
| **output** | Excalidraw JSON or SVG journey map |
| **action_items** | 7 steps |
| **acceptance_criteria** | 6 criteria |

**Estimated Time:** 20-40 min

## Overview

Maps the complete customer journey across multiple dimensions: temporal phases, actions, touchpoints, channels, emotions, pain points, and opportunities. Output is a multi-row swim lane layout flowing left to right.

## Input

- **persona** (text)
  - Description: Who is the customer (ICP, segment, role)
  - Required: Yes
- **journey_scope** (text)
  - Description: Start and end points (e.g., "first ad impression to 90-day renewal")
  - Required: Yes
- **touchpoints** (array, optional)
  - Description: Known touchpoints with channel identification
- **emotional_data** (object, optional)
  - Description: Known emotional states at key moments
- **pain_points** (array, optional)
  - Description: Known friction moments
- **output_format** (string, optional)
  - Description: "excalidraw" (default) or "svg"

## Output

- **journey_map** (file)
  - Description: Multi-dimensional journey visualization
  - Format: .excalidraw JSON or SVG
  - Destination: User-specified or chat output

## Action Items

### Step 1: Define Phases

Identify the temporal phases of the journey. Minimum set: Awareness, Consideration, Decision, Onboarding, Retention.

- [ ] Map briefing to standard phase taxonomy
- [ ] Add Expansion phase if journey extends post-retention
- [ ] Confirm start and end points with user

### Step 2: Map Actions Per Phase

For each phase, identify what the customer DOES.

- [ ] List concrete actions (clicks ad, fills form, attends call)
- [ ] Order actions within each phase

### Step 3: Identify Touchpoints and Channels

For each action, identify the specific touchpoint and where it happens.

- [ ] Touchpoint name (e.g., "Facebook Ad", "SDR Call", "Dashboard")
- [ ] Channel (Social Media, Website, Email, Phone, In-App)

### Step 4: Plot Emotional Curve

For each phase, determine the emotional state.

- [ ] Assign emotion label (Curious, Skeptical, Excited, Confused, Delighted, etc.)
- [ ] Determine if emotion is positive, negative, or neutral
- [ ] Identify emotional peaks and valleys

### Step 5: Mark Pain Points and Moments of Truth

Identify friction moments and critical decision points.

- [ ] Mark 3-5 pain points with specific descriptions
- [ ] Identify 2-3 moments of truth (make-or-break moments)
- [ ] Note opportunities for intervention at each pain point

### Step 6: Generate Journey Map

Build the multi-row swim lane diagram.

- [ ] Row 1: Phase headers with vertical dividers
- [ ] Row 2: Actions per phase
- [ ] Row 3: Touchpoints with channel indicators
- [ ] Row 4: Emotional curve (line overlay or color indicators)
- [ ] Row 5: Pain points and opportunities (annotations)

### Step 7: Validate

Run completeness check before delivery.

- [ ] All phases represented (minimum: awareness through retention)
- [ ] Touchpoints identified per phase with channel
- [ ] Emotional curve plotted
- [ ] Pain points marked
- [ ] At least 2 moments of truth identified

## Acceptance Criteria

- [ ] **AC-01:** All journey phases represented (awareness through retention minimum)
- [ ] **AC-02:** Every phase has at least one touchpoint with channel identification
- [ ] **AC-03:** Emotional curve is plotted across all phases
- [ ] **AC-04:** At least 3 pain points identified and marked
- [ ] **AC-05:** At least 2 moments of truth identified
- [ ] **AC-06:** Layout flows left to right with swim lane structure

## Handoff

| Attribute | Value |
|-----------|-------|
| **Next Task** | `draw-excalidraw` (if Excalidraw selected) |
| **Trigger** | Journey layout spec complete |
| **Executor** | excalidraw-engineer |

### Handoff Checklist

- [ ] All dimensions populated (phases, actions, touchpoints, channels, emotions)
- [ ] Pain points and opportunities annotated
- [ ] Color coding assigned (green positive, red negative, amber neutral)
- [ ] Layout direction confirmed (left to right)

## Integration

This task integrates with:
- **journey-designer** agent: Primary executor
- **excalidraw-engineer** agent: Receives layout spec for JSON generation
- **visual-chief** agent: Validates output before delivery
- **journey-templates** knowledge file: Reference templates for common journey types

---

_Task Version: 1.0.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
_Last Updated: 2026-03-28_
_Compliant: Yes_
