# Data Contract

## Type definition

The following TypeScript contract is the recommended v1 shape:

```ts
export type ProjectCategory = "work" | "personal" | "experiment";

export type ProjectStatus =
  | "live"
  | "in-progress"
  | "paused"
  | "archived";

export type Project = {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  status: ProjectStatus;
  stack: string[];
  url?: string;
  githubUrl?: string;
  docsUrl?: string;
  imageUrl?: string;
  accent?: "violet" | "cyan" | "pink" | "green";
  featured?: boolean;
  updatedAt?: string;
};
```

## Field rules

| Field | Required | Rule |
|---|---|---|
| `id` | yes | Stable, URL-safe identifier; do not use array position |
| `title` | yes | Short human-readable project name |
| `description` | yes | One or two sentences; no raw HTML |
| `category` | yes | One of the documented category values |
| `status` | yes | One of the documented status values |
| `stack` | yes | Short labels in a deliberate display order; may be empty for a non-technical link |
| `url` | no | Primary destination; must be a complete approved URL |
| `githubUrl` | no | Repository URL when appropriate |
| `docsUrl` | no | Documentation URL when available |
| `imageUrl` | no | Optional visual; must have an accessible text alternative if used as meaningful content |
| `accent` | no | Selects an existing visual token, never an arbitrary color |
| `featured` | no | Controls optional featured placement |
| `updatedAt` | no | ISO date string or a normalized display value from a formatter |

## Example content

```ts
export const projects: Project[] = [
  {
    id: "project-manager",
    title: "Project Manager",
    description: "A workspace for managing tasks, milestones, and project progress.",
    category: "work",
    status: "live",
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    url: "https://example.com/project-manager",
    githubUrl: "https://github.com/example/project-manager",
    accent: "violet",
    featured: true,
    updatedAt: "2026-08-01",
  },
  {
    id: "personal-lab",
    title: "Personal Lab",
    description: "Small experiments for testing ideas, interfaces, and developer tooling.",
    category: "experiment",
    status: "in-progress",
    stack: ["React", "Vite"],
    accent: "cyan",
  },
];
```

The URLs in this example are placeholders and must not be treated as real project destinations.

## Normalization rules

- Trim titles, descriptions, and URLs before validation.
- Search over normalized lowercase strings.
- Deduplicate stack labels within a project.
- Keep category and status values lowercase in data; format them for display in the UI.
- Prefer ISO dates in content and format them at the presentation boundary.
- Do not infer `live` solely because a URL exists; the owner should choose the status intentionally.

## Validation expectations

At build time or in tests, validate:

- IDs are unique.
- Required strings are not empty.
- Category and status values are valid.
- Optional URLs use approved protocols, normally `https:` or an explicitly supported internal protocol.
- `featured` is boolean when present.
- `updatedAt` is parseable when present.
- No private secrets or accidental environment values appear in content.

## Visibility policy

Before the first public deployment, classify every project as one of:

- Public: safe to expose.
- Private: must not be included in a public build.
- Internal: include only when the hub is protected by an approved access mechanism.

The v1 `Project` type can add a `visibility` field if mixed public/private builds become necessary. Until then, maintain separate content files or build-time filtering rather than hiding private data only with CSS.

## Future adapter contract

If projects move to a database or API, the adapter should return the same validated `Project[]` shape. Components should not know whether a project came from a file, API, or database.

