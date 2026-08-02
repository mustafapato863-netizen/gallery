# Gallery App

Gallery App is a personal project hub for a full-stack developer. It brings work projects, personal projects, experiments, and useful links into one fast, curated interface.

The first release is deliberately small: a polished launcher/gallery with typed project data, search, filters, project cards, responsive layout, and light/dark themes. It is not intended to become a full project-management system in v1.

## Product direction

- Dashboard-style personal workspace.
- Gradient color, neon accents, and glassmorphism.
- Coordinated visual treatment across the page background, sidebar, header, and cards.
- Dark and light modes with readable contrast in both.
- Quick access to project URLs, GitHub, documentation, and demos.
- Work and personal projects kept distinct through categories and filters.

## Release-one boundaries

The first implementation should use static, typed project data. There is no required backend, database, authentication flow, admin panel, or project-management workflow in v1.

The data model should still be clean enough to migrate later to an API or database without redesigning the UI.

## Documentation map

| Document | Purpose |
|---|---|
| [Product brief](docs/01-product-brief.md) | Product intent, audience, value, and success criteria |
| [Scope and requirements](docs/02-scope-and-requirements.md) | Functional requirements, non-goals, and acceptance criteria |
| [Information architecture](docs/03-information-architecture.md) | Page structure, navigation, responsive behavior, and states |
| [Visual system](docs/design/04-visual-system.md) | Themes, gradients, glass surfaces, tokens, and motion |
| [Component specification](docs/design/05-component-spec.md) | Component responsibilities, states, and interaction rules |
| [Technical architecture](docs/06-technical-architecture.md) | Recommended stack, boundaries, rendering, and folder structure |
| [Data contract](docs/07-data-contract.md) | Typed project shape, validation rules, and example entries |
| [Implementation plan](docs/08-implementation-plan.md) | Sequenced build plan with definition of done |
| [Quality and accessibility](docs/09-quality-accessibility-performance.md) | Testing, accessibility, performance, and visual QA |
| [Deployment and maintenance](docs/10-deployment-and-maintenance.md) | Environment, deployment, privacy, and maintenance guidance |
| [ADR 0001](docs/adr/0001-static-first-architecture.md) | Why v1 is static-first |
| [ADR 0002](docs/adr/0002-visual-direction.md) | Why gradients, neon, and glassmorphism are the design language |

## Design assets

- Logo concept v1: `assets/brand/gallery-app-logo-concept-v1.png`
- Icon-only concept v1: `assets/brand/gallery-app-icon-v1.png`

These are exploratory raster concepts for visual direction. If approved, create a clean SVG/vector version before using the icon as the production favicon or responsive brand mark.

## Source-of-truth rules

1. Product scope lives in `docs/02-scope-and-requirements.md`.
2. Visual decisions live in `docs/design/04-visual-system.md`.
3. The project data contract lives in `docs/07-data-contract.md`.
4. Any change that affects these boundaries should be recorded in an ADR or in the relevant document's decision log.
5. Exact color values are provisional until the approved reference images or design kit are copied into this project.

## First-release definition of done

- A visitor can identify the owner and purpose of the hub within a few seconds.
- A visitor can search projects by title, description, stack, or category.
- A visitor can filter by category and status.
- Each project card clearly exposes the primary destination when one exists.
- The layout works on mobile, tablet, and desktop widths.
- Light and dark themes preserve hierarchy, readable text, visible focus, and usable controls.
- The sidebar and header use the same visual language as the content area.
- No project card shows a broken or misleading action.
- The site passes the documented lint, type, build, accessibility, and smoke checks.

## Current status

This folder currently contains the product and engineering documentation baseline. Implementation-specific decisions that depend on the final project assets, project list, and exact reference images are intentionally marked as open or provisional.
