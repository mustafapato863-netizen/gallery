import { useSyncExternalStore } from "react";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

export type SocialLinkKey = "github" | "linkedin" | "resume" | "blog";

export type ProfileSettings = {
  displayName: string;
  initials: string;
  socialLinks: Record<SocialLinkKey, string>;
};

export type ProfileSettingsUpdate = Partial<Omit<ProfileSettings, "socialLinks">> & {
  socialLinks?: Partial<Record<SocialLinkKey, string>>;
};

export type ProjectLinkSettings = {
  projectUrl: string;
  repoUrl: string;
};

export type GallerySettings = {
  profile: ProfileSettings;
  projectLinks: Record<string, ProjectLinkSettings>;
};

const STORAGE_KEY = "gallery-app-settings-v1";

function createDefaultSettings(): GallerySettings {
  return {
    profile: {
      displayName: profile.name,
      initials: profile.initials,
      socialLinks: {
        github: "",
        linkedin: "",
        resume: "",
        blog: "",
      },
    },
    projectLinks: Object.fromEntries(
      projects.map((project) => [
        project.id,
        { projectUrl: project.url ?? "", repoUrl: project.githubUrl ?? "" },
      ]),
    ),
  };
}

export const defaultSettings = createDefaultSettings();

let currentSettings = defaultSettings;
let hasHydrated = false;
const listeners = new Set<() => void>();

function mergeSettings(value: Partial<GallerySettings>): GallerySettings {
  const defaults = createDefaultSettings();
  return {
    profile: {
      ...defaults.profile,
      ...(value.profile ?? {}),
      socialLinks: {
        ...defaults.profile.socialLinks,
        ...(value.profile?.socialLinks ?? {}),
      },
    },
    projectLinks: {
      ...defaults.projectLinks,
      ...(value.projectLinks ?? {}),
    },
  };
}

function hydrateFromStorage() {
  if (typeof window === "undefined" || hasHydrated) {
    return;
  }

  hasHydrated = true;

  try {
    const storedValue = window.localStorage.getItem(STORAGE_KEY);
    if (storedValue) {
      currentSettings = mergeSettings(JSON.parse(storedValue) as Partial<GallerySettings>);
    }
  } catch {
    currentSettings = createDefaultSettings();
  }
}

function persist() {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(currentSettings));
  }
}

function notify() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  hydrateFromStorage();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  hydrateFromStorage();
  return currentSettings;
}

function getServerSnapshot() {
  return defaultSettings;
}

export function updateProfileSettings(values: ProfileSettingsUpdate) {
  hydrateFromStorage();
  currentSettings = mergeSettings({
    ...currentSettings,
    profile: {
      ...currentSettings.profile,
      ...values,
      socialLinks: {
        ...currentSettings.profile.socialLinks,
        ...(values.socialLinks ?? {}),
      },
    },
  });
  persist();
  notify();
}

export function updateProjectLinkSettings(projectId: string, values: Partial<ProjectLinkSettings>) {
  hydrateFromStorage();
  currentSettings = mergeSettings({
    ...currentSettings,
    projectLinks: {
      ...currentSettings.projectLinks,
      [projectId]: {
        ...currentSettings.projectLinks[projectId],
        ...values,
      },
    },
  });
  persist();
  notify();
}

export function resetGallerySettings() {
  currentSettings = createDefaultSettings();
  hasHydrated = true;
  persist();
  notify();
}

export function useGallerySettings() {
  const settings = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return {
    settings,
    updateProfileSettings,
    updateProjectLinkSettings,
    resetGallerySettings,
  };
}
