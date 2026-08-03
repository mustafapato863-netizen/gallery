"use client";

import {
  BarChart3,
  Bookmark,
  BookmarkCheck,
  Cloud,
  ExternalLink,
  FlaskConical,
  GitBranch,
  NotebookPen,
  ShoppingCart,
  ClipboardList,
  Eye,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Project } from "@/types/project";
import { StatusBadge } from "@/components/project/status-badge";
import { ProjectCover } from "@/components/project/project-cover";
import { useGallerySettings } from "@/lib/settings-store";

type ProjectCardProps = {
  project: Project;
  bookmarked: boolean;
  onToggleBookmark: (projectId: string) => void;
  onActionUnavailable: (message: string) => void;
  onInspect?: (project: Project) => void;
};

const iconMap: Record<NonNullable<Project["icon"]>, LucideIcon> = {
  clipboard: ClipboardList,
  chart: BarChart3,
  cart: ShoppingCart,
  notes: NotebookPen,
  cloud: Cloud,
  flask: FlaskConical,
};

function formatDate(date?: string) {
  if (!date) {
    return null;
  }

  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(
    new Date(`${date}T12:00:00Z`),
  );
}

export function ProjectCard({
  project,
  bookmarked,
  onToggleBookmark,
  onActionUnavailable,
  onInspect,
}: ProjectCardProps) {
  const { settings } = useGallerySettings();
  const ProjectIcon = iconMap[project.icon ?? "clipboard"];
  const projectUrl = settings.projectLinks[project.id]?.projectUrl.trim() || project.url;
  const repoUrl = settings.projectLinks[project.id]?.repoUrl.trim() || project.githubUrl;

  function openProject() {
    if (!projectUrl) {
      onActionUnavailable(`Connect a project URL for ${project.title} in Settings.`);
      return;
    }

    window.open(projectUrl, "_blank", "noopener,noreferrer");
  }

  function openGithub() {
    if (!repoUrl) {
      onActionUnavailable(`Connect a GitHub URL for ${project.title} in Settings.`);
      return;
    }

    window.open(repoUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <article className={`project-card accent-${project.accent ?? "violet"}`}>
      <ProjectCover project={project} />
      <div className="project-card-topline">
        <div className="project-icon" aria-hidden="true">
          <ProjectIcon size={22} strokeWidth={2.2} />
        </div>
        <div className="project-card-tools">
          {onInspect ? (
            <button
              type="button"
              className="icon-button"
              aria-label={`Inspect ${project.title} details`}
              title="Inspect details"
              onClick={() => onInspect(project)}
            >
              <Eye size={17} aria-hidden="true" />
            </button>
          ) : null}
          <StatusBadge project={project} />
        </div>
      </div>

      <div
        className={`project-card-content ${onInspect ? "is-inspectable" : ""}`}
        onClick={() => onInspect?.(project)}
        onKeyDown={(event) => {
          if (onInspect && (event.key === "Enter" || event.key === " ")) {
            event.preventDefault();
            onInspect(project);
          }
        }}
        role={onInspect ? "button" : undefined}
        tabIndex={onInspect ? 0 : undefined}
        aria-label={onInspect ? `Inspect ${project.title} details` : undefined}
      >
        <p className="project-category">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <div className="stack-tags" aria-label={`Technology stack for ${project.title}`}>
          {project.stack.map((technology) => (
            <span key={technology} className="stack-tag">
              {technology}
            </span>
          ))}
        </div>
      </div>

      <div className="project-card-footer">
        <div className="project-actions">
          <button type="button" className="action-button primary-action" onClick={openProject}>
            <ExternalLink size={15} aria-hidden="true" />
            Open Project
          </button>
          <button type="button" className="action-button secondary-action" onClick={openGithub}>
            <GitBranch size={16} aria-hidden="true" />
            GitHub
          </button>
        </div>
        <button
          type="button"
          className={`icon-button bookmark-button ${bookmarked ? "is-bookmarked" : ""}`}
          aria-label={bookmarked ? `Remove ${project.title} from bookmarks` : `Bookmark ${project.title}`}
          title={bookmarked ? "Remove from bookmarks" : "Save to bookmarks"}
          aria-pressed={bookmarked}
          onClick={() => onToggleBookmark(project.id)}
        >
          {bookmarked ? <BookmarkCheck size={18} aria-hidden="true" /> : <Bookmark size={18} aria-hidden="true" />}
        </button>
      </div>

      {project.updatedAt ? <p className="updated-date">Updated {formatDate(project.updatedAt)}</p> : null}
    </article>
  );
}
