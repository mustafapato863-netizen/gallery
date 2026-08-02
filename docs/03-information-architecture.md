# Information Architecture

## Primary shell

```text
App Shell
├── Sidebar / Navigation
│   ├── Home
│   ├── All Projects
│   ├── Work
│   ├── Personal
│   ├── Experiments (optional)
│   └── About / Links (optional)
├── Header
│   ├── Page title or greeting
│   ├── Search
│   ├── Theme switcher
│   └── Optional quick action
└── Main Content
    ├── Intro / summary
    ├── Featured project (optional)
    ├── Category and status filters
    ├── Project grid
    └── Empty state when filters return no results
```

## Information hierarchy

1. Identity and purpose.
2. Current context: active page and selected filters.
3. Featured or active projects.
4. The full project collection.
5. Supporting links and secondary metadata.

The visual hierarchy should not make the user read every card before discovering the primary action.

## Navigation model

The first release can use a single-page layout with anchored sections or client-side filtered views. The navigation should remain lightweight. A route per category is optional and should only be introduced if it improves sharing, browser history, or SEO.

### Recommended v1 behavior

- `Home` resets search and filters.
- `All Projects` shows every non-archived project.
- `Work`, `Personal`, and `Experiments` set a category filter.
- A selected navigation item has a clear visual state and accessible selected semantics where applicable.
- The current filter state remains understandable even if the user reaches it through search or a card action.

## Responsive layout

### Desktop

- Persistent left sidebar.
- Header and main content aligned to the same content grid.
- Two-to-four project columns depending on available width.

### Tablet

- Reduced sidebar width or collapsible sidebar.
- Two project columns where space permits.
- Search and filters may wrap to two rows.

### Mobile

- Sidebar becomes a drawer, compact top bar, or bottom navigation; choose one pattern during implementation and document it in the component spec.
- One project column.
- Search is full-width or prominent in the header.
- Filters become horizontally scrollable only if the scrolling affordance is clear; wrapping is preferred when it remains compact.

## Project card anatomy

```text
┌──────────────────────────────┐
│ Status / category       ⋯    │
│ Project title                │
│ One-line description         │
│ Stack tags                   │
│ Last updated (optional)      │
│ [Open Project] [GitHub]      │
└──────────────────────────────┘
```

The primary destination should be visually stronger than secondary links. Card click-through is optional; explicit action buttons are preferred for clarity and keyboard accessibility.

## Required states

- Loading: only relevant if the implementation later becomes data-driven; v1 can render synchronously.
- Populated: normal project grid.
- Search/filter empty: no matching projects with a reset action.
- No projects: setup guidance for the owner rather than a broken grid.
- Missing optional link: omit the action.
- Broken external destination: the hub cannot guarantee remote availability; keep the action label honest and avoid displaying a false `Live` state without a confirmed URL.
- Theme transition: preserve readable contrast and avoid flashing an incorrect theme during hydration if a theme library is used.

## Content rules

- Titles should be short enough to scan in a card.
- Descriptions should explain the project in one or two lines.
- Status should describe project availability or development state, not a vague mood.
- Stack tags should be concise and consistently cased.
- A project should have one primary destination whenever possible.
- Never include secrets, internal tokens, private credentials, or sensitive client data in static content.

