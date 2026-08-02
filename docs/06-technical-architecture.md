# Technical Architecture

## Recommended implementation

Use a small Next.js App Router application with TypeScript and Tailwind CSS. Keep the first release static-first and component-driven.

Recommended supporting tools:

- `next-themes` or an equivalent small theme solution for persistent light/dark mode.
- `lucide-react` or one consistent icon package.
- A motion library only where the interaction benefits from it; CSS transitions are enough for most states.
- No database, authentication provider, API layer, or CMS in v1.

The stack recommendation is intentionally familiar and deployable, but the documentation does not require a specific package version until the project is scaffolded.

## Runtime boundaries

```text
Static project data
        │
        ▼
Pure selectors / filters ───────► Search + category + status state
        │                                      │
        ▼                                      ▼
Project card view ◄─────────────── Project grid / empty state
        │
        ▼
External project, GitHub, or docs links
```

### Data layer

Owns the typed project collection and small static content such as owner identity and quick links.

### Domain utilities

Owns pure functions for filtering, searching, sorting, grouping, and determining visible actions. These functions should not depend on React or browser APIs.

### Presentation layer

Owns the shell, navigation, cards, controls, states, and visual tokens. It should consume the domain data without embedding project-specific content in markup.

### Client interaction layer

Owns only the interactions that need browser state: theme selection, search input, filter selection, mobile drawer state, and optional animated transitions. Keep the rest server-renderable when using Next.js.

## Rendering strategy

Recommended default:

- Render static identity, layout, and initial project content on the server.
- Use a small client boundary for search/filter state and theme switching.
- Keep project data importable from both server and client code without browser-only side effects.
- Do not make the entire application a client component just because search or theme switching is interactive.

If a simple static React implementation is chosen instead, preserve the same domain/presentation separation so migration to Next.js remains straightforward.

## Suggested project structure

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   └── not-found.tsx (optional)
├── components/
│   ├── layout/
│   │   ├── app-shell.tsx
│   │   ├── sidebar.tsx
│   │   └── topbar.tsx
│   ├── discovery/
│   │   ├── search-input.tsx
│   │   ├── filter-bar.tsx
│   │   └── project-grid.tsx
│   ├── project/
│   │   ├── project-card.tsx
│   │   ├── status-badge.tsx
│   │   └── stack-tags.tsx
│   └── ui/
│       ├── button.tsx
│       ├── glass-panel.tsx
│       └── empty-state.tsx
├── content/
│   ├── owner.ts
│   ├── projects.ts
│   └── quick-links.ts
├── lib/
│   ├── project-filters.ts
│   ├── project-utils.ts
│   └── external-links.ts
└── types/
    └── project.ts
```

The exact folder names can change during implementation, but the boundaries should remain recognizable.

## State model

Minimal v1 UI state:

```ts
type GalleryViewState = {
  query: string;
  category: "all" | "work" | "personal" | "experiment";
  status: "all" | "live" | "in-progress" | "paused" | "archived";
};
```

Rules:

- Default view excludes archived projects unless explicitly selected.
- Search is case-insensitive and whitespace-normalized.
- Filter logic is deterministic and testable without rendering a component.
- URL query parameters are optional for v1. Add them if shareable filtered views or browser-history behavior becomes important.

## Data ownership

The content module is the source of truth for project entries. UI components must not maintain duplicate project arrays.

For v1, changes follow this path:

```text
Edit typed content → run checks → build → deploy
```

Future path if needed:

```text
Database/API → validated adapter → same Project type → same selectors/components
```

## Security and privacy

- Never store secrets, API keys, internal credentials, or private tokens in the repository.
- Treat project URLs as external input even though they are maintained by the owner.
- Avoid rendering raw HTML from project descriptions.
- Use safe external link attributes when opening a new tab.
- Decide whether work projects are private before deploying the hub publicly.
- If private content becomes a requirement, add authentication before adding a database-backed editor.

## Extension points

The architecture should allow these future additions without rewriting the card/grid UI:

- API-backed projects.
- Authenticated private mode.
- Tags beyond the initial category/status filters.
- Project detail pages.
- GitHub/deployment metadata.
- Admin editing.

These are extension points, not v1 commitments.

