# ADR 0001: Start with Static Typed Project Data

- Status: accepted
- Date: 2026-08-02
- Scope: v1 architecture

## Context

The core problem is fast access to a curated set of projects. A database, authentication system, and admin panel would add operational work before the basic gallery experience is proven. The project list is expected to change infrequently enough that a typed content module is practical for the first release.

## Decision

Use static, typed project data for v1. Keep the UI and domain selectors independent from the storage mechanism so a later adapter can return the same `Project` shape.

The v1 content workflow is:

```text
Edit content module → type/lint/test → build → deploy
```

## Alternatives considered

### Database + admin UI

Deferred because it would introduce authentication, migrations, validation, hosting, and permissions before those capabilities are required.

### CMS

Deferred because the content volume and editing frequency do not justify an additional service in v1.

### Plain untyped JSON

Rejected because category, status, link, and optional-field errors would be easier to introduce and harder to catch.

## Consequences

Positive:

- Very small operational surface.
- Fast local development and deployment.
- Easy code review for project changes.
- Clear migration seam through the `Project` type.

Trade-offs:

- Content changes require a build and deployment.
- No non-technical editing workflow.
- Private/public visibility needs deliberate build-time handling.

## Revisit when

- Projects need frequent editing by someone who does not modify code.
- Multiple users need separate collections.
- Private work projects require authentication.
- External integrations or audit history become product requirements.

