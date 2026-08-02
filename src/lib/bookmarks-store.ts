import { useSyncExternalStore } from "react";

const STORAGE_KEY = "gallery-app-bookmarks-v1";
const serverBookmarks = new Set<string>();
let currentBookmarks = serverBookmarks;
let hasHydrated = false;
const listeners = new Set<() => void>();

function hydrateFromStorage() {
  if (typeof window === "undefined" || hasHydrated) {
    return;
  }

  hasHydrated = true;

  try {
    const storedValue = window.localStorage.getItem(STORAGE_KEY);
    const ids = storedValue ? (JSON.parse(storedValue) as unknown) : [];
    currentBookmarks = new Set(Array.isArray(ids) ? ids.filter((id): id is string => typeof id === "string") : []);
  } catch {
    currentBookmarks = new Set();
  }
}

function persist() {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...currentBookmarks]));
  }
}

function subscribe(listener: () => void) {
  hydrateFromStorage();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  hydrateFromStorage();
  return currentBookmarks;
}

function getServerSnapshot() {
  return serverBookmarks;
}

function notify() {
  listeners.forEach((listener) => listener());
}

export function toggleBookmark(projectId: string) {
  hydrateFromStorage();
  const next = new Set(currentBookmarks);
  if (next.has(projectId)) {
    next.delete(projectId);
  } else {
    next.add(projectId);
  }
  currentBookmarks = next;
  persist();
  notify();
}

export function removeBookmark(projectId: string) {
  hydrateFromStorage();
  if (!currentBookmarks.has(projectId)) return;

  const next = new Set(currentBookmarks);
  next.delete(projectId);
  currentBookmarks = next;
  persist();
  notify();
}

export function useBookmarks() {
  const bookmarkedIds = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return {
    bookmarkedIds,
    toggleBookmark,
    removeBookmark,
  };
}
