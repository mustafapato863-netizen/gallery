"use client";

import { FormEvent, useState } from "react";
import {
  AlertTriangle,
  Check,
  Code2,
  ExternalLink,
  FolderPlus,
  Link2,
  Pencil,
  Plus,
  RotateCcw,
  Save,
  Settings2,
  Sparkles,
  Trash2,
} from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { PwaInstallPanel } from "@/components/pwa-install";
import { DeleteProjectDialog } from "@/components/project/delete-project-dialog";
import { ProjectEditorDialog } from "@/components/project/project-editor-dialog";
import { useBookmarks } from "@/lib/bookmarks-store";
import { useProjects } from "@/lib/projects-store";
import {
  resetGallerySettings,
  updateProfileSettings,
  updateProjectLinkSettings,
  useGallerySettings,
  type SocialLinkKey,
} from "@/lib/settings-store";
import type { Project } from "@/types/project";

const socialFields: { key: SocialLinkKey; label: string; placeholder: string }[] = [
  { key: "github", label: "GitHub", placeholder: "https://github.com/your-name" },
  { key: "linkedin", label: "LinkedIn", placeholder: "https://linkedin.com/in/your-name" },
  { key: "resume", label: "Resume", placeholder: "https://example.com/resume.pdf" },
  { key: "blog", label: "Dev Blog", placeholder: "https://your-site.com/blog" },
];

type EditorState =
  | { mode: "add" }
  | { mode: "edit"; project: Project };

