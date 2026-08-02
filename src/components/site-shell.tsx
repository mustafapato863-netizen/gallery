"use client";

import { useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Sidebar } from "@/components/layout/sidebar";
import { NavigationTarget, Topbar } from "@/components/layout/topbar";
import type { GalleryCategory, GallerySort, GalleryView } from "@/lib/project-utils";

type SiteShellProps = {
  children: ReactNode;
  onQuickAction?: (label: string) => void;
};

const SIDEBAR_COLLAPSED_KEY = "gallery-app-sidebar-collapsed";

function targetFromPath(pathname: string): NavigationTarget {
  if (pathname.startsWith("/projects")) return "projects";
  if (pathname.startsWith("/categories")) return "categories";
  if (pathname.startsWith("/bookmarks")) return "bookmarks";
  if (pathname.startsWith("/timeline")) return "timeline";
  if (pathname.startsWith("/about")) return "about";
  if (pathname.startsWith("/contact")) return "contact";
  if (pathname.startsWith("/settings")) return "settings";
  return "home";
}

function routeForTarget(target: NavigationTarget) {
  const routes: Record<NavigationTarget, string> = {
    home: "/",
    projects: "/projects",
    categories: "/categories",
    bookmarks: "/bookmarks",
    timeline: "/timeline",
    about: "/about",
    contact: "/contact",
    settings: "/settings",
  };

  return routes[target];
}

export function SiteShell({ children, onQuickAction }: SiteShellProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      const stored = localStorage.getItem(SIDEBAR_COLLAPSED_KEY);
      return stored === "true";
    } catch {
      return false;
    }
  });

  const activeTarget = targetFromPath(pathname);

  function toggleSidebar() {
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setMobileNavOpen((current) => !current);
      return;
    }

    setSidebarCollapsed((current) => {
      const next = !current;
      try {
        localStorage.setItem(SIDEBAR_COLLAPSED_KEY, String(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }

  function navigate(target: NavigationTarget) {
    setMobileNavOpen(false);
    router.push(routeForTarget(target));
  }

  function handleCategory(category: GalleryCategory) {
    const query = category === "all" ? "" : `?category=${category}`;
    router.push(`/projects${query}`);
  }

  function handleView(view: GalleryView) {
    router.push(view === "bookmarks" ? "/bookmarks" : "/projects");
  }

  function handleSort(sort: GallerySort) {
    router.push(`/timeline?sort=${sort}`);
  }

  function handleQuickAction(label: string) {
    if (onQuickAction) {
      onQuickAction(label);
      return;
    }

    if (label.includes("Add New")) {
      router.push("/settings");
      return;
    }

    if (label.includes("link")) {
      router.push("/settings");
      return;
    }

    if (label.includes("Categories")) {
      router.push("/categories");
      return;
    }

    if (label.includes("Timeline")) {
      router.push("/timeline");
      return;
    }

    router.push("/projects");
  }

  return (
    <div className={`app-frame ${focusMode ? "focus-mode" : ""} ${sidebarCollapsed ? "is-collapsed" : ""}`}>
      <Topbar
        onMenu={() => setMobileNavOpen(true)}
        onNavigate={navigate}
        activeTarget={activeTarget}
        focusMode={focusMode}
        onFocusToggle={() => setFocusMode((current) => !current)}
        sidebarCollapsed={sidebarCollapsed}
        onToggleSidebar={toggleSidebar}
      />
      <div className="app-body">
        {mobileNavOpen ? (
          <button type="button" className="mobile-backdrop" aria-label="Close navigation" onClick={() => setMobileNavOpen(false)} />
        ) : null}
        <Sidebar
          isOpen={mobileNavOpen}
          collapsed={sidebarCollapsed}
          activeCategory="all"
          view={activeTarget === "bookmarks" ? "bookmarks" : "all"}
          activeTarget={activeTarget}
          focusMode={focusMode}
          onClose={() => setMobileNavOpen(false)}
          onNavigate={navigate}
          onCategory={handleCategory}
          onView={handleView}
          onSort={handleSort}
          onQuickAction={handleQuickAction}
          onFocusMode={() => setFocusMode((current) => !current)}
        />
        <main className="app-main">{children}</main>
      </div>
    </div>
  );
}
