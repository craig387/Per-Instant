---
name: frontend-design
description: >-
  Design and build high-quality, distinctive frontend interfaces — landing
  pages, marketing sites, web apps, dashboards, and UI components. Use this
  skill whenever you are creating or substantially restyling user-facing HTML,
  CSS, React/Vue/Svelte components, or any visual web interface, and you want
  the result to look intentional, polished, and production-grade rather than
  generic or templated. Triggers on: "build a landing page", "design a UI",
  "make this look better", "redesign", "style this component", "create a
  hero section", "improve the visual design", "make it look premium".
---

# Frontend Design

Build interfaces that look like a thoughtful designer made deliberate choices —
not like a default framework template. The goal is work that feels
**intentional, cohesive, and distinctive**.

## How to use this skill

1. **Understand the context first.** What is this? Who is it for? What is the
   single most important action or message? A fintech dashboard, a punchy DTC
   landing page, and a developer tool each demand a different visual language.
   Match the design to the product's actual character.
2. **Commit to a point of view.** Generic is the enemy. Pick a clear aesthetic
   direction (e.g. editorial, brutalist, warm-minimal, technical, luxe) and
   follow it consistently through type, color, spacing, and motion.
3. **Design the system, then apply it.** Define tokens (color, type scale,
   spacing, radius, shadow) up front and reuse them. Consistency is what reads
   as "designed."
4. **Sweat the details.** Alignment, optical spacing, hover/focus states,
   transitions, empty states, and responsive behavior separate polished work
   from rough drafts.

## Core principles

### Typography
- **Use a real type scale**, not arbitrary sizes. A modular scale (e.g. 1.25×
  or 1.333× ratio) gives harmonious steps. Limit yourself to ~5–7 sizes.
- **Pick fonts with intent.** A distinctive display face for headings paired
  with a highly legible body face reads as considered. Avoid defaulting to
  system-ui for everything unless that's a deliberate choice.
- **Control line-height and measure.** Body text: 1.5–1.7 line-height, 60–75
  characters per line. Headings: tighter (1.05–1.2).
- **Set weight contrast.** Bold headings against regular body creates
  hierarchy. Use letter-spacing tightening on large display text.

### Color
- **Anchor on a palette, not random hues.** Choose one primary, one or two
  supporting/accent colors, and a neutral ramp. Derive tints/shades
  systematically.
- **Use a proper neutral ramp** (not pure `#000`/`#fff` for everything). Warm
  or cool grays give a richer feel; near-black text (`#111`–`#1a1a1a`) is
  softer than pure black.
- **Ensure contrast.** Meet WCAG AA (4.5:1 for body text, 3:1 for large text).
  Test both light and dark if you support both.
- **Accent sparingly.** One confident accent color used for key actions beats
  a rainbow. Let the neutrals carry most of the surface.

### Layout & spacing
- **Use a consistent spacing scale** (e.g. 4px base: 4, 8, 12, 16, 24, 32, 48,
  64, 96). Never eyeball one-off margins.
- **Establish a grid and generous whitespace.** Crowded layouts read as cheap.
  Give hero sections and section breaks room to breathe.
- **Create rhythm and hierarchy.** Vary section density; align to a shared
  vertical rhythm; use max-width containers (e.g. 1100–1280px) so content
  doesn't sprawl on wide screens.
- **Respect visual alignment**, not just code alignment — optical adjustments
  matter for icons, punctuation, and mixed-size elements.

### Depth, texture & finish
- **Shadows should be soft and layered**, not a single harsh drop. Use subtle,
  multi-stop shadows that mimic real light. Keep them consistent per elevation
  level.
- **Radius with intent.** Pick a radius scale and stick to it. Mixed random
  radii look accidental.
- **Add subtle texture where it fits** — gradients, grain, subtle borders,
  glassmorphism — but only if it serves the aesthetic. Restraint reads as
  premium.

### Motion
- **Animate with purpose.** Micro-interactions on hover/focus/press, smooth
  reveals on scroll, and eased transitions (150–300ms, `ease`/custom cubic-
  bezier) make an interface feel alive and responsive.
- **Respect `prefers-reduced-motion`.** Always provide a reduced-motion path.
- **Don't over-animate.** Motion should guide attention, not distract.

### Interaction & states
- Every interactive element needs visible **hover, focus-visible, active, and
  disabled** states. Focus states must be keyboard-accessible.
- Design **empty, loading, and error states**, not just the happy path.
- Ensure touch targets are ≥44px and the layout is fully responsive.

## Anti-patterns to avoid
- Unstyled or barely-styled default components that scream "framework default."
- Pure `#000` on pure `#fff` with no neutral ramp.
- Inconsistent spacing, mismatched radii, and one-off font sizes.
- Harsh single-layer box-shadows on everything.
- Center-everything layouts with no hierarchy.
- Rainbow of accent colors with no dominant neutral.
- Cramped sections with no whitespace.
- Missing hover/focus states and no responsive breakpoints.

## Workflow checklist
Before considering frontend work done, verify:
- [ ] Clear aesthetic point of view, applied consistently
- [ ] Type scale, font pairing, line-height, and measure are deliberate
- [ ] Cohesive palette with a real neutral ramp and one confident accent
- [ ] Consistent spacing scale, grid, and generous whitespace
- [ ] Consistent radius and layered, soft shadows
- [ ] Purposeful, eased motion with `prefers-reduced-motion` support
- [ ] All interactive states (hover/focus-visible/active/disabled) present
- [ ] Empty/loading/error states designed
- [ ] Fully responsive; accessible contrast and keyboard navigation
- [ ] Nothing looks like an untouched default template