export function SettingsPage() {
  const { settings } = useGallerySettings();
  const {
    projects: projectCollection,
    addProject,
    updateProject,
    deleteProject,
    resetProjectsToDefault,
  } = useProjects();
  const { removeBookmark } = useBookmarks();

  const [saved, setSaved] = useState(false);
  const [showConfirmReset, setShowConfirmReset] = useState(false);
  const [editorState, setEditorState] = useState<EditorState | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Project | null>(null);

  function markSaved(message?: string) {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2200);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    markSaved();
  }

  function handleConfirmResetAll() {
    resetGallerySettings();
    resetProjectsToDefault();
    setShowConfirmReset(false);
    markSaved();
  }

  function handleSaveProject(project: Project) {
    updateProjectLinkSettings(project.id, {
      projectUrl: project.url ?? "",
      repoUrl: project.githubUrl ?? "",
    });

    if (editorState?.mode === "edit") {
      updateProject(project.id, project);
    } else {
      addProject(project);
    }

    setEditorState(null);
    markSaved();
  }

  function handleConfirmDelete() {
    if (!deleteTarget) return;

    deleteProject(deleteTarget.id);
    removeBookmark(deleteTarget.id);
    setDeleteTarget(null);
    markSaved();
  }

  function getEditableProject(project: Project) {
    const links = settings.projectLinks[project.id];
    return {
      ...project,
      url: links?.projectUrl.trim() || project.url,
      githubUrl: links?.repoUrl.trim() || project.githubUrl,
    };
  }

  function testUrl(url: string) {
    if (!url.trim()) return;
    const formatted = url.startsWith("http://") || url.startsWith("https://") ? url : `https://${url}`;
    window.open(formatted, "_blank", "noopener,noreferrer");
  }

  return (
    <SiteShell>
      <div className="page-container settings-page">
        <header className="route-header">
          <div>
            <p className="eyebrow"><Settings2 size={14} aria-hidden="true" /> Workspace control</p>
            <h1>Settings & Management</h1>
            <p>Manage your profile, connect public profile links, and create, edit, or remove gallery projects.</p>
          </div>
          <div className={`settings-save-status ${saved ? "is-saved" : ""}`} aria-live="polite">
            {saved ? <Check size={15} aria-hidden="true" /> : <Sparkles size={15} aria-hidden="true" />}
            {saved ? "Saved locally" : "Browser-only settings"}
          </div>
        </header>

        <PwaInstallPanel />

        {/* Project Management Section */}
        <section className="settings-panel" id="project-crud-settings" aria-labelledby="project-crud-title">
          <div className="settings-panel-heading">
            <div>
              <p className="eyebrow">Project Management</p>
              <h2 id="project-crud-title">Add, Edit, or Remove Projects</h2>
            </div>
            <button
              type="button"
              className="action-button primary-action"
              onClick={() => setEditorState({ mode: "add" })}
            >
              <Plus size={16} aria-hidden="true" />
              Add New Project
            </button>
          </div>
          <p className="settings-panel-description">
            Create new projects or edit existing details. All additions, edits, and deletions are saved locally and immediately update your dashboard, categories, and timeline.
          </p>

          <div className="project-settings-list" style={{ marginTop: "20px" }}>
            {projectCollection.map((project) => (
              <div className="project-settings-row" key={project.id} style={{ gridTemplateColumns: "1fr auto" }}>
                <div className="project-settings-title">
                  <span className={`mini-project-dot accent-${project.accent ?? "violet"}`} aria-hidden="true" />
                  <div>
                    <strong>{project.title}</strong>
                    <span>{project.category} · {project.status}</span>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <button
                    type="button"
                    className="action-button secondary-action"
                    style={{ padding: "6px 12px", fontSize: "12px" }}
                    onClick={() => setEditorState({ mode: "edit", project: getEditableProject(project) })}
                  >
                    <Pencil size={13} aria-hidden="true" />
                    Edit
                  </button>
                  <button
                    type="button"
                    className="action-button secondary-action"
                    style={{ padding: "6px 12px", fontSize: "12px", color: "#ef4444", borderColor: "rgba(239, 68, 68, 0.3)" }}
                    onClick={() => setDeleteTarget(project)}
                  >
                    <Trash2 size={13} aria-hidden="true" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <form onSubmit={handleSubmit}>
          {/* Profile Settings */}
          <section className="settings-panel" id="profile-settings" aria-labelledby="profile-settings-title">
            <div className="settings-panel-heading">
              <div>
                <p className="eyebrow">Profile</p>
                <h2 id="profile-settings-title">How the hub introduces you</h2>
              </div>
              <div className="settings-preview-avatar" aria-hidden="true">{settings.profile.initials || "AN"}</div>
            </div>
            <div className="settings-fields two-column-fields">
              <label className="settings-field">
                Display name
                <input
                  value={settings.profile.displayName}
                  onChange={(event) => { updateProfileSettings({ displayName: event.target.value }); markSaved(); }}
                  placeholder="Ahmed"
                />
                <span>The name shown in the welcome message and profile controls.</span>
              </label>
              <label className="settings-field">
                Avatar initials
                <input
                  maxLength={3}
                  value={settings.profile.initials}
                  onChange={(event) => { updateProfileSettings({ initials: event.target.value.toUpperCase() }); markSaved(); }}
                  placeholder="AN"
                />
                <span>Keep it short so it stays readable in the circular avatar.</span>
              </label>
            </div>
          </section>

          {/* Social Links */}
          <section className="settings-panel" id="profile-links" aria-labelledby="profile-links-title">
            <div className="settings-panel-heading">
              <div>
                <p className="eyebrow">Quick links</p>
                <h2 id="profile-links-title">Connect your public profiles</h2>
              </div>
              <Link2 size={20} aria-hidden="true" className="settings-heading-icon" />
            </div>
            <div className="settings-fields two-column-fields">
              {socialFields.map(({ key, label, placeholder }) => {
                const currentVal = settings.profile.socialLinks[key];
                return (
                  <label className="settings-field" key={key}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span>{label}</span>
                      {currentVal ? (
                        <button type="button" className="test-link-button" onClick={() => testUrl(currentVal)}>
                          Test <ExternalLink size={11} aria-hidden="true" />
                        </button>
                      ) : null}
                    </div>
                    <input
                      type="url"
                      value={currentVal}
                      onChange={(event) => { updateProfileSettings({ socialLinks: { [key]: event.target.value } }); markSaved(); }}
                      placeholder={placeholder}
                    />
                    <span>Leave blank to keep the link in setup mode.</span>
                  </label>
                );
              })}
            </div>
          </section>

          {/* Quick Project URL Editor */}
          <section className="settings-panel" id="project-settings" aria-labelledby="project-settings-title">
            <div className="settings-panel-heading">
              <div>
                <p className="eyebrow">Project links</p>
                <h2 id="project-settings-title">Quick URL Editor</h2>
              </div>
              <ExternalLink size={20} aria-hidden="true" className="settings-heading-icon" />
            </div>
            <p className="settings-panel-description">Quickly update live URLs and repository links for existing projects.</p>
            <div className="project-settings-list">
              {projectCollection.map((project) => {
                const links = settings.projectLinks[project.id] ?? { projectUrl: project.url ?? "", repoUrl: project.githubUrl ?? "" };

                return (
                  <div className="project-settings-row" key={project.id}>
                    <div className="project-settings-title">
                      <span className={`mini-project-dot accent-${project.accent ?? "violet"}`} aria-hidden="true" />
                      <div><strong>{project.title}</strong><span>{project.category} · {project.status}</span></div>
                    </div>
                    <label className="settings-field compact-field">
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span className="sr-only">Live project URL for {project.title}</span>
                        {links.projectUrl ? (
                          <button type="button" className="test-link-button" onClick={() => testUrl(links.projectUrl)}>
                            Test <ExternalLink size={11} aria-hidden="true" />
                          </button>
                        ) : null}
                      </div>
                      <input
                        type="url"
                        value={links.projectUrl}
                        onChange={(event) => { updateProjectLinkSettings(project.id, { projectUrl: event.target.value }); markSaved(); }}
                        placeholder="Live project URL"
                      />
                    </label>
                    <label className="settings-field compact-field">
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span className="sr-only">Repository URL for {project.title}</span>
                        {links.repoUrl ? (
                          <button type="button" className="test-link-button" onClick={() => testUrl(links.repoUrl)}>
                            Test <ExternalLink size={11} aria-hidden="true" />
                          </button>
                        ) : null}
                      </div>
                      <input
                        type="url"
                        value={links.repoUrl}
                        onChange={(event) => { updateProjectLinkSettings(project.id, { repoUrl: event.target.value }); markSaved(); }}
                        placeholder="Repository URL"
                      />
                    </label>
                  </div>
                );
              })}
            </div>
          </section>

          <div className="settings-actions">
            <button type="button" className="reset-button" onClick={() => setShowConfirmReset(true)}>
              <RotateCcw size={15} aria-hidden="true" />
              Reset defaults
            </button>
            <button type="submit" className="action-button primary-action">
              <Save size={15} aria-hidden="true" />
              Save settings
            </button>
          </div>
        </form>
      </div>

      {editorState ? (
        <ProjectEditorDialog
          project={editorState.mode === "edit" ? editorState.project : null}
          existingIds={projectCollection.map((project) => project.id)}
          onClose={() => setEditorState(null)}
          onSave={handleSaveProject}
        />
      ) : null}

      <DeleteProjectDialog
        project={deleteTarget}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />

      {showConfirmReset ? (
        <div className="modal-backdrop" onClick={() => setShowConfirmReset(false)} role="dialog" aria-modal="true">
          <div className="modal-dialog" style={{ maxWidth: "420px" }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
              <div style={{ padding: "10px", borderRadius: "12px", background: "rgba(239, 68, 68, 0.15)", color: "#ef4444" }}>
                <AlertTriangle size={22} />
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: "18px" }}>Reset All Settings & Projects?</h3>
                <p style={{ margin: "4px 0 0", fontSize: "13px", color: "var(--muted)" }}>Restore default display name, profile links, and default project collection.</p>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "24px" }}>
              <button type="button" className="action-button secondary-action" onClick={() => setShowConfirmReset(false)}>
                Cancel
              </button>
              <button type="button" className="action-button primary-action" style={{ background: "#ef4444" }} onClick={handleConfirmResetAll}>
                Reset All Defaults
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </SiteShell>
  );
}
