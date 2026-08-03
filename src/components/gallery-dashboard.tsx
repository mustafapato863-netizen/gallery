"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Check, Mail, Quote, RotateCcw, Sparkles, X } from "lucide-react";
import { profile, quote as profileQuote } from "@/content/profile";
import { ProjectCard } from "@/components/project/project-card";
import { ProjectModal } from "@/components/project/project-modal";
import { ProjectToolbar } from "@/components/discovery/project-toolbar";
import { SiteShell } from "@/components/site-shell";
import { HeroIllustration } from "@/components/ui/hero-illustration";
import { InsightsRail } from "@/components/ui/insights-rail";
import {
  filterProjects,
  getProjectStats,
  sortProjects,
  type GalleryCategory,
  type GallerySort,
  type GalleryStatus,
} from "@/lib/project-utils";
import { useBookmarks } from "@/lib/bookmarks-store";
import { useProjects } from "@/lib/projects-store";
import { useGallerySettings } from "@/lib/settings-store";
import type { Project } from "@/types/project";

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function MobileSummary({ projects: projectList }: { projects: Project[] }) {
  const stats = getProjectStats(projectList);

  return (
    <section className="mobile-summary" aria-label="Project summary">
      <div><strong>{stats.total}</strong><span>Projects</span></div>
      <div><strong>{stats.live}</strong><span>Live</span></div>
      <div><strong>{stats.inProgress}</strong><span>In Progress</span></div>
      <div><strong>{stats.completed}</strong><span>Completed</span></div>
    </section>
  );
}

export function GalleryDashboard() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<GalleryCategory>("all");
  const [status, setStatus] = useState<GalleryStatus>("all");
  const [sort, setSort] = useState<GallerySort>("latest");
  const [toast, setToast] = useState<string | null>(null);
  const [inspectProject, setInspectProject] = useState<Project | null>(null);
  const { bookmarkedIds, toggleBookmark } = useBookmarks();
  const { projects: projectCollection } = useProjects();
  const { settings } = useGallerySettings();

  const visibleProjects = useMemo(() => {
    const filtered = filterProjects(projectCollection, { query, category, status, view: "all", bookmarkedIds });
    return sortProjects(filtered, sort);
  }, [bookmarkedIds, category, projectCollection, query, sort, status]);

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(null), 3400);
  }

  function resetFilters() {
    setQuery("");
    setCategory("all");
    setStatus("all");
  }

  function updateCategory(nextCategory: GalleryCategory) {
    setCategory(nextCategory);
    scrollToSection("projects");
  }

  function handleQuickAction(label: string) {
    if (label === "View All Projects") {
      resetFilters();
      scrollToSection("projects");
      return;
    }

    if (label.includes("Add New") || label.includes("link")) {
      window.location.href = "/settings";
      return;
    }

    if (label === "Browse Categories") {
      scrollToSection("projects");
      notify("Choose a category to narrow the gallery.");
      return;
    }

    if (label === "View Timeline") {
      setSort("latest");
      scrollToSection("projects");
      notify("Projects are sorted by their latest update.");
      return;
    }

    notify(`${label} is ready to connect to your content workflow.`);
  }

  return (
    <SiteShell onQuickAction={handleQuickAction}>
          <div className="dashboard-grid">
            <div className="content-column">
              <section className="hero-section" id="home" aria-labelledby="welcome-title">
                <div className="hero-copy">
                  <p className="eyebrow"><Sparkles size={14} aria-hidden="true" /> Personal workspace</p>
                  <h1 id="welcome-title">
                    Welcome back, <span className="welcome-name">{settings.profile.displayName}</span><span className="wave-emoji" aria-hidden="true">👋</span>
                  </h1>
                  <p>{profile.intro}</p>
                </div>
                <HeroIllustration />
              </section>

              <MobileSummary projects={projectCollection} />

              <section className="discovery-section" id="projects" aria-labelledby="projects-title">
                <div className="section-heading">
                  <div>
                    <p className="eyebrow">Curated collection</p>
                    <h2 id="projects-title">Projects worth opening again</h2>
                  </div>
                  <span className="section-count">{visibleProjects.length} visible</span>
                </div>
                <ProjectToolbar
                  query={query}
                  category={category}
                  status={status}
                  sort={sort}
                  resultCount={visibleProjects.length}
                  totalCount={projectCollection.length}
                  onQuery={setQuery}
                  onCategory={updateCategory}
                  onStatus={setStatus}
                  onSort={setSort}
                  onReset={resetFilters}
                />

                {visibleProjects.length > 0 ? (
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
                    <div className="empty-state-icon" aria-hidden="true"><RotateCcw size={23} /></div>
                    <h3>No projects match this view</h3>
                    <p>Try another search or reset the filters to see the full collection.</p>
                    <button type="button" className="action-button primary-action" onClick={resetFilters}>
                      <RotateCcw size={15} aria-hidden="true" />
                      Reset filters
                    </button>
                  </div>
                )}
              </section>

              <section className="quote-card" aria-label="Developer quote">
                <Quote size={32} aria-hidden="true" />
                <p>{profileQuote.text}</p>
                <span>— {profileQuote.author}</span>
              </section>

              <section className="lower-info-grid" aria-label="About and contact">
                <article className="lower-info-card" id="about">
                  <div className="lower-info-icon" aria-hidden="true"><Check size={18} /></div>
                  <div>
                    <p className="eyebrow">A little context</p>
                    <h2>Built for curious builders.</h2>
                    <p>{profile.about}</p>
                  </div>
                </article>
                <article className="lower-info-card" id="contact">
                  <div className="lower-info-icon" aria-hidden="true"><Mail size={18} /></div>
                  <div>
                    <p className="eyebrow">Keep in touch</p>
                    <h2>Have a project in mind?</h2>
                    <p>Connect the contact link in the profile content module when you are ready to share it.</p>
                    <button type="button" className="text-link-button" onClick={() => notify("Connect a contact URL in src/content/profile.ts.")}>
                      Connect contact link <ArrowUpRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </section>

              <footer className="app-footer">
                <span>Gallery Hub</span>
                <span>Static-first by design · {new Date().getFullYear()}</span>
              </footer>
            </div>

            <InsightsRail projects={projectCollection} onQuickAction={handleQuickAction} />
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
          <Sparkles size={16} aria-hidden="true" />
          <span>{toast}</span>
          <button type="button" className="toast-close icon-button" aria-label="Dismiss message" onClick={() => setToast(null)}>
            <X size={15} aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </SiteShell>
  );
}
