"use client";

import { AlertTriangle, Trash2, X } from "lucide-react";
import type { Project } from "@/types/project";

type DeleteProjectDialogProps = {
  project: Project | null;
  onCancel: () => void;
  onConfirm: () => void;
};

export function DeleteProjectDialog({ project, onCancel, onConfirm }: DeleteProjectDialogProps) {
  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <div
        className="modal-dialog confirm-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-project-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="confirm-dialog-icon" aria-hidden="true"><AlertTriangle size={23} /></div>
        <div className="confirm-dialog-copy">
          <p className="eyebrow">Project management</p>
          <h2 id="delete-project-title">Remove {project.title}?</h2>
          <p>This removes the project from the hub in this browser. You can add it back later from the Projects page.</p>
        </div>
        <div className="modal-actions confirm-dialog-actions">
          <button type="button" className="action-button secondary-action" onClick={onCancel}>
            <X size={15} aria-hidden="true" />
            Keep project
          </button>
          <button type="button" className="action-button danger-action" onClick={onConfirm}>
            <Trash2 size={15} aria-hidden="true" />
            Remove project
          </button>
        </div>
      </div>
    </div>
  );
}
