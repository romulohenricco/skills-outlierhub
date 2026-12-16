# Prompt Quality Checklist

> Used by: `tasks/design-prompt.md` (loop-designer)
> Validates that the image and video prompts meet the criteria for seamless loop generation.

## Required Checks

- [ ] Contains "seamless loop" or "perfect endless loop"
- [ ] Motion description present and aligned with brief style
- [ ] Camera instruction present (static/orbit/drift/push)
- [ ] Negative prompt present
- [ ] Aligned with approved brief
- [ ] Aspect ratio 16:9 specified
- [ ] No reference to people or text

## Criteria by Prompt Type

### Image Prompt (SCDS)

- Subject clear and descriptive
- Context/background defined
- Design style specified
- Shot/composition provided
- No mention of movement (image is static)

### Video/Animation Prompt

- Type of movement described (flow, drift, pulse, orbit)
- Movement speed indicated (slow, gentle, subtle)
- Movement direction when applicable
- Reference to "seamless loop" or "perfect endless loop"
- Camera behavior defined

### Negative Prompt

- "people, faces, text, watermark, logo" always included
- "sudden movements, fast motion" for subtle loops
- "static, frozen" to avoid frames without movement

## Reference Examples

```
# Image prompt (good)
"Abstract flowing particles in deep blue and cyan tones, dark background,
 ethereal atmosphere, 16:9 aspect ratio, cinematic lighting, no people, no text"

# Video prompt (good)
"Gentle floating particles drifting slowly upward in a perfect endless loop,
 subtle pulsing glow, static camera, smooth continuous motion, 5 seconds"

# Negative prompt (good)
"people, faces, hands, text, watermark, logo, sudden movements, jerky motion,
 static frames, glitch, noise, grain"
```

## Verdict

- **VALID:** All 7 checks approved
- **INVALID:** Correct prompts before proceeding to generation
