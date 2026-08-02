# Component Specification

## Component principles

- Components own behavior, not content duplication.
- Project data is passed into reusable card components.
- Visual tokens are centralized; individual components should not invent unrelated colors.
- Every interactive component needs keyboard, hover, focus, and disabled/missing-data behavior where relevant.
- Decorative gradients and glow layers are non-semantic and should not interfere with pointer or screen-reader behavior.

## App shell

### `AppShell`

Responsibilities:

- Establish the page background and decorative gradient layers.
- Provide the layout relationship between sidebar, header, and main content.
- Expose theme context if the chosen implementation uses a provider.

States:

- Desktop persistent sidebar.
- Tablet compact or collapsible sidebar.
- Mobile drawer or compact navigation.
- Reduced-transparency fallback.

### `Sidebar`

Responsibilities:

- Identify the product and owner.
- Provide navigation to the primary project groupings.
- Show the active section.

Rules:

- Use the same tinted glass surface as the header and content panels.
- Active state combines background, border, text, and icon change; do not rely on color alone.
- On mobile, trap focus only while the drawer is open and restore focus to the trigger on close.

### `Topbar`

Responsibilities:

- Show the current page title or greeting.
- Host search and theme controls.
- Remain visually connected to the sidebar and page background.

Rules:

- Search should have a visible label or an accessible name.
- Keep the primary action reachable at narrow widths.
- Do not allow the header to become a separate white strip.

## Discovery components

### `SearchInput`

- Searches title, description, category, status, and stack.
- Has a clear button when non-empty.
- Supports `Escape` to clear or dismiss an active command-style overlay if one is added later.
- Uses a real input element with a label or `aria-label`.

### `FilterBar`

- Provides category filters and optional status filters.
- Selected filters have text plus visual treatment.
- Filter controls are buttons or links, not non-semantic `div` click targets.
- Includes a reset action when state differs from the default.

### `ProjectGrid`

- Receives the already-filtered collection or owns filtering through a small hook; choose one owner and keep it consistent.
- Renders a stable empty state when the collection is empty.
- Uses responsive CSS grid rather than fixed card widths that cause overflow.

## Project components

### `ProjectCard`

Recommended content order:

1. Category and status.
2. Title.
3. Description.
4. Stack tags.
5. Optional updated date.
6. Primary and secondary actions.

Rules:

- The title is the visual anchor.
- The primary action is the clearest button.
- Optional actions are rendered only when URLs exist.
- Card focus behavior should be predictable; do not make the entire card a hidden link while also placing nested links inside it.
- A featured card can use a stronger gradient or larger layout, but it must remain semantically the same project type.

### `StatusBadge`

Status vocabulary:

- `Live`: a usable public or internal destination is available.
- `In Progress`: active development.
- `Paused`: intentionally inactive but retained.
- `Archived`: historical; hidden from the default view unless explicitly included.

Use text plus color/icon. Avoid status words that imply a guarantee the data cannot support.

### `StackTag`

- Short, consistent labels.
- Wrap safely on narrow cards.
- Decorative styling must not overpower the project title.

## Utility components

### `ThemeSwitcher`

- Offers light, dark, and optionally system behavior.
- Has a clear accessible label and current state.
- Avoids a flash of the wrong theme during initial render when using client-side theme persistence.

### `EmptyState`

Variants:

- No projects configured.
- No search/filter matches.
- Optional unavailable/archived view.

Each variant should state what happened and provide the next useful action, usually clearing filters or adding a project to the data source.

### `ExternalLink`

- Uses descriptive action text.
- Opens in a new tab only when that is the intended behavior.
- When opening a new tab, use safe `rel` attributes and a visual or accessible indication where useful.

## State matrix

| Component | Rest | Hover | Focus | Selected | Disabled/missing |
|---|---|---|---|---|---|
| Sidebar item | muted glass | brighter surface | clear neon ring | accent surface + text | not shown unless needed |
| Filter | neutral glass | border glow | visible ring | primary tint + selected semantics | not applicable |
| Primary action | gradient accent | brighter gradient | outer ring + contrast | same as hover only while active | omit if URL missing |
| Project card | calm surface | slight lift/glow | visible card/action focus | featured/active accent | empty state instead of broken card |
| Theme switcher | neutral surface | accent border | visible ring | icon + state label | not applicable |

