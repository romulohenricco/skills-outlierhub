# Draw Excalidraw Diagram

**Task ID:** `draw-excalidraw`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.0.0
**Last Updated:** 2026-03-28

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Draw Excalidraw Diagram |
| **status** | `pending` |
| **responsible_executor** | excalidraw-engineer (agent) |
| **execution_type** | `Agent` |
| **input** | Layout specification or natural language description |
| **output** | .excalidraw JSON file |
| **action_items** | 7 steps |
| **acceptance_criteria** | 7 criteria |

**Estimated Time:** 15-45 min

## Overview

Generates a valid .excalidraw JSON file from a layout specification or natural language description. This is the technical implementation task -- it translates WHAT to draw (from other agents) into HOW it renders in Excalidraw. The output must parse without errors, render correctly in Excalidraw, and comply with the design system.

## Input

- **layout_spec** (object)
  - Description: Structured layout with elements, positions, connections
  - Required: Yes (either this or description)
  - Source: funnel-mapper, journey-designer, system-visualizer, or user
- **description** (text)
  - Description: Natural language description if no structured spec
  - Required: Yes (if layout_spec not provided)
- **color_palette** (object, optional)
  - Description: Override default design system colors
- **roughness** (number, optional)
  - Description: 0 (precise), 1 (slight sketch, default), 2 (sketchy)

## Output

- **excalidraw_file** (.excalidraw JSON)
  - Description: Valid Excalidraw JSON file that opens natively
  - Format: JSON with type "excalidraw", version 2
  - Destination: User-specified file path or chat output

## Action Items

### Step 1: Plan Layout

Calculate total canvas dimensions and element positions.

- [ ] Count elements (shapes, labels, arrows)
- [ ] Calculate grid positions using spacing rules (60px horizontal, 50px vertical)
- [ ] Determine canvas center point
- [ ] Assign x, y, width, height to each element

### Step 2: Generate Shapes

Create rectangle, ellipse, diamond, or frame elements.

- [ ] Assign unique descriptive IDs (e.g., "stage-awareness", "decision-qualify")
- [ ] Set position (x, y) and dimensions (width, height)
- [ ] Apply design system colors (strokeColor, backgroundColor, fillStyle)
- [ ] Initialize empty boundElements arrays

### Step 3: Generate Labels

Create text elements for shape labels.

- [ ] Set containerId to parent shape ID
- [ ] Set textAlign: "center", verticalAlign: "middle"
- [ ] Set fontFamily: 2 (Helvetica) for business diagrams
- [ ] Set fontSize: minimum 16, default 20
- [ ] Set originalText same as text

### Step 4: Generate Arrows

Create arrow elements connecting shapes.

- [ ] Calculate start point from source shape edge
- [ ] Calculate end point at target shape edge
- [ ] Set points array with [dx, dy] offsets
- [ ] Set endArrowhead: "arrow" (default)
- [ ] Set startBinding and endBinding with elementId, focus, gap

### Step 5: Wire Bindings

Ensure all bindings are bidirectional.

- [ ] For each arrow: add arrow reference to source shape boundElements
- [ ] For each arrow: add arrow reference to target shape boundElements
- [ ] For each label: add text reference to container shape boundElements
- [ ] Verify: every startBinding/endBinding elementId has matching boundElements entry

### Step 6: Assemble File

Combine all elements into the top-level file structure.

- [ ] Set type: "excalidraw", version: 2
- [ ] Set source: "https://excalidraw.com"
- [ ] Order elements array (back to front for z-order)
- [ ] Set appState with viewBackgroundColor: "#ffffff"
- [ ] Set files: {} (empty unless images used)

### Step 7: Validate

Run the excalidraw-quality checklist.

- [ ] JSON parses without errors
- [ ] All element IDs are unique
- [ ] All arrow bindings are bidirectional
- [ ] All text-in-shape uses containerId + boundElements
- [ ] No overlapping elements (coordinate check)
- [ ] Colors within design system palette
- [ ] Coordinates calculated with proper spacing

## Acceptance Criteria

- [ ] **AC-01:** JSON parses without errors (valid JSON)
- [ ] **AC-02:** All element IDs are unique across the file
- [ ] **AC-03:** All arrow bindings are bidirectional (arrow.binding.elementId matches shape.boundElements)
- [ ] **AC-04:** All text inside shapes uses containerId + boundElements pattern
- [ ] **AC-05:** No overlapping elements (coordinates verified)
- [ ] **AC-06:** Colors within approved design system palette
- [ ] **AC-07:** File opens correctly in Excalidraw (type "excalidraw", version 2)

## Quality Gate

```yaml
quality_gate:
  id: "VA-QG-001"
  name: "Excalidraw JSON Validation"
  placement: "exit"
  type: "automated"
  severity: "blocking"

  criteria:
    - check: "JSON parses"
      type: "boolean"
      value: true
      weight: 30
    - check: "Unique IDs"
      type: "boolean"
      value: true
      weight: 20
    - check: "Bidirectional bindings"
      type: "boolean"
      value: true
      weight: 25
    - check: "Design system colors"
      type: "boolean"
      value: true
      weight: 15
    - check: "No overlapping"
      type: "boolean"
      value: true
      weight: 10

  thresholds:
    pass: 100
    review: 75
    fail: 50

  pass_action:
    - "Deliver to visual-chief for final review"
  fail_action:
    - "Return to excalidraw-engineer for correction"
```

## Handoff

| Attribute | Value |
|-----------|-------|
| **Next Task** | Delivery to user via visual-chief |
| **Trigger** | Quality gate passed |
| **Executor** | visual-chief |

### Handoff Checklist

- [ ] JSON validates
- [ ] All bindings wired
- [ ] Quality gate score = 100
- [ ] File saved or displayed

## Integration

This task integrates with:
- **excalidraw-engineer** agent: Primary executor
- **visual-chief** agent: Final validation and delivery
- **excalidraw-quality** checklist: Used in Step 7
- **excalidraw-spec** knowledge file: Reference for JSON schema
- **color-palette** knowledge file: Reference for approved colors

---

_Task Version: 1.0.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
_Last Updated: 2026-03-28_
_Compliant: Yes_
