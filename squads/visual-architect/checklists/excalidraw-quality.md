# Excalidraw Quality Checklist

**Checklist ID:** `excalidraw-quality`
**Version:** 1.0.0
**Last Updated:** 2026-03-28
**Used By:** excalidraw-engineer, visual-chief
**Gate ID:** VA-QG-001

---

## When to Use

Run this checklist BEFORE delivering any .excalidraw JSON output. It validates structural integrity, binding correctness, design system compliance, and layout quality.

---

## 1. JSON Structure (BLOCKING)

- [ ] File has `"type": "excalidraw"` at top level
- [ ] File has `"version": 2` at top level
- [ ] `elements` is a valid array
- [ ] `appState` object is present with `viewBackgroundColor`
- [ ] `files` object is present (even if empty `{}`)
- [ ] JSON parses without errors (valid JSON)

**If ANY fails: STOP. Fix before proceeding.**

---

## 2. Element IDs (BLOCKING)

- [ ] Every element has an `id` property
- [ ] All IDs are unique across the entire file
- [ ] IDs are descriptive (e.g., "stage-awareness", not "elem-1")
- [ ] No empty string IDs
- [ ] No null IDs

**If ANY fails: STOP. Duplicate or missing IDs cause rendering errors.**

---

## 3. Arrow Bindings (BLOCKING)

For EVERY arrow element in the file:

- [ ] `startBinding` has `elementId` pointing to a valid shape ID
- [ ] `endBinding` has `elementId` pointing to a valid shape ID
- [ ] The shape referenced in `startBinding.elementId` has this arrow in its `boundElements` array
- [ ] The shape referenced in `endBinding.elementId` has this arrow in its `boundElements` array
- [ ] `focus` value is between -1.0 and 1.0
- [ ] `gap` value is > 0 (typically 5)

**Bidirectional binding test:** For each arrow, trace BOTH directions:
1. Arrow -> shape (via startBinding/endBinding)
2. Shape -> arrow (via boundElements)
Both paths must resolve.

**If ANY fails: STOP. Broken bindings cause detached arrows.**

---

## 4. Text-in-Shape (Label Pattern) (BLOCKING)

For EVERY text element with a `containerId`:

- [ ] `containerId` points to a valid shape ID that exists in elements
- [ ] The referenced shape has this text in its `boundElements` array with `"type": "text"`
- [ ] Text has `textAlign` and `verticalAlign` set
- [ ] Text has `originalText` matching `text`
- [ ] Text has `fontFamily` set (1, 2, 3, or 4)
- [ ] Text has `fontSize` >= 16

**If ANY fails: STOP. Orphaned labels or broken containment.**

---

## 5. Design System (WARNING)

- [ ] Maximum 4 accent colors used (from approved palette)
- [ ] Accent colors are from: #4a9eed, #f59e0b, #22c55e, #ef4444
- [ ] Fill colors are from: #a5d8ff, #b2f2bb, #ffd8a8, #ffc9c9
- [ ] Default stroke color is #1e1e1e
- [ ] Background color is #ffffff (or transparent)
- [ ] `roughness` is 0 or 1 (never 2 for business diagrams)
- [ ] `fillStyle` is "solid" (preferred for business use)

**If any fails: WARNING. Diagram will work but violates design standards.**

---

## 6. Layout Quality (WARNING)

- [ ] No overlapping elements (coordinates do not cause visual collision)
- [ ] Consistent spacing between elements (60px horizontal, 50px vertical standard)
- [ ] Elements aligned on grid (consistent x or y values for rows/columns)
- [ ] Canvas is not excessively large (elements should be reasonably positioned)
- [ ] Z-order is logical (shapes before arrows before annotations)

**If any fails: WARNING. Layout will render but may look cluttered.**

---

## 7. Completeness (WARNING)

- [ ] All elements have required properties: id, type, x, y, width, height
- [ ] All elements have styling: strokeColor, backgroundColor, fillStyle, strokeWidth, roughness, opacity
- [ ] All elements have layout: angle (0), groupIds ([]), frameId (null), isDeleted (false)
- [ ] `points` array present on all arrow and line elements
- [ ] `endArrowhead` set on all arrow elements

---

## Score Calculation

| Category | Weight | Pass = Points |
|----------|--------|---------------|
| JSON Structure | 30 | 30 |
| Element IDs | 20 | 20 |
| Arrow Bindings | 25 | 25 |
| Label Pattern | 15 | 15 |
| Design System | 5 | 5 |
| Layout Quality | 3 | 3 |
| Completeness | 2 | 2 |
| **TOTAL** | **100** | **100** |

**Pass threshold:** 100 (all BLOCKING categories must pass)
**Review threshold:** 90 (BLOCKING pass, some WARNINGs)
**Fail threshold:** < 90 (any BLOCKING failure)

---

## Quick Validation Command

```
For manual validation:
1. Paste JSON into https://excalidraw.com
2. Verify all shapes render
3. Verify all arrows connect to shapes (drag a shape - arrow should follow)
4. Verify text labels are inside their containers
```
