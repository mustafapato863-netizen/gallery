import {
  BarChart3,
  Cloud,
  ClipboardList,
  FlaskConical,
  NotebookPen,
  ShoppingCart,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Project } from "@/types/project";

type ProjectCoverProps = {
  project: Project;
  variant?: "card" | "modal";
};

const iconMap: Record<NonNullable<Project["icon"]>, LucideIcon> = {
  clipboard: ClipboardList,
  chart: BarChart3,
  cart: ShoppingCart,
  notes: NotebookPen,
  cloud: Cloud,
  flask: FlaskConical,
};

export function ProjectCover({ project, variant = "card" }: ProjectCoverProps) {
  const ProjectIcon = iconMap[project.icon ?? "clipboard"];
  const imageUrl = project.imageUrl?.trim();
  const safeImageUrl = imageUrl?.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
  const backgroundImage = imageUrl
    ? `linear-gradient(180deg, rgba(4, 8, 24, 0.04) 12%, rgba(4, 8, 24, 0.88) 100%), url("${safeImageUrl}")`
    : undefined;

  return (
    <div
      className={`project-cover project-cover-${variant} accent-${project.accent ?? "violet"} ${imageUrl ? "has-image" : "is-fallback"}`}
      role="img"
      aria-label={`${project.title} cover`}
      style={backgroundImage ? { backgroundImage } : undefined}
    >
      <span className="project-cover-grid" aria-hidden="true" />
      {!imageUrl ? (
        <span className="project-cover-fallback-icon" aria-hidden="true">
          <ProjectIcon size={variant === "modal" ? 42 : 32} strokeWidth={1.8} />
        </span>
      ) : null}
      <span className="project-cover-caption" aria-hidden="true">
        <small>{imageUrl ? "Project cover" : "Gallery preview"}</small>
        <strong>{project.title}</strong>
      </span>
    </div>
  );
}
