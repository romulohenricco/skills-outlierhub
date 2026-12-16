# Quality Rules Reference

Rules for generating production-quality, non-generic code from designs.

## Anti-AI-Slop Checklist

Common patterns that make AI-generated code look generic and low-quality.

### Typography
- NEVER default to Inter, Roboto, or Open Sans
- DO use high-contrast weight pairings: thin (100-200) headers with bold (800-900) accents
- DO preserve the original design's font choices
- If the design font is unclear, use distinctive alternatives (e.g., Geist, Plus Jakarta Sans, DM Sans)

### Colors
- NEVER use generic purple-to-blue gradients
- NEVER use `bg-gradient-to-r from-purple-500 to-blue-500` as a default
- DO extract exact colors from the source design
- DO map colors to semantic tokens (primary, secondary, accent)
- DO ensure sufficient contrast (WCAG AA: 4.5:1 for text)

### Layout
- NEVER center-align every single element
- NEVER use uniform `rounded-xl` on everything
- DO vary border-radius based on component type (buttons: rounded-md, cards: rounded-lg, avatars: rounded-full)
- DO use asymmetric layouts when the design calls for it
- DO respect the original design's alignment patterns

### Animations
- One well-orchestrated page-load animation > dozens of random animations
- Prefer subtle hover transitions (150-200ms)
- Use `transition-colors` and `transition-opacity` over `transition-all`
- If using Framer Motion: stagger children, don't animate everything simultaneously
- Always respect `prefers-reduced-motion`

### Spacing
- Avoid uniform spacing everywhere
- DO use the design's visual rhythm
- Common progression: 4, 8, 12, 16, 24, 32, 48, 64, 96 (Tailwind scale)

## Code Quality Checklist

### Component Structure
- [ ] Every component has a TypeScript props interface
- [ ] Named exports used (not default)
- [ ] One component per file
- [ ] File name matches component name (PascalCase)
- [ ] Props have sensible defaults where appropriate

### Imports Order
```tsx
// 1. React
import { useState, useEffect } from "react"

// 2. External libraries
import { motion } from "framer-motion"

// 3. shadcn/ui components
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

// 4. Local components
import { HeroSection } from "@/components/sections/HeroSection"

// 5. Utilities
import { cn } from "@/lib/utils"

// 6. Types (if separate)
import type { PageProps } from "@/types"
```

### Tailwind Usage
- [ ] No inline `style={}` attributes (use Tailwind classes)
- [ ] No CSS modules or styled-components
- [ ] Mobile-first: base classes are mobile, `md:` `lg:` for larger
- [ ] `cn()` used for conditional classes
- [ ] No `!important` overrides

## Responsive Design Checklist

### Breakpoints
- Base (0-767px): Mobile layout
- `md:` (768-1023px): Tablet layout
- `lg:` (1024-1279px): Desktop layout
- `xl:` (1280px+): Wide desktop

### Common Patterns
```tsx
// Grid that adapts
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

// Text that scales
<h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">

// Padding that breathes
<section className="py-12 md:py-16 lg:py-24">

// Container with responsive padding
<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

// Stack to row
<div className="flex flex-col md:flex-row gap-4">

// Hide/show by breakpoint
<nav className="hidden md:flex">
<button className="md:hidden">Menu</button>
```

### Navigation
- Mobile: hamburger menu with slide-out `Sheet`
- Desktop: horizontal nav with `NavigationMenu`

## Accessibility Checklist

- [ ] All `<img>` have `alt` text (or `aria-hidden="true"` if decorative)
- [ ] All interactive elements are keyboard accessible (Tab, Enter, Escape)
- [ ] Form inputs have associated `<Label>` elements
- [ ] Color is not the only way to convey information
- [ ] Focus indicators are visible (`ring` classes)
- [ ] Modals trap focus and return focus on close (shadcn Dialog handles this)
- [ ] Skip navigation link for keyboard users (optional but recommended)
- [ ] Language attribute on `<html>` tag
- [ ] Heading hierarchy is logical (h1 > h2 > h3, no skipping)

## Performance Notes

- Prefer CSS transitions over JS animations
- Use `loading="lazy"` on images below the fold
- Keep component trees shallow (avoid excessive nesting)
- Use `React.memo` only when profiling shows re-render issues
- Avoid importing entire icon libraries (tree-shake with named imports)
