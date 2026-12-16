# Draw System Architecture

**Task ID:** `draw-system`
**Pattern:** HO-TP-001 (Task Anatomy Standard)
**Version:** 1.0.0
**Last Updated:** 2026-03-28

## Task Anatomy

| Field | Value |
|-------|-------|
| **task_name** | Draw System Architecture |
| **status** | `pending` |
| **responsible_executor** | system-visualizer (agent) |
| **execution_type** | `Agent` |
| **input** | Architecture briefing (components, connections, protocols) |
| **output** | Mermaid diagram or Excalidraw JSON |
| **action_items** | 7 steps |
| **acceptance_criteria** | 6 criteria |

**Estimated Time:** 10-25 min

## Overview

Diagrams system architecture including services, databases, queues, APIs, and external integrations. Components are typed, connections are labeled with protocols, and layers are visually separated. Default output is Mermaid (embeddable in markdown). Excalidraw available for presentations.

## Input

- **architecture_briefing** (text)
  - Description: Natural language description of the system components and connections
  - Required: Yes
- **diagram_type** (string, optional)
  - Description: "flowchart" (default), "sequence", "c4-context"
- **components** (array, optional)
  - Description: Pre-identified components with types
- **output_format** (string, optional)
  - Description: "mermaid" (default) or "excalidraw"

## Output

- **architecture_diagram** (file)
  - Description: System architecture visualization
  - Format: Mermaid markdown or .excalidraw JSON
  - Destination: User-specified or chat output

## Action Items

### Step 1: Identify Components

Parse the briefing to identify all system components and classify each.

- [ ] Services (API gateway, microservices, workers, serverless)
- [ ] Data stores (databases, caches, object storage)
- [ ] Queues (message queues, event buses)
- [ ] External services (third-party APIs, SaaS tools)
- [ ] User interfaces (dashboards, mobile apps, CLIs)

### Step 2: Map Connections

For each pair of connected components, identify:

- [ ] Direction of data flow
- [ ] Protocol (REST, gRPC, GraphQL, WebSocket, webhook, SQL, pub/sub)
- [ ] Data description (optional, e.g., "user.created event")

### Step 3: Define Layers

Group components into architectural layers.

- [ ] Presentation layer (UIs, clients)
- [ ] Application layer (services, APIs, workers)
- [ ] Data layer (databases, caches, queues)
- [ ] Infrastructure layer (CDN, load balancer, monitoring)

### Step 4: Select Diagram Type

Based on what needs to be communicated, select the appropriate Mermaid diagram type.

- [ ] Flowchart TD: Architecture overview (top-down)
- [ ] Flowchart LR: Data pipeline (left-to-right)
- [ ] Sequence diagram: Request-response flows
- [ ] C4 Context: High-level system boundaries

### Step 5: Generate Diagram

Build the diagram in selected format with proper syntax.

- [ ] Mermaid: Use correct node shapes per component type
- [ ] Add subgraphs for layer separation
- [ ] Label all edges with protocols
- [ ] Mark external services distinctly

### Step 6: Check Node Limit

Verify the diagram has 15 or fewer nodes.

- [ ] If > 15 nodes: split into sub-diagrams
- [ ] Create overview diagram + detail diagrams

### Step 7: Validate

Confirm all quality criteria are met.

- [ ] All components typed (service, db, queue, api, external)
- [ ] All edges labeled with protocols
- [ ] Data direction explicit
- [ ] Layers visually separated
- [ ] Mermaid syntax renders without errors

## Acceptance Criteria

- [ ] **AC-01:** All system components identified with type classification
- [ ] **AC-02:** All connections labeled with protocol
- [ ] **AC-03:** Data flow direction is explicit on every edge
- [ ] **AC-04:** Components grouped into layers (subgraphs or spatial)
- [ ] **AC-05:** External services visually distinct from internal components
- [ ] **AC-06:** Maximum 15 nodes per diagram (split if more)

## Handoff

| Attribute | Value |
|-----------|-------|
| **Next Task** | `draw-excalidraw` (if Excalidraw requested) |
| **Trigger** | Architecture layout spec complete |
| **Executor** | excalidraw-engineer |

### Handoff Checklist

- [ ] All components listed with types and positions
- [ ] All connections with protocols documented
- [ ] Layer assignment per component
- [ ] Node count verified (max 15)

## Integration

This task integrates with:
- **system-visualizer** agent: Primary executor
- **excalidraw-engineer** agent: Receives layout spec for rich JSON generation
- **visual-chief** agent: Validates output before delivery

---

_Task Version: 1.0.0_
_Pattern: HO-TP-001 (Task Anatomy Standard)_
_Last Updated: 2026-03-28_
_Compliant: Yes_
