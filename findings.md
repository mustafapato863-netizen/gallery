# Gallery App — Findings and Context

## Source Context

This document captures the trusted product decisions available from the referenced Personal Hub conversation. The earlier conversation included attached visual references, but those image contents were not available in the current context. Therefore, the visual direction is documented precisely at the level supported by the conversation, while exact token values remain provisional until the reference assets are copied into this project.

## Product Direction

The product is a personal project hub / launcher. It should collect work and personal projects in one place and make opening them quick. It is closer to a curated personal gallery or dashboard than to a project-management system.

The user explicitly clarified that the intended perspective is a full-stack developer's personal software workspace, not an HR or payroll dashboard.

## Confirmed UI Direction

- Dashboard-style layout.
- Sidebar navigation.
- Header with identity, search, theme control, and quick actions as needed.
- Project cards with clear hierarchy.
- Search and filters.
- Work and personal project categories.
- Status labels such as Live, In Progress, Paused, or Archived.
- Project links such as Open Project, GitHub, documentation, or demo when available.
- Light and dark modes.
- Gradients, neon accents, and glassmorphism as the dominant visual character.
- Sidebar and header should use the same glass/gradient treatment as the content area instead of appearing as plain white surfaces.

## Confirmed Scope Boundaries

The first release should not grow into a large management suite. The earlier direction favored:

- No database in the first version.
- No login in the first version.
- No backend in the first version.
- Project data stored in a typed local module or JSON-like source.
- Additions made by adding a new project object.

These are release-one constraints, not permanent product limitations.

## Suggested Initial Project Shape

```ts
type Project = {
  id: string;
  title: string;
  description: string;
  category: "work" | "personal" | "experiment";
  status: "live" | "in-progress" | "paused" | "archived";
  url?: string;
  githubUrl?: string;
  docsUrl?: string;
  stack: string[];
  featured?: boolean;
  updatedAt?: string;
};
```

## Provisional Visual Tokens

These values are documentation placeholders for implementation discussions. They are not claimed to be extracted from the unavailable reference images.

| Token | Light direction | Dark direction |
|---|---|---|
| Page background | cool lavender/blue tint | deep indigo/navy base |
| Main accent | electric violet | electric violet |
| Secondary accent | cyan/teal | cyan/teal |
| Highlight | magenta/pink | magenta/pink |
| Surface | translucent white with colored tint | translucent indigo/navy glass |
| Border | low-opacity accent or neutral | low-opacity neon/white |
| Text | deep slate | near-white |
| Muted text | slate-blue | lavender-gray |

## Constraints and Risks

1. Exact palette values cannot be validated until the approved reference images or the earlier design kit are placed in this project.
2. Publicly exposing work-project URLs may be inappropriate; project visibility needs an explicit policy before deployment.
3. Glassmorphism can reduce contrast and increase visual noise; accessibility checks are required for text, badges, focus rings, and controls.
4. Static data is intentionally simple, but the data contract should avoid blocking a future database/API migration.

## Implementation Setup Findings — 2026-08-03

- The project root already contains the documentation baseline and no application package/configuration files.
- The documented stack explicitly supports a Next.js App Router application with TypeScript and Tailwind CSS.
- The initial implementation should create only the root app shell and a minimal starter page; the full visual system and Gallery App UI remain deferred.
- `task_plan.md`, `findings.md`, and `progress.md` already exist, so implementation notes are being appended rather than replacing their documentation history.

## Full App Visual Reference Findings — 2026-08-03

