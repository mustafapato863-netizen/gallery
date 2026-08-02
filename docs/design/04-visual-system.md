# Visual System

## Design intent

The visual language is gradient-led, neon-accented glassmorphism. The result should feel like a personal developer workspace: expressive, modern, and slightly futuristic, but still quiet enough for daily navigation.

The effect is created by combining:

1. A tinted base background.
2. Large, soft gradient orbs behind the content.
3. Translucent surfaces with backdrop blur.
4. Low-opacity borders that define surfaces without boxing every element.
5. Neon accents reserved for focus, selection, status, and primary actions.
6. Soft shadows and glows with restraint.

## Provisional token set

The values below are a starting implementation set. They must be checked against the approved reference images when those assets become available.

### Color tokens

| Token | Light value | Dark value | Use |
|---|---|---|---|
| `--color-page` | `#F4F7FF` | `#090D1F` | Page background |
| `--color-page-alt` | `#E8EDFF` | `#11183A` | Secondary background layer |
| `--color-surface` | `rgba(255,255,255,.58)` | `rgba(20,27,64,.62)` | Glass surfaces |
| `--color-surface-strong` | `rgba(255,255,255,.78)` | `rgba(22,30,75,.82)` | Elevated surfaces |
| `--color-border` | `rgba(89,77,190,.18)` | `rgba(183,174,255,.18)` | Surface borders |
| `--color-text` | `#11162B` | `#F7F8FF` | Primary text |
| `--color-text-muted` | `#5F6680` | `#B5B9D4` | Secondary text |
| `--color-primary` | `#6D4AFF` | `#9B82FF` | Main accent |
| `--color-cyan` | `#12BFE7` | `#4DE7FF` | Secondary accent |
| `--color-pink` | `#E84C9B` | `#FF72BE` | Highlight accent |
| `--color-success` | `#0D9F78` | `#44E7B4` | Live/success state |
| `--color-warning` | `#B86A00` | `#FFC66D` | Paused/attention state |
| `--color-danger` | `#C23D64` | `#FF7C9F` | Error/unavailable state |

### Gradient tokens

```css
:root {
  --gradient-page:
    radial-gradient(circle at 10% 0%, rgba(109, 74, 255, .16), transparent 34%),
    radial-gradient(circle at 90% 8%, rgba(18, 191, 231, .14), transparent 32%),
    linear-gradient(135deg, #f4f7ff 0%, #edf0ff 52%, #f9f2fb 100%);

  --gradient-primary: linear-gradient(135deg, #6d4aff 0%, #12bfe7 100%);
  --gradient-highlight: linear-gradient(135deg, #9b82ff 0%, #ff72be 100%);
  --gradient-surface: linear-gradient(135deg, rgba(255,255,255,.70), rgba(255,255,255,.36));
}

[data-theme="dark"] {
  --gradient-page:
    radial-gradient(circle at 12% 0%, rgba(109, 74, 255, .24), transparent 30%),
    radial-gradient(circle at 88% 12%, rgba(18, 191, 231, .18), transparent 28%),
    linear-gradient(135deg, #090d1f 0%, #0d1230 54%, #1a1028 100%);

  --gradient-surface: linear-gradient(135deg, rgba(31,39,89,.74), rgba(20,24,61,.48));
}
```

### Shape, spacing, and effects

| Token family | Starting values | Guidance |
|---|---|---|
| `--radius-sm` | `10px` | Inputs, small tags |
| `--radius-md` | `16px` | Buttons, compact cards |
| `--radius-lg` | `24px` | Project cards, panels |
| `--radius-xl` | `32px` | Hero/featured surfaces |
| `--space` | `4px` base | Use a 4px rhythm; prefer 8/12/16/24/32/48px steps |
| `--blur-glass` | `20px` | Backdrop blur for primary glass surfaces |
| `--shadow-glass` | low-opacity layered shadow | Avoid heavy gray shadows in dark mode |
| `--glow-primary` | violet/cyan soft glow | Use on active/focused elements, not every card |

## Surface rules

- The page background is never a flat white or flat black in the finished experience.
- The sidebar, header, cards, and filter controls use a related tinted surface system.
- Glass surfaces need a fallback background when `backdrop-filter` is unavailable.
- Borders should be visible enough to separate surfaces but not so strong that the layout becomes a collection of boxes.
- Large glow effects stay behind content and must not reduce text contrast.
- Use a stronger surface for the active sidebar item and the featured card.

## Theme rules

### Light mode

- Use cool off-white/lavender page layers rather than pure white.
- Use dark slate text for body copy.
- Keep neon colors slightly deeper or pair them with a readable text color on controls.
- Use translucent white glass surfaces with tinted borders.

### Dark mode

- Use deep indigo/navy rather than absolute black.
- Use near-white text and lavender-gray secondary text.
- Allow neon accents to glow, but keep the glow outside the text glyphs.
- Increase border visibility slightly because dark surfaces need edge definition.

## Typography

- Use a modern sans-serif with strong readability for UI text.
- Use one display weight for the greeting or hero title; do not use decorative typography for dense metadata.
- Keep card titles visually distinct from descriptions and tags.
- Use sentence case for labels and actions.
- Avoid all-caps except for tiny, optional eyebrow labels.

## Iconography

- Use one consistent outline icon set.
- Icons support labels; they should not replace an unfamiliar action label.
- Keep icon stroke weight consistent with the selected set.
- Use icons for navigation, theme switching, external links, GitHub, search, and reset.

## Motion

- Theme changes may use a short, low-distraction transition.
- Filter changes may fade or lightly lift cards; avoid dramatic reflow animations.
- Sidebar/drawer transitions should be short and reversible.
- Respect `prefers-reduced-motion: reduce` by removing non-essential movement and glow animation.
- Never animate text continuously or make the page feel like a screensaver.

## Accessibility guardrails

- Do not use neon color alone to communicate status; pair it with text or an icon.
- Verify text contrast against the actual translucent surface, not only the base page color.
- Keep keyboard focus more visible than the resting border.
- Ensure the theme switcher has a clear accessible name and state.
- Provide an opaque-enough fallback surface for users who disable transparency.

