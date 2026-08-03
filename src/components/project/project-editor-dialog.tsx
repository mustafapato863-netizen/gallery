"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  Code2,
  FileText,
  FolderOpen,
  GitBranch,
  Layers,
  Link2,
  Palette,
  Plus,
  Save,
  Sparkles,
  Tag,
  X,
} from "lucide-react";
import type { Project, ProjectAccent, ProjectCategory, ProjectIcon, ProjectStatus } from "@/types/project";
import { createProjectId } from "@/lib/project-utils";

type ProjectEditorDialogProps = {
  project: Project | null;
  existingIds: string[];
  onClose: () => void;
  onSave: (project: Project) => void;
};

type FormValues = {
  title: string;
  description: string;
  category: ProjectCategory;
  status: ProjectStatus;
  stack: string;
  url: string;
  githubUrl: string;
  docsUrl: string;
  imageUrl: string;
  accent: ProjectAccent;
  icon: ProjectIcon;
  featured: boolean;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const accentOptions: { label: string; value: ProjectAccent }[] = [
  { label: "Violet", value: "violet" },
  { label: "Cyan", value: "cyan" },
  { label: "Pink", value: "pink" },
  { label: "Green", value: "green" },
  { label: "Orange", value: "orange" },
  { label: "Blue", value: "blue" },
];

const iconOptions: { label: string; value: ProjectIcon }[] = [
  { label: "Clipboard", value: "clipboard" },
  { label: "Chart", value: "chart" },
  { label: "Cart", value: "cart" },
  { label: "Notes", value: "notes" },
  { label: "Cloud", value: "cloud" },
  { label: "Flask", value: "flask" },
];

function toFormValues(project: Project | null): FormValues {
  return {
    title: project?.title ?? "",
    description: project?.description ?? "",
    category: project?.category ?? "personal",
    status: project?.status ?? "in-progress",
    stack: project?.stack.join(", ") ?? "",
    url: project?.url ?? "",
    githubUrl: project?.githubUrl ?? "",
    docsUrl: project?.docsUrl ?? "",
    imageUrl: project?.imageUrl ?? "",
    accent: project?.accent ?? "violet",
    icon: project?.icon ?? "flask",
    featured: project?.featured ?? false,
  };
}

function normalizeUrl(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return "";

  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  try {
    const url = new URL(candidate);
    return url.protocol === "http:" || url.protocol === "https:" ? candidate : null;
  } catch {
    return null;
  }
}

function normalizeStack(value: string) {
  return [...new Set(value.split(",").map((item) => item.trim()).filter(Boolean))];
}

export function ProjectEditorDialog({ project, existingIds, onClose, onSave }: ProjectEditorDialogProps) {
  const [form, setForm] = useState(() => toFormValues(project));
  const [errors, setErrors] = useState<FormErrors>({});
  const titleRef = useRef<HTMLInputElement>(null);
  const isEditing = Boolean(project);

  useEffect(() => {
    titleRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  function updateField<Key extends keyof FormValues>(key: Key, value: FormValues[Key]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: FormErrors = {};
    const title = form.title.trim();
    const description = form.description.trim();
    const url = normalizeUrl(form.url);
    const githubUrl = normalizeUrl(form.githubUrl);
    const docsUrl = normalizeUrl(form.docsUrl);
    const imageUrl = normalizeUrl(form.imageUrl);

    if (!title) nextErrors.title = "Add a project name.";
    if (!description) nextErrors.description = "Add a short description so the card has context.";
    if (url === null) nextErrors.url = "Use a valid http:// or https:// URL.";
    if (githubUrl === null) nextErrors.githubUrl = "Use a valid repository URL.";
    if (docsUrl === null) nextErrors.docsUrl = "Use a valid documentation URL.";
    if (imageUrl === null) nextErrors.imageUrl = "Use a valid image URL.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const nextProject: Project = {
      id: project?.id ?? createProjectId(title, existingIds),
      title,
      description,
      category: form.category,
      status: form.status,
      stack: normalizeStack(form.stack),
      url: url || undefined,
      githubUrl: githubUrl || undefined,
      docsUrl: docsUrl || undefined,
      imageUrl: imageUrl || undefined,
      accent: form.accent,
      icon: form.icon,
      featured: form.featured,
      updatedAt: new Date().toISOString().slice(0, 10),
    };

    onSave(nextProject);
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-dialog project-editor-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-editor-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-topline">
          <div>
            <p className="eyebrow"><Code2 size={14} aria-hidden="true" /> Project management</p>
            <h2 id="project-editor-title" className="modal-title">{isEditing ? "Edit project" : "Add a project"}</h2>
          </div>
          <button type="button" className="modal-close-button icon-button" aria-label="Close project editor" onClick={onClose}>
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <p className="editor-dialog-description">Keep the project card, status, stack, and links in one place. Changes are saved in this browser.</p>

        <form className="project-editor-form" onSubmit={handleSubmit} noValidate>
          <div className="editor-field full-width">
            <label htmlFor="project-title"><FolderOpen size={13} aria-hidden="true" /> Project name</label>
            <input
              ref={titleRef}
              id="project-title"
              value={form.title}
              onChange={(event) => updateField("title", event.target.value)}
              aria-invalid={Boolean(errors.title)}
              aria-describedby={errors.title ? "project-title-error" : undefined}
              placeholder="e.g. Portfolio OS"
            />
            {errors.title ? <span className="field-error" id="project-title-error">{errors.title}</span> : null}
          </div>

          <div className="editor-field full-width">
            <label htmlFor="project-description">Description</label>
            <textarea
              id="project-description"
              value={form.description}
              onChange={(event) => updateField("description", event.target.value)}
              aria-invalid={Boolean(errors.description)}
              aria-describedby={errors.description ? "project-description-error" : undefined}
              placeholder="What does this project help people do?"
              rows={3}
            />
            {errors.description ? <span className="field-error" id="project-description-error">{errors.description}</span> : null}
          </div>

          <div className="editor-field">
            <label htmlFor="project-category"><Tag size={13} aria-hidden="true" /> Category</label>
            <select id="project-category" value={form.category} onChange={(event) => updateField("category", event.target.value as ProjectCategory)}>
              <option value="work">Work</option>
              <option value="personal">Personal</option>
              <option value="experiment">Experiment</option>
            </select>
          </div>

          <div className="editor-field">
            <label htmlFor="project-status"><Sparkles size={13} aria-hidden="true" /> Status</label>
            <select id="project-status" value={form.status} onChange={(event) => updateField("status", event.target.value as ProjectStatus)}>
              <option value="live">Live</option>
              <option value="in-progress">In Progress</option>
              <option value="paused">Paused</option>
              <option value="archived">Completed</option>
            </select>
          </div>

          <div className="editor-field full-width">
            <label htmlFor="project-stack"><Layers size={13} aria-hidden="true" /> Technology stack <span>(comma separated)</span></label>
            <input id="project-stack" value={form.stack} onChange={(event) => updateField("stack", event.target.value)} placeholder="Next.js, TypeScript, PostgreSQL" />
          </div>

          <div className="editor-field full-width">
            <label htmlFor="project-image-url"><Palette size={13} aria-hidden="true" /> Cover image URL</label>
            <input id="project-image-url" inputMode="url" value={form.imageUrl} onChange={(event) => updateField("imageUrl", event.target.value)} aria-invalid={Boolean(errors.imageUrl)} placeholder="https://images.example.com/project-cover.jpg" />
            <span className="field-hint">Optional. Add a wide image to make the project card feel more visual.</span>
            {errors.imageUrl ? <span className="field-error">{errors.imageUrl}</span> : null}
          </div>

          <div className="editor-field">
            <label htmlFor="project-accent"><Palette size={13} aria-hidden="true" /> Accent Theme</label>
            <select id="project-accent" value={form.accent} onChange={(event) => updateField("accent", event.target.value as ProjectAccent)}>
              {accentOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </div>

          <div className="editor-field">
            <label htmlFor="project-icon">Card Icon</label>
            <select id="project-icon" value={form.icon} onChange={(event) => updateField("icon", event.target.value as ProjectIcon)}>
              {iconOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </div>

          <div className="editor-field full-width">
            <label htmlFor="project-url"><Link2 size={13} aria-hidden="true" /> Live project URL</label>
            <input id="project-url" inputMode="url" value={form.url} onChange={(event) => updateField("url", event.target.value)} aria-invalid={Boolean(errors.url)} placeholder="https://your-project.com" />
            {errors.url ? <span className="field-error">{errors.url}</span> : null}
          </div>

          <div className="editor-field">
            <label htmlFor="project-github-url"><GitBranch size={13} aria-hidden="true" /> Repository URL</label>
            <input id="project-github-url" inputMode="url" value={form.githubUrl} onChange={(event) => updateField("githubUrl", event.target.value)} aria-invalid={Boolean(errors.githubUrl)} placeholder="https://github.com/you/repo" />
            {errors.githubUrl ? <span className="field-error">{errors.githubUrl}</span> : null}
          </div>

          <div className="editor-field">
            <label htmlFor="project-docs-url"><FileText size={13} aria-hidden="true" /> Docs URL</label>
            <input id="project-docs-url" inputMode="url" value={form.docsUrl} onChange={(event) => updateField("docsUrl", event.target.value)} aria-invalid={Boolean(errors.docsUrl)} placeholder="https://docs.example.com" />
            {errors.docsUrl ? <span className="field-error">{errors.docsUrl}</span> : null}
          </div>

          <label className="editor-checkbox full-width">
            <input type="checkbox" checked={form.featured} onChange={(event) => updateField("featured", event.target.checked)} />
            <span><strong>Feature this project</strong><small>Keep it eligible for featured placements across the hub.</small></span>
          </label>

          <div className="modal-actions full-width editor-actions">
            <button type="button" className="action-button secondary-action" onClick={onClose}>Cancel</button>
            <button type="submit" className="action-button primary-action">
              {isEditing ? <Save size={15} aria-hidden="true" /> : <Plus size={15} aria-hidden="true" />}
              {isEditing ? "Save changes" : "Add project"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
