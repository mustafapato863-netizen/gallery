"use client";

import { useMemo, useState } from "react";
import { Bookmark, Check, RotateCcw, Sparkles, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { ProjectToolbar } from "@/components/discovery/project-toolbar";
import { ProjectCard } from "@/components/project/project-card";
import { ProjectModal } from "@/components/project/project-modal";
import { SiteShell } from "@/components/site-shell";
import { useBookmarks } from "@/lib/bookmarks-store";
import { filterProjects, sortProjects, type GalleryCategory, type GallerySort, type GalleryStatus } from "@/lib/project-utils";
import { useProjects } from "@/lib/projects-store";
import type { Project } from "@/types/project";

type ProjectListMode = "projects" | "bookmarks" | "timeline";

type ProjectListPageProps = {
  mode: ProjectListMode;
};

function parseCategory(value: string | null): GalleryCategory {
  return value === "work" || value === "personal" || value === "experiment" ? value : "all";
}

function parseStatus(value: string | null): GalleryStatus {
  return value === "live" || value === "in-progress" || value === "paused" || value === "archived" ? value : "all";
}

export function ProjectListPage({ mode }: ProjectListPageProps) {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<GalleryCategory>(() => parseCategory(searchParams.get("category")));
  const [status, setStatus] = useState<GalleryStatus>(() => parseStatus(searchParams.get("status")));
  const [sort, setSort] = useState<GallerySort>(() => (mode === "timeline" ? "latest" : "latest"));
  const [toast, setToast] = useState<string | null>(null);
  const [inspectProject, setInspectProject] = useState<Project | null>(null);
  const { bookmarkedIds, toggleBookmark } = useBookmarks();
  const { projects: projectCollection } = useProjects();

  const visibleProjects = useMemo(() => {
    const filtered = filterProjects(projectCollection, {
      query,
      category,
      status,
      view: mode === "bookmarks" ? "bookmarks" : "all",
      bookmarkedIds,
    });

    return sortProjects(filtered, mode === "timeline" ? "latest" : sort);
  }, [bookmarkedIds, category, mode, projectCollection, query, sort, status]);

  const pageCopy = {
    projects: { eyebrow: "The collection", title: "All projects", description: "Search, filter, and open the work behind the hub." },
    bookmarks: { eyebrow: "Saved for later", title: "Bookmarked projects", description: "Keep the projects you want to revisit close at hand." },
    timeline: { eyebrow: "Latest updates", title: "Project timeline", description: "A chronological view of the latest experiments and shipped work." },
  }[mode];

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(null), 3200);
  }

  function reset() {
    setQuery("");
    setCategory("all");
    setStatus("all");
    setSort("latest");
  }

  return (
    <SiteShell>
      <div className="page-container">
        <header className="route-header">
          <div>
            <p className="eyebrow"><Sparkles size={14} aria-hidden="true" /> {pageCopy.eyebrow}</p>
            <h1>{pageCopy.title}</h1>
            <p>{pageCopy.description}</p>
          </div>
          <div className="route-header-stat"><strong>{visibleProjects.length}</strong><span>visible projects</span></div>
        </header>

        <section className="route-panel" aria-labelledby="project-list-title">
          <h2 id="project-list-title" className="sr-only">Project discovery</h2>
          <ProjectToolbar
            query={query}
            category={category}
            status={status}
            sort={sort}
            resultCount={visibleProjects.length}
            totalCount={projectCollection.length}
            onQuery={setQuery}
            onCategory={setCategory}
            onStatus={setStatus}
            onSort={setSort}
            onReset={reset}
          />

          {visibleProjects.length ? (
            <div className="project-grid">
              {visibleProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  bookmarked={bookmarkedIds.has(project.id)}
                  onToggleBookmark={toggleBookmark}
                  onActionUnavailable={notify}
                  onInspect={setInspectProject}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon" aria-hidden="true">
                {mode === "bookmarks" ? <Bookmark size={23} /> : <RotateCcw size={23} />}
              </div>
              <h3>{mode === "bookmarks" ? "No bookmarks yet" : "No projects match this view"}</h3>
              <p>{mode === "bookmarks" ? "Bookmark a project card to create your own short list." : "Try another search or reset the filters."}</p>
              <button type="button" className="action-button primary-action" onClick={reset}>
                <RotateCcw size={15} aria-hidden="true" />
                Reset filters
              </button>
            </div>
          )}
        </section>
      </div>

      <ProjectModal
        project={inspectProject}
        bookmarked={Boolean(inspectProject && bookmarkedIds.has(inspectProject.id))}
        onClose={() => setInspectProject(null)}
        onToggleBookmark={toggleBookmark}
        onActionUnavailable={notify}
      />

      {toast ? (
        <div className="toast" role="status" aria-live="polite">
          <Check size={16} aria-hidden="true" />
          <span>{toast}</span>
          <button type="button" className="toast-close icon-button" aria-label="Dismiss message" onClick={() => setToast(null)}>
            <X size={15} aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </SiteShell>
  );
}
