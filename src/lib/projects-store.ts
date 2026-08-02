import { useSyncExternalStore } from "react";
import { projects as defaultProjects } from "@/content/projects";
import type { Project } from "@/types/project";

const STORAGE_KEY = "gallery-app-projects-v2";
let currentProjects: Project[] = defaultProjects;
let hasHydrated = false;
const listeners = new Set<() => void>();

function hydrateFromStorage() {
  if (typeof window === "undefined" || hasHydrated) {
    return;
  }

  hasHydrated = true;

  try {
    const storedValue = window.localStorage.getItem(STORAGE_KEY);
    if (storedValue) {
      const parsed = JSON.parse(storedValue);
      if (Array.isArray(parsed) && parsed.length > 0) {
        currentProjects = parsed;
      }
    }
  } catch {
    currentProjects = defaultProjects;
  }
}

function persist() {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(currentProjects));
    } catch {
      // Ignore storage quota errors
    }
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
  return currentProjects;
}

function getServerSnapshot() {
  return defaultProjects;
}

export function addProject(projectData: Omit<Project, "id"> & { id?: string }): Project {
  hydrateFromStorage();
  const id = projectData.id || `proj-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
  const newProject: Project = {
    ...projectData,
    id,
    updatedAt: projectData.updatedAt || new Date().toISOString().split("T")[0],
  };

  currentProjects = [newProject, ...currentProjects];
  persist();
  notify();
  return newProject;
}

export function updateProject(id: string, updates: Partial<Project>) {
  hydrateFromStorage();
  currentProjects = currentProjects.map((project) => {
    if (project.id === id) {
      return {
        ...project,
        ...updates,
        updatedAt: new Date().toISOString().split("T")[0],
      };
    }
    return project;
  });
  persist();
  notify();
}

export function deleteProject(id: string) {
  hydrateFromStorage();
  currentProjects = currentProjects.filter((project) => project.id !== id);
  persist();
  notify();
}

export function resetProjectsToDefault() {
  currentProjects = defaultProjects;
  hasHydrated = true;
  persist();
  notify();
}

export function useProjects() {
  const projects = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return {
    projects,
    addProject,
    updateProject,
    deleteProject,
    resetProjectsToDefault,
  };
}
