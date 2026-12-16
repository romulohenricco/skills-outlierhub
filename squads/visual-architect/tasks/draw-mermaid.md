# Draw Mermaid Diagram

**Task ID:** `draw-mermaid`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.0.0
**Last Updated:** 2026-03-28

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Draw Mermaid Diagram |
| **status** | `pending` |
| **responsible_executor** | system-visualizer (agent) |
| **execution_type** | `Agent` |
| **input** | Diagram description or structured spec |
| **output** | Mermaid markdown diagram |
| **action_items** | 5 steps |
| **acceptance_criteria** | 5 criteria |

**Estimated Time:** 5-15 min

## Overview

Generates Mermaid markdown diagrams for quick inline documentation, README files, and lightweight visualizations. Supports flowcharts (TD/LR), sequence diagrams, state diagrams, and entity-relationship diagrams. This is the fastest output format in the visual-architect squad.

## Input

- **diagram_description** (text)
  - Description: Natural language description of what to diagram
  - Required: Yes
- **diagram_type** (string, optional)
  - Description: "flowchart" (default), "sequence", "state", "er", "gantt", "pie"
- **direction** (string, optional)
  - Description: "TD" (top-down, default), "LR" (left-right), "BT", "RL"
- **style_theme** (string, optional)
  - Description: "default", "dark", "forest", "neutral"

## Output

- **mermaid_diagram** (text)
  - Description: Mermaid markdown code block
  - Format: ````mermaid ... ````
  - Destination: Chat output or file

## Action Items

### Step 1: Select Diagram Type

Based on the content, select the appropriate Mermaid diagram type.

- [ ] Architecture overview: flowchart TD
- [ ] Data pipeline: flowchart LR
- [ ] API interaction: sequenceDiagram
- [ ] Process lifecycle: stateDiagram-v2
- [ ] Data model: erDiagram

### Step 2: Identify Nodes and Edges

Parse the description to extract:

- [ ] All nodes with labels
- [ ] All connections with labels
- [ ] Node shapes (rectangle, rounded, diamond, cylinder, hexagon)
- [ ] Subgraphs for logical grouping

### Step 3: Apply Mermaid Syntax

Build the diagram using correct Mermaid syntax.

- [ ] Node declarations with proper shapes: `A[rect]`, `A(rounded)`, `A{diamond}`, `A[(cylinder)]`, `A{{hexagon}}`
- [ ] Edge syntax: `-->`, `-.->` (dotted), `==>` (thick), `-->|label|`
- [ ] Subgraph syntax for grouping

### Step 4: Validate Syntax

Ensure the Mermaid code renders without errors.

- [ ] All node references match declarations
- [ ] No orphan nodes (every node has at least one connection)
- [ ] Subgraphs properly opened and closed
- [ ] Labels do not contain special characters that break rendering

### Step 5: Format Output

Wrap in markdown code fence and deliver.

- [ ] Wrap in ````mermaid` code fence
- [ ] Add brief text description above the diagram
- [ ] Note any assumptions made

## Acceptance Criteria

- [ ] **AC-01:** Mermaid code renders without syntax errors
- [ ] **AC-02:** All nodes have descriptive labels
- [ ] **AC-03:** All connections have labels where the relationship is non-obvious
- [ ] **AC-04:** No orphan nodes (every node connected)
- [ ] **AC-05:** Diagram type appropriate for the content (TD for hierarchy, LR for flow, sequence for interactions)

## Handoff

| Attribute | Value |
|-----------|-------|
| **Next Task** | Delivery to user (terminal task) |
| **Trigger** | Mermaid validates |
| **Executor** | visual-chief (for validation) |

## Integration

This task integrates with:
- **system-visualizer** agent: Primary executor for system diagrams
- **funnel-mapper** agent: Can generate quick Mermaid funnels
- **visual-chief** agent: Routes "quick diagram" requests here

---

_Task Version: 1.0.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
_Last Updated: 2026-03-28_
_Compliant: Yes_
