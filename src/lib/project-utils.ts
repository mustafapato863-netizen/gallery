import type { Project, ProjectCategory, ProjectStatus } from "@/types/project";

export type GalleryCategory = "all" | ProjectCategory;
export type GalleryStatus = "all" | ProjectStatus;
export type GalleryView = "all" | "bookmarks";
export type GallerySort = "latest" | "title" | "status";

export type GalleryFilters = {
  query: string;
  category: GalleryCategory;
  status: GalleryStatus;
  view: GalleryView;
  bookmarkedIds: Set<string>;
};

export type TechStat = {
  name: string;
  count: number;
  percentage: number;
};

export function normalizeSearchValue(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

export function createProjectId(title: string, existingIds: Iterable<string> = []) {
  const base = normalizeSearchValue(title)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "project";
  const usedIds = new Set(existingIds);
  let candidate = base;
  let suffix = 2;

  while (usedIds.has(candidate)) {
    candidate = `${base}-${suffix}`;
    suffix += 1;
  }

  return candidate;
}

export function projectMatchesQuery(project: Project, query: string) {
  const normalizedQuery = normalizeSearchValue(query);

  if (!normalizedQuery) {
    return true;
  }

  const searchableText = normalizeSearchValue(
    [project.title, project.description, project.category, project.status, ...project.stack].join(" "),
  );

  return searchableText.includes(normalizedQuery);
}

export function filterProjects(projects: Project[], filters: GalleryFilters) {
  return projects.filter((project) => {
    const matchesQuery = projectMatchesQuery(project, filters.query);
    const matchesCategory = filters.category === "all" || project.category === filters.category;
    const matchesStatus = filters.status === "all" || project.status === filters.status;
    const matchesView = filters.view === "all" || filters.bookmarkedIds.has(project.id);

    return matchesQuery && matchesCategory && matchesStatus && matchesView;
  });
}

export function sortProjects(projects: Project[], sort: GallerySort) {
  return [...projects].sort((a, b) => {
    if (sort === "title") {
      return a.title.localeCompare(b.title);
    }

    if (sort === "status") {
      return a.status.localeCompare(b.status) || a.title.localeCompare(b.title);
    }

    return (b.updatedAt ?? "").localeCompare(a.updatedAt ?? "");
  });
}

export function getTechnologyStats(projects: Project[], limit = 6): TechStat[] {
  if (!projects.length) return [];

  const counts: Record<string, number> = {};

  for (const project of projects) {
    if (Array.isArray(project.stack)) {
      for (const tech of project.stack) {
        const key = tech.trim();
        if (key) {
          counts[key] = (counts[key] || 0) + 1;
        }
      }
    }
  }

  const total = projects.length;
  const stats: TechStat[] = Object.entries(counts).map(([name, count]) => ({
    name,
    count,
    percentage: Math.round((count / total) * 100),
  }));

  return stats
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export function getProjectStats(projects: Project[]) {
  const total = projects.length;

  return {
    total,
    live: projects.filter((project) => project.status === "live").length,
    inProgress: projects.filter((project) => project.status === "in-progress").length,
    completed: projects.filter((project) => project.status === "archived").length,
    paused: projects.filter((project) => project.status === "paused").length,
    technologies: getTechnologyStats(projects),
    categories: {
      work: projects.filter((p) => p.category === "work").length,
      personal: projects.filter((p) => p.category === "personal").length,
      experiment: projects.filter((p) => p.category === "experiment").length,
    },
  };
}
