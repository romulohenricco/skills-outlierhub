# Brief Completeness Checklist

> Used by: `tasks/intake-brief.md` (loop-chief)
> Validates that the loop briefing contains all required fields before proceeding.

## Required Fields

- [ ] Style defined (particles/water/smoke/cityscape/abstract/nature/tech/nebula)
- [ ] Mood/atmosphere defined
- [ ] Color palette defined
- [ ] Usage type defined (hero/section/footer/internal)
- [ ] Tier defined (premium/standard/budget/auto)
- [ ] Quantity defined

## Optional Fields

- [ ] Visual reference provided (URL or description)
- [ ] Camera instruction specified (static/orbit/drift/push)
- [ ] Motion type detailed
- [ ] Additional notes

## Validation Rules

1. If tier = "auto", the system selects based on page_type via `data/tier-config.yaml`
2. If colors not specified, loop-designer defines palette based on style and mood
3. Camera default is "static" when not provided
4. Visual reference is recommended for premium tier, but not required

## Verdict

- **COMPLETE:** All 6 required fields filled
- **INCOMPLETE:** Request missing fields before proceeding
