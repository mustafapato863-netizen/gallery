# Quality, Accessibility, and Performance

## Quality gates

Run the checks that exist in the chosen scaffold. The final command names may change with the stack, but the gates should remain:

```text
Type check → Lint → Unit/component tests → Production build → Browser smoke test → Visual review
```

Do not claim release readiness until the relevant checks have actually run.

## Functional test matrix

| Area | Scenarios |
|---|---|
| Initial render | Empty list, one project, many projects, featured project |
| Search | Match title, description, stack, category, status; case and whitespace differences |
| Filters | All, each category, each status, reset, search + filter combination |
| Actions | Primary URL, GitHub URL, docs URL, missing optional URLs |
| Status | Live, in-progress, paused, archived default visibility |
| Themes | Initial light, initial dark, switch, persisted preference, system preference if supported |
| Responsive | Mobile, tablet, desktop, wide desktop, drawer open/close |
| Empty states | No projects, no matches, archived-only view |
| External links | Correct destination, safe new-tab behavior when used, descriptive label |

## Accessibility checklist

### Semantics

- One meaningful page heading.
- Landmark structure for navigation, header, main content, and optional footer.
- Buttons are buttons; links are links; inputs are labeled.
- Filter selection has a programmatically understandable state.
- Status is represented by text, not color alone.

### Keyboard and focus

- Every interactive control can be reached with the keyboard.
- Focus order follows the visual reading order.
- Focus indicators are visible in both themes.
- A mobile drawer traps focus only while open and restores it on close.
- `Escape` closes dismissible overlays/drawers.

### Visual accessibility

- Test text against the actual glass surface over each background state.
- Do not use glow as the only focus indicator.
- Ensure muted text remains readable.
- Check badges, tags, input placeholders, icons, and disabled/missing states.
- Respect reduced motion.
- Provide a sufficiently opaque fallback if transparency is disabled or unsupported.

## Performance checklist

- Keep the initial JavaScript boundary small.
- Prefer CSS gradients over large decorative image assets when equivalent.
- Optimize any project thumbnails and provide explicit dimensions.
- Avoid continuous glow or blur animations.
- Keep filtering as pure in-memory logic for the static list.
- Do not add a large component library for a handful of primitives without a clear benefit.
- Review bundle output after adding icons, motion, or theme dependencies.

## Visual QA checklist

Review the actual rendered page, not only the source:

- Light mode matches the approved direction.
- Dark mode matches the approved direction.
- Sidebar and header do not appear as flat white islands.
- Gradient layers do not obscure body text.
- Project card hierarchy is clear at a glance.
- Selected filters and focus states are obvious.
- Cards retain shape and spacing across viewport widths.
- Long titles, descriptions, and tag lists wrap safely.
- Empty states look intentional.
- Hover and motion effects do not reduce clarity.

## Release evidence

Keep a short release record containing:

- Date and environment reviewed.
- Commands run and their results.
- Browser/viewport coverage.
- Known deferred issues.
- Privacy review outcome for project URLs.

