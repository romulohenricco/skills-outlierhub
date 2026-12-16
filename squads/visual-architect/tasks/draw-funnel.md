# Draw Sales Funnel

**Task ID:** `draw-funnel`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.0.0
**Last Updated:** 2026-03-28

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Draw Sales Funnel |
| **status** | `pending` |
| **responsible_executor** | funnel-mapper (agent) |
| **execution_type** | `Agent` |
| **input** | Funnel briefing (stages, metrics, copy, roles) |
| **output** | Excalidraw JSON or Mermaid diagram |
| **action_items** | 8 steps |
| **acceptance_criteria** | 7 criteria |

**Estimated Time:** 15-30 min

## Executor Specification

| Attribute | Value |
|-----------|-------|
| **Type** | Agent |
| **Pattern** | VA-EP-002 |
| **Executor** | funnel-mapper |
| **Rationale** | Funnel generation requires layout calculation, metrics placement, and copy integration |
| **Fallback** | visual-chief (manual routing) |

## Overview

Generates a complete sales funnel diagram with stages, conversion metrics, persuasion copy per stage, role assignments, and bifurcation paths. Default output format is Excalidraw JSON. Mermaid is available for quick documentation funnels.

## Input

- **funnel_briefing** (text)
  - Description: Natural language description of the sales funnel stages
  - Required: Yes
- **metrics** (object, optional)
  - Description: Conversion rates, absolute numbers per stage
  - Source: User or CRM data
- **copy_per_stage** (object, optional)
  - Description: Headlines, CTAs, objection handlers per stage
  - Source: Copywriter or user input
- **roles** (array, optional)
  - Description: Role assignments per stage (SDR, Closer, CS, Ops)
- **output_format** (string, optional)
  - Description: "excalidraw" (default) or "mermaid"
- **ticket_price** (number, optional)
  - Description: Average ticket price for revenue calculations

## Output

- **funnel_diagram** (file)
  - Description: Complete funnel visualization
  - Format: .excalidraw JSON or Mermaid markdown
  - Destination: User-specified or chat output

## Action Items

### Step 1: Extract Stages

Parse the briefing to identify all funnel stages. Map each stage to the standard taxonomy: Awareness, Capture, Qualification, Conversion, Delivery, Expansion.

- [ ] Identify all stages mentioned
- [ ] Map to standard stage names
- [ ] Order sequentially (top to bottom)

### Step 2: Assign Metrics

For each stage transition, assign conversion metrics (percentages and absolute numbers if provided).

- [ ] Calculate conversion rate between stages
- [ ] Add absolute numbers if total volume is known
- [ ] Identify the biggest drop-off point

### Step 3: Assign Copy

For each stage, identify or request: headline, CTA, and key objection handler.

- [ ] Awareness and Capture stages require copy (mandatory)
- [ ] Other stages: copy is optional but recommended

### Step 4: Assign Roles

For each stage, assign the responsible role.

- [ ] Use standard roles: Media Buyer, Copywriter, SDR, Closer, CS, Ops
- [ ] Every stage must have at least one role

### Step 5: Identify Bifurcations

Mark decision points where the funnel splits into positive and negative paths.

- [ ] Qualification stage: qualified vs disqualified
- [ ] Conversion stage: close vs follow-up or nurture
- [ ] Expansion stage: upsell vs churn

### Step 6: Calculate Revenue (if ticket price provided)

If ticket price is provided, calculate: ad spend, CPL, CAC, total revenue, ROAS.

- [ ] Ad spend = impressions x CPC
- [ ] Revenue = closes x ticket price
- [ ] CAC = ad spend / closes
- [ ] ROAS = revenue / ad spend

### Step 7: Generate Diagram

Build the diagram in the selected format (Excalidraw JSON or Mermaid).

- [ ] If Excalidraw: hand off layout spec to excalidraw-engineer
- [ ] If Mermaid: generate graph TD with stage nodes and metric labels

### Step 8: Validate

Run quality checklist before delivery.

- [ ] Every stage has a label and role
- [ ] Every transition has a conversion metric
- [ ] Capture/awareness stages have copy
- [ ] Decision points show both paths
- [ ] Colors follow the 4-color palette

## Acceptance Criteria

- [ ] **AC-01:** Every funnel stage has a label and responsible role
- [ ] **AC-02:** Every stage transition has a conversion rate (percentage)
- [ ] **AC-03:** Capture and awareness stages include copy (headline + CTA minimum)
- [ ] **AC-04:** Decision points show both positive and negative paths
- [ ] **AC-05:** Maximum 4 accent colors used
- [ ] **AC-06:** Revenue metrics calculated if ticket price was provided
- [ ] **AC-07:** Output format validates (JSON parses or Mermaid renders)

## Handoff

| Attribute | Value |
|-----------|-------|
| **Next Task** | `draw-excalidraw` (if Excalidraw selected) |
| **Trigger** | Layout spec complete |
| **Executor** | excalidraw-engineer |

### Handoff Checklist

- [ ] All stages defined with metrics
- [ ] Copy assigned to required stages
- [ ] Roles assigned
- [ ] Bifurcations identified
- [ ] Layout direction confirmed (top-to-bottom default)

## Error Handling

### No Metrics Provided

- **Trigger:** User provides stages but no conversion data
- **Detection:** Metrics object is empty or missing
- **Recovery:** Ask user for conversion rates or use industry benchmarks
- **Prevention:** Prompt for metrics during briefing extraction

### Too Many Stages

- **Trigger:** More than 8 stages identified
- **Detection:** Stage count > 8
- **Recovery:** Consolidate related stages or split into sub-funnels
- **Prevention:** Guide user toward standard 6-stage taxonomy

## Integration

This task integrates with:
- **funnel-mapper** agent: Primary executor
- **excalidraw-engineer** agent: Receives layout spec for JSON generation
- **visual-chief** agent: Validates output before delivery
- **funnel-completeness** checklist: Used in Step 8 validation

---

_Task Version: 1.0.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
_Last Updated: 2026-03-28_
_Compliant: Yes_
