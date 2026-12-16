# Excalidraw JSON Specification Reference

**Knowledge ID:** `excalidraw-spec`
**Version:** 1.0.0
**Last Updated:** 2026-03-28
**Sources:** docs.excalidraw.com, excalidraw/excalidraw GitHub repository
**Used By:** excalidraw-engineer, visual-chief

---

## File Structure

Every .excalidraw file is a JSON document with this top-level structure:

```json
{
  "type": "excalidraw",
  "version": 2,
  "source": "https://excalidraw.com",
  "elements": [],
  "appState": {
    "gridSize": null,
    "viewBackgroundColor": "#ffffff"
  },
  "files": {}
}
```

| Field | Type | Description |
|-------|------|-------------|
| type | string | Always "excalidraw" |
| version | number | Schema version, currently 2 |
| source | string | Generator identifier |
| elements | array | All diagram elements (shapes, text, arrows) |
| appState | object | Canvas settings |
| files | object | Embedded images (base64), keyed by fileId |

---

## Element Types

### rectangle

Standard rectangular shape. Most common container for labels.

```json
{
  "id": "rect-1",
  "type": "rectangle",
  "x": 100, "y": 100, "width": 200, "height": 80,
  "roundness": { "type": 3 }
}
```

- `roundness`: `{ "type": 3 }` for rounded corners, `null` for sharp

### ellipse

Circular or oval shape. Use for start/end nodes or status indicators.

```json
{
  "id": "ellipse-1",
  "type": "ellipse",
  "x": 100, "y": 100, "width": 100, "height": 100
}
```

### diamond

Rhombus shape. Use for decision nodes in flowcharts.

```json
{
  "id": "decision-1",
  "type": "diamond",
  "x": 100, "y": 100, "width": 120, "height": 120
}
```

### text

Standalone text or label inside a container shape.

```json
{
  "id": "text-1",
  "type": "text",
  "x": 100, "y": 125, "width": 200, "height": 30,
  "text": "My Label",
  "fontSize": 20,
  "fontFamily": 2,
  "textAlign": "center",
  "verticalAlign": "middle",
  "containerId": "rect-1",
  "originalText": "My Label",
  "lineHeight": 1.25
}
```

| Property | Values | Notes |
|----------|--------|-------|
| fontSize | number | Minimum 16 recommended |
| fontFamily | 1=Virgil, 2=Helvetica, 3=Cascadia, 4=Comic Sans | Use 2 for business |
| textAlign | "left", "center", "right" | |
| verticalAlign | "top", "middle", "bottom" | |
| containerId | string or null | Parent shape ID for labels |
| originalText | string | Same as text (used for undo) |
| lineHeight | number | Typically 1.25 |

**Positioning rule:** When `containerId` is set, Excalidraw auto-centers the text within the container. The x/y coordinates are still set but may be adjusted by the renderer.

### arrow

Connective arrow between elements.

```json
{
  "id": "arrow-1",
  "type": "arrow",
  "x": 200, "y": 140, "width": 60, "height": 0,
  "points": [[0, 0], [60, 0]],
  "startArrowhead": null,
  "endArrowhead": "arrow",
  "startBinding": {
    "elementId": "rect-1",
    "focus": 0.0,
    "gap": 5
  },
  "endBinding": {
    "elementId": "rect-2",
    "focus": 0.0,
    "gap": 5
  }
}
```

| Property | Values | Notes |
|----------|--------|-------|
| points | `[[dx, dy], ...]` | Offsets from element (x, y) |
| startArrowhead | null, "arrow", "bar", "dot", "triangle" | |
| endArrowhead | null, "arrow", "bar", "dot", "triangle" | |
| startBinding | `{ elementId, focus, gap }` | Source shape reference |
| endBinding | `{ elementId, focus, gap }` | Target shape reference |

**Binding properties:**
- `elementId`: ID of the shape the arrow connects to
- `focus`: -1.0 to 1.0 (position along target edge, 0 = center)
- `gap`: pixels between arrow endpoint and shape edge (typically 5)

### line

Multi-point line (non-arrow). Same as arrow but without arrowheads or bindings.

### freedraw

Freehand drawing. Rarely used in programmatic generation.

### image

Image element. Requires corresponding entry in the top-level `files` object.

- `fileId`: key in the `files` object

### frame

Grouping frame. Contains child elements.

- `name`: label displayed on the frame

---

## Common Properties

Every element shares these properties:

### Required

| Property | Type | Description |
|----------|------|-------------|
| id | string | Unique identifier |
| type | string | Element type |
| x | number | X coordinate (top-left corner) |
| y | number | Y coordinate (top-left corner) |
| width | number | Element width in pixels |
| height | number | Element height in pixels |

### Styling

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| strokeColor | string | "#1e1e1e" | Border/line color (hex) |
| backgroundColor | string | "transparent" | Fill color (hex or "transparent") |
| fillStyle | string | "solid" | "solid", "hachure", "cross-hatch" |
| strokeWidth | number | 2 | Line width |
| strokeStyle | string | "solid" | "solid", "dashed", "dotted" |
| roughness | number | 1 | 0=precise, 1=slight sketch, 2=sketchy |
| opacity | number | 100 | 0-100 |

### Layout

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| angle | number | 0 | Rotation in radians |
| groupIds | string[] | [] | Group membership |
| frameId | string/null | null | Parent frame |
| boundElements | array/null | null | `[{ "id": string, "type": "arrow"/"text" }]` |
| link | string/null | null | URL link |
| locked | boolean | false | Prevent editing |
| isDeleted | boolean | false | Soft delete flag |
| seed | number | (random) | Randomization seed |
| version | number | 1 | Edit version counter |
| versionNonce | number | (random) | Random nonce |

---

## Critical Patterns

### Pattern 1: Text Inside Shape (Label Pattern)

To place text inside a shape, BOTH elements must reference each other:

1. **Shape** has `boundElements: [{ "id": "text-id", "type": "text" }]`
2. **Text** has `containerId: "shape-id"`

Missing either side breaks the label binding.

### Pattern 2: Arrow Binding (Bidirectional)

When an arrow connects two shapes, THREE elements are involved:

1. **Arrow** has `startBinding: { elementId: "source-shape-id", ... }`
2. **Arrow** has `endBinding: { elementId: "target-shape-id", ... }`
3. **Source shape** has `boundElements: [{ "id": "arrow-id", "type": "arrow" }]`
4. **Target shape** has `boundElements: [{ "id": "arrow-id", "type": "arrow" }]`

Missing any of these four references breaks the arrow connection.

### Pattern 3: Grouping

Elements belong to the same group by sharing a `groupIds` entry:

```json
{ "id": "a", "groupIds": ["group-1"], ... },
{ "id": "b", "groupIds": ["group-1"], ... },
{ "id": "c", "groupIds": ["group-1"], ... }
```

Groups can be nested by adding multiple entries to `groupIds`.

---

## Z-Order

Elements render in array order: first element = back, last element = front. Place shapes first, then labels, then arrows on top.

Recommended order:
1. Background frames
2. Shape elements (rectangles, ellipses, diamonds)
3. Text labels
4. Arrows and lines
5. Annotations