- The supplied references define a single-screen personal developer project hub named “My Project Hub,” with the owner identity shown as Ahmed and initials `AN`.
- Desktop shell: a persistent left sidebar, a slim top navigation bar, a three-column project/content area, and a right insights rail. The sidebar and topbar share the same glass treatment as cards.
- Dark mode uses deep navy/indigo surfaces with violet primary accents, cyan secondary accents, pink/green/orange status accents, thin translucent borders, and soft glow. Light mode keeps the same hierarchy with an off-white/lavender base and high-opacity white surfaces.
- Main content: welcome hero, short supporting copy, compact search field, category segmented controls, sort control, six project cards, a quote strip, and right-rail cards for summary metrics, top technologies, and quick actions.
- Card behavior: each project exposes category/icon, status badge, title, short description, stack chips, primary project action, GitHub action, and bookmark affordance. Status is communicated with text and color together.
- Responsive interpretation: collapse the left sidebar and right rail on smaller screens, keep search/filter controls full-width, and preserve the project grid as one column on phones, two on medium screens, and three on wide screens.
- Visual constraints: use Lucide icons rather than emoji glyphs, keep interaction targets at least 44px, maintain visible focus rings, respect reduced motion, and avoid excessive blur where it harms contrast.

## Full App Implementation Findings — 2026-08-03

- Implemented the complete dashboard as a client interaction boundary around static server-importable content. Search, filters, sorting, bookmarks, focus mode, theme switching, mobile navigation, and honest unavailable-link feedback all live in the presentation layer.
- The installed `lucide-react` package does not export brand icons named `Github` or `Linkedin`; supported outline icons (`GitBranch` and `UserRound`) are used while keeping the visible action labels unchanged.
- The hero illustration is CSS/SVG-icon based rather than a copied raster asset, so the app remains self-contained and the supplied reference images remain design references only.
- The right insights rail collapses into a compact summary strip below the desktop breakpoint; the sidebar becomes a focus-trapped-by-layout mobile drawer with an overlay and explicit close control.

## Navigation and Settings Findings — 2026-08-03

- The visible navigation is now route-backed instead of scroll-only, so each major section has a stable URL and active navigation state.
- Settings and bookmarks use browser storage with safe default snapshots for server rendering; no database or authentication was added.
- Native select menus were the primary visual mismatch in the supplied screenshot. Replacing them with themed popover menus keeps status and sort controls inside the glass system.
- Next.js static prerendering requires a Suspense boundary around the interactive `useSearchParams` project list; route-level boundaries now preserve static builds.

## Project Management and Not-Found Findings - 2026-08-03

- The typed `Project` model already contains the fields needed for a local editor: identity, description, category, status, stack, accent, icon, and optional live/repository/docs URLs.
- Existing cards and the details modal already use the settings store for per-project live/repository link overrides, so CRUD should preserve those settings instead of duplicating link state.
- The static `src/content/projects.ts` collection will remain the default seed. A browser-only project store will layer local add/edit/delete changes over that seed without introducing backend infrastructure.
- The Projects route is the correct management surface; home, bookmarks, categories, and timeline should consume the same store so changes are reflected consistently.
- A global `src/app/not-found.tsx` can reuse the existing shell and visual tokens while providing safe navigation back to the hub and project collection.

## Comprehensive UI/UX Polish Findings - 2026-08-03

- The UI/UX design search recommends a motion-driven portfolio grid: visual project surfaces first, fast filtering, and restrained motion that supports exploration.
- The supplied archive screenshot is actually the bookmark affordance at the bottom-right of a card. It currently competes with the adjacent GitHub button because its border, fill, and active treatment do not share the same control geometry.
- Project cards already have typed identity, status, stack, and links, but no cover field. A cover should be optional and remain a visual enhancement, with the existing accent/icon visual acting as a reliable fallback.
- Cover images should be rendered with a fixed aspect ratio, a subtle gradient scrim, and `object-fit: cover` so images do not change card height or reduce action discoverability.
- Motion should be layered: quick control feedback (150-220ms), card hover lift/glow (220-320ms), and low-amplitude entrance animation. All non-essential motion must be disabled or reduced under `prefers-reduced-motion`.
- Preserve the existing brand palette rather than adopting the search result's neutral green palette; the project documentation and approved screenshots establish violet, cyan, pink, and status colors as the product language.
