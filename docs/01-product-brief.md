# Product Brief

## One-line summary

Gallery App is a personal, developer-focused project launcher that turns a scattered set of work and personal project links into a visually coherent, searchable gallery.

## Problem

Projects are often spread across local folders, deployment URLs, repositories, documentation pages, and team tools. A conventional portfolio is optimized for presentation, while a project-management tool is too large for simply opening and organizing projects. Gallery App fills the gap with a private-feeling personal workspace that is quick to scan and useful every day.

## Primary user

The primary user is the owner of the workspace: a full-stack developer who wants one place to find and open active, completed, personal, and experimental projects.

The interface should feel like a personal tool first and a public portfolio second. It must support practical navigation without requiring the user to maintain a database or an admin panel during the first release.

## Core jobs to be done

1. When I need to open a project, I want to find it quickly without remembering which service hosts it.
2. When I have work and personal projects together, I want to distinguish them at a glance.
3. When I return to the hub, I want to see what is active or recently updated.
4. When I share the hub, I want the interface to communicate a clear developer identity without exposing links that should remain private.
5. When I add a project, I want to update one typed data source rather than operate a management system.

## Value proposition

Gallery App provides the speed of a bookmark launcher, the structure of a small dashboard, and the visual polish of a personal website—without the operational cost of a full application backend.

## Experience principles

### Fast before comprehensive

The first interaction should help the user open a project, not read a long biography or navigate a complex hierarchy.

### Curated before crowded

Cards should show the few details that help identification: title, one-line description, category, status, stack, and useful links.

### Expressive but legible

Gradients and neon accents create character. Text, focus states, and action hierarchy must remain clear above the visual effects.

### Shell and content belong together

The sidebar and header should share the same tinted glass surfaces, borders, glow logic, and background context as the project grid. Plain white panels that visually detach from the page are not acceptable.

### Static first, extensible later

Version one should stay simple, but the content model and UI boundaries should not block a later API, authentication layer, or database.

## Success signals

- The owner can reach any active project in one or two interactions.
- A new project can be added by editing one data source and redeploying.
- The interface remains understandable in both themes.
- The visual system feels intentional across the shell, cards, controls, and states.
- The product stays small enough to maintain without a dedicated operations workflow.

## Explicit non-goals for v1

- Task, milestone, or sprint management.
- Time tracking, issue tracking, or project analytics.
- Team collaboration and comments.
- User accounts or role management.
- Database-backed editing from the UI.
- A CMS or admin dashboard.
- Automatic synchronization with GitHub, Vercel, or other services.

