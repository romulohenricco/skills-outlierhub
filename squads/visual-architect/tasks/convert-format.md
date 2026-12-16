# Convert Diagram Format

**Task ID:** `convert-format`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.0.0
**Last Updated:** 2026-03-28

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Convert Diagram Format |
| **status** | `pending` |
| **responsible_executor** | excalidraw-engineer or system-visualizer (agent) |
| **execution_type** | `Agent` |
| **input** | Source diagram + target format |
| **output** | Converted diagram in target format |
| **action_items** | 4 steps |
| **acceptance_criteria** | 4 criteria |

**Estimated Time:** 5-20 min

## Overview

Converts diagrams between supported formats: Excalidraw JSON, Mermaid markdown, SVG, and ASCII art. The visual-chief routes the conversion to the appropriate specialist based on the target format.

## Input

- **source_diagram** (file or text)
  - Description: The diagram to convert (JSON, Mermaid code, or SVG)
  - Required: Yes
- **source_format** (string)
  - Description: "excalidraw", "mermaid", "svg", "ascii"
  - Required: Yes
- **target_format** (string)
  - Description: "excalidraw", "mermaid", "svg", "ascii"
  - Required: Yes

## Output

- **converted_diagram** (file or text)
  - Description: Diagram in the target format
  - Format: Depends on target_format
  - Destination: User-specified or chat output

## Action Items

### Step 1: Parse Source

Read and parse the source diagram to extract structure.

- [ ] If Excalidraw: parse JSON, extract elements and connections
- [ ] If Mermaid: parse markdown, extract nodes and edges
- [ ] If SVG: parse XML, extract shapes and paths
- [ ] Identify all nodes, edges, labels, and groupings

### Step 2: Map to Target Structure

Translate the parsed structure into the target format primitives.

- [ ] Map node types (rectangle, diamond, cylinder) to target format equivalents
- [ ] Map edge types (solid, dashed, arrow types) to target equivalents
- [ ] Preserve labels and groupings
- [ ] Calculate layout positions for target format

### Step 3: Generate Target

Build the output in the target format.

- [ ] Excalidraw target: follow draw-excalidraw task workflow
- [ ] Mermaid target: follow draw-mermaid task workflow
- [ ] SVG target: generate SVG XML with proper viewBox
- [ ] ASCII target: render text-based diagram with box-drawing characters

### Step 4: Validate

Ensure the converted diagram is valid and faithful to the source.

- [ ] Target format validates (JSON parses, Mermaid renders, SVG well-formed)
- [ ] All nodes from source present in target
- [ ] All connections preserved
- [ ] Labels match

## Acceptance Criteria

- [ ] **AC-01:** Target format validates without errors
- [ ] **AC-02:** All nodes from source preserved in target
- [ ] **AC-03:** All connections and labels preserved
- [ ] **AC-04:** Visual layout is reasonable for the target format

## Conversion Matrix

| Source | Target | Executor | Fidelity |
|--------|--------|----------|----------|
| Mermaid | Excalidraw | excalidraw-engineer | High (full layout control) |
| Excalidraw | Mermaid | system-visualizer | Medium (layout simplified) |
| Mermaid | ASCII | system-visualizer | Medium (text approximation) |
| Excalidraw | SVG | excalidraw-engineer | High (native export path) |
| ASCII | Mermaid | system-visualizer | High (structure preserved) |

## Integration

This task integrates with:
- **excalidraw-engineer** agent: For Excalidraw and SVG targets
- **system-visualizer** agent: For Mermaid and ASCII targets
- **visual-chief** agent: Routes conversion to correct specialist

---

_Task Version: 1.0.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
_Last Updated: 2026-03-28_
_Compliant: Yes_
