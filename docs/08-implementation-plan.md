# Implementation Plan

## Phase 0 — Confirm inputs

Before scaffolding:

- Add the approved light/dark reference images or the previous design kit to the project.
- Confirm the owner display name, role label, short intro, and project list.
- Classify each project as public, private, or internal.
- Replace provisional color values with approved tokens if the reference assets define them.
- Decide whether the first version is a single-page App Router view or a static React page.

Exit criteria:

- The project list and visibility policy are known.
- Visual references are available or the provisional token set is explicitly accepted for implementation.

## Phase 1 — Scaffold the application

Tasks:

- Create the chosen project scaffold.
- Add TypeScript and formatting/linting defaults.
- Add Tailwind CSS or the selected styling layer.
- Add the content types and an initial empty project list.
- Add a basic app layout and global CSS variables.

Exit criteria:

- The app starts locally.
- A production build succeeds.
- The project folder structure matches the architecture document.

## Phase 2 — Build the visual foundation

Tasks:

- Implement light/dark color tokens.
- Implement page gradient layers.
- Implement glass surfaces and fallbacks.
- Implement typography, radii, spacing, borders, and shadow/glow tokens.
- Implement the shell: sidebar, header, and main content alignment.
- Add theme switching and persistence.

Exit criteria:

- Shell, sidebar, header, and content surfaces feel like one system.
- Both themes are usable without relying on a color-only cue.
- Focus rings and fallback surfaces are visible.

## Phase 3 — Build content and discovery

Tasks:

- Add a real `Project` type and sample content.
- Implement project cards and status badges.
- Implement category and status filters.
- Implement search normalization and matching.
- Implement empty states and reset behavior.
- Add optional GitHub/docs/primary actions.

Exit criteria:

- A project can be added by editing one content source.
- Search and filters work together predictably.
- Optional fields never create broken actions.

## Phase 4 — Responsive and accessibility pass

Tasks:

- Finalize mobile sidebar behavior.
- Test grid and controls at mobile, tablet, and desktop widths.
- Add semantic landmarks and labels.
- Check keyboard order, focus, dialog/drawer focus, and escape behavior.
- Add reduced-motion and reduced-transparency behavior where relevant.
- Validate text and control contrast on real surfaces.

Exit criteria:

- The full navigation and discovery flow works by keyboard.
- No horizontal scrolling is required for the main content.
- The interface remains understandable with motion reduced and transparency reduced.

## Phase 5 — Quality and release

Tasks:

- Run type check, lint, unit tests, build, and browser smoke checks.
- Test both themes and all empty/missing-data states.
- Validate every external URL intended for release.
- Run a final privacy review.
- Deploy a preview and review it at real viewport sizes.
- Record release notes and any deferred decisions.

Exit criteria:

- The release checklist in `docs/09-quality-accessibility-performance.md` is complete.
- The deployment follows `docs/10-deployment-and-maintenance.md`.

## Suggested implementation order

```text
Tokens → Shell → Project type/data → Card → Grid → Search/filter state
→ Empty states → Responsive behavior → Accessibility → QA → Deployment
```

## Definition of done

The feature is done when the app satisfies the first-release acceptance criteria, the documented checks pass, real project URLs have been reviewed, both themes are visually coherent, and no required v1 decision remains hidden in an implementation detail.

