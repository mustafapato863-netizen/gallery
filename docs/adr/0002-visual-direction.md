# ADR 0002: Use Gradients, Neon Accents, and Glassmorphism

- Status: accepted
- Date: 2026-08-02
- Scope: v1 visual identity

## Context

The approved direction for Personal Hub favored gradients and neon color, with glass-like surfaces applied to the interface shell and content. A plain white sidebar/header would visually separate the application shell from the project content and would not match the intended character.

## Decision

Use a gradient-led, neon-accented glassmorphism system for both light and dark modes.

- The page background uses layered gradients.
- Sidebar, header, filters, and cards use coordinated translucent/tinted surfaces.
- Neon accents are reserved for active, focused, selected, highlighted, or primary elements.
- Light mode uses cool tinted off-whites; dark mode uses deep indigo/navy rather than pure black.
- Accessibility and reduced-transparency fallbacks are required.

## Consequences

Positive:

- Strong, recognizable personal identity.
- Visual consistency between shell and content.
- Clear room for featured projects and active states.

Trade-offs:

- Transparency and gradients increase contrast-testing complexity.
- Excessive glow can reduce readability and performance.
- Exact token values must be validated against the approved reference images.

## Revisit when

- The reference images are added to the project.
- Accessibility review finds repeated contrast or focus problems.
- A simpler public-portfolio mode is introduced.

