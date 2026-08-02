import type { Project } from "@/types/project";

type StatusBadgeProps = {
  project: Project;
};

const statusMeta = {
  live: { label: "Live", tone: "live" },
  "in-progress": { label: "In Progress", tone: "progress" },
  paused: { label: "Paused", tone: "paused" },
  archived: { label: "Completed", tone: "completed" },
} as const;

export function StatusBadge({ project }: StatusBadgeProps) {
  const baseMeta = statusMeta[project.status];
  const meta =
    project.category === "experiment" && project.status === "in-progress"
      ? { label: "Experiment", tone: "experiment" as const }
      : baseMeta;

  return (
    <span className={`status-badge tone-${meta.tone}`}>
      <span className="status-dot" aria-hidden="true" />
      {meta.label}
    </span>
  );
}
