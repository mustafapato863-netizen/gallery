"use client";

import { useEffect, useState } from "react";
import {
  BarChart3,
  Bookmark,
  BookmarkCheck,
  ClipboardList,
  Cloud,
  Copy,
  ExternalLink,
  FlaskConical,
  GitBranch,
  NotebookPen,
  ShoppingCart,
  X,
  Check,
  Calendar,
  Layers,
  Tag,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Project } from "@/types/project";
import { StatusBadge } from "@/components/project/status-badge";
import { ProjectCover } from "@/components/project/project-cover";
import { useGallerySettings } from "@/lib/settings-store";

type ProjectModalProps = {
  project: Project | null;
  bookmarked: boolean;
  onClose: () => void;
  onToggleBookmark: (projectId: string) => void;
  onActionUnavailable: (message: string) => void;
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
  if (!date) return "N/A";
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(
    new Date(`${date}T12:00:00Z`),
  );
}

export function ProjectModal({
  project,
  bookmarked,
  onClose,
  onToggleBookmark,
  onActionUnavailable,
}: ProjectModalProps) {
  const { settings } = useGallerySettings();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  const ProjectIcon = iconMap[project.icon ?? "clipboard"];
  const projectUrl = settings.projectLinks[project.id]?.projectUrl.trim() || project.url;
  const repoUrl = settings.projectLinks[project.id]?.repoUrl.trim() || project.githubUrl;

  function copyLink() {
    if (!projectUrl && !repoUrl) {
      onActionUnavailable("No URL configured for this project yet.");
      return;
    }
    const targetUrl = projectUrl || repoUrl || "";
    navigator.clipboard.writeText(targetUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-project-title">
      <div className={`modal-dialog accent-${project.accent ?? "violet"}`} onClick={(e) => e.stopPropagation()}>
        <ProjectCover project={project} variant="modal" />
        <div className="modal-topline">
          <div className="modal-topline-left">
            <div className="project-icon" aria-hidden="true">
              <ProjectIcon size={24} strokeWidth={2.2} />
            </div>
            <StatusBadge project={project} />
          </div>
          <button
            type="button"
            className="modal-close-button icon-button"
            aria-label="Close project modal"
            onClick={onClose}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <header className="modal-header">
          <p className="project-category" style={{ marginTop: "4px" }}>
            <Tag size={12} style={{ display: 'inline', marginRight: '4px' }} />
            {project.category.toUpperCase()}
          </p>
          <h2 id="modal-project-title" className="modal-title">{project.title}</h2>
          <p className="modal-description">{project.description}</p>
        </header>

        <div className="modal-meta-grid" style={{ marginBottom: "24px" }}>
          <div className="modal-meta-item">
            <label><Tag size={12} /> Category</label>
            <span style={{ textTransform: "capitalize" }}>{project.category}</span>
          </div>
          <div className="modal-meta-item">
            <label><ClipboardList size={12} /> Status</label>
            <span style={{ textTransform: "capitalize" }}>{project.status.replace("-", " ")}</span>
          </div>
          <div className="modal-meta-item">
            <label><Calendar size={12} /> Last Updated</label>
            <span>{formatDate(project.updatedAt)}</span>
          </div>
        </div>

        <div style={{ margin: "24px 0" }}>
          <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "var(--muted)", fontWeight: 600, marginBottom: "12px" }}>
            <Layers size={14} /> TECHNOLOGY STACK
          </label>
          <div className="stack-tags">
            {project.stack.length > 0 ? (
              project.stack.map((tech) => (
                <span key={tech} className="stack-tag">
                  {tech}
                </span>
              ))
            ) : (
              <span style={{ color: "var(--muted)", fontSize: "13px" }}>No technologies specified.</span>
            )}
          </div>
        </div>

        <div className="modal-actions" style={{ borderTop: "1px solid var(--border)", paddingTop: "24px", marginTop: "8px" }}>
          {projectUrl ? (
            <a
              href={projectUrl}
              target="_blank"
              rel="noreferrer"
              className="action-button primary-action"
            >
              <ExternalLink size={15} aria-hidden="true" />
              Open Live
            </a>
          ) : (
            <button
              type="button"
              className="action-button primary-action"
              onClick={() => onActionUnavailable(`Connect a project URL for ${project.title} in Settings.`)}
            >
              <ExternalLink size={15} aria-hidden="true" />
              Open Live
            </button>
          )}

          {repoUrl ? (
            <a
              href={repoUrl}
              target="_blank"
              rel="noreferrer"
              className="action-button secondary-action"
            >
              <GitBranch size={16} aria-hidden="true" />
              GitHub
            </a>
          ) : (
            <button
              type="button"
              className="action-button secondary-action"
              onClick={() => onActionUnavailable(`Connect a GitHub repository for ${project.title} in Settings.`)}
            >
              <GitBranch size={16} aria-hidden="true" />
              GitHub
            </button>
          )}

          <button
            type="button"
            className="action-button secondary-action"
            onClick={copyLink}
          >
            {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            {copied ? "Copied!" : "Copy"}
          </button>

          <button
            type="button"
            className={`action-button secondary-action ${bookmarked ? "is-bookmarked" : ""}`}
            onClick={() => onToggleBookmark(project.id)}
          >
            {bookmarked ? <BookmarkCheck size={16} aria-hidden="true" /> : <Bookmark size={16} aria-hidden="true" />}
            {bookmarked ? "Saved" : "Save"}
          </button>

          <button
            type="button"
            className="action-button secondary-action"
            style={{ marginLeft: "auto" }}
            onClick={onClose}
          >
            <X size={15} aria-hidden="true" />
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
