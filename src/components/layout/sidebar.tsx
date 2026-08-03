import {
  Bookmark,
  CalendarRange,
  FileDown,
  GitBranch,
  Grid2X2,
  Info,
  Mail,
  NotebookTabs,
  Settings,
  UserRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { quickLinks } from "@/content/profile";
import type { GalleryCategory, GallerySort, GalleryView } from "@/lib/project-utils";
import type { NavigationTarget } from "@/components/layout/topbar";
import { useGallerySettings, type SocialLinkKey } from "@/lib/settings-store";

type SidebarProps = {
  isOpen: boolean;
  collapsed?: boolean;
  activeCategory: GalleryCategory;
  view: GalleryView;
  activeTarget: NavigationTarget;
  onClose: () => void;
  onNavigate: (target: NavigationTarget) => void;
  onCategory: (category: GalleryCategory) => void;
  onView: (view: GalleryView) => void;
  onSort: (sort: GallerySort) => void;
  onQuickAction: (label: string) => void;
};

const navigationItems: { label: string; icon: LucideIcon; target: NavigationTarget }[] = [
  { label: "Home", icon: UserRound, target: "home" as const },
  { label: "Projects", icon: Grid2X2, target: "projects" as const },
  { label: "Categories", icon: NotebookTabs, target: "categories" as const },
  { label: "Bookmarks", icon: Bookmark, target: "bookmarks" as const },
  { label: "Timeline", icon: CalendarRange, target: "timeline" as const },
  { label: "About", icon: Info, target: "about" as const },
  { label: "Contact", icon: Mail, target: "contact" as const },
  { label: "Settings", icon: Settings, target: "settings" as const },
];

const quickLinkIcons: Record<(typeof quickLinks)[number]["icon"], LucideIcon> = {
  github: GitBranch,
  linkedin: UserRound,
  resume: FileDown,
  blog: NotebookTabs,
};

export function Sidebar({
  isOpen,
  collapsed = false,
  activeCategory,
  view,
  activeTarget,
  onClose,
  onNavigate,
  onCategory,
  onView,
  onSort,
  onQuickAction,
}: SidebarProps) {
  const { settings } = useGallerySettings();

  function handleNavigation(target: (typeof navigationItems)[number]["target"]) {
    onClose();

    if (target === "bookmarks") {
      onView("bookmarks");
      onNavigate("bookmarks");
      return;
    }

    if (target === "timeline") {
      onSort("latest");
      onNavigate("timeline");
      return;
    }

    onNavigate(target);
  }

  return (
    <aside className={`sidebar ${isOpen ? "is-open" : ""} ${collapsed ? "is-collapsed" : ""}`} aria-label="Sidebar navigation">
      <div className="sidebar-scroll-content">
        <nav className="sidebar-navigation" aria-label="Gallery sections">
          {navigationItems.map(({ label, icon: Icon, target }) => {
            const isActive =
              activeTarget === target ||
              (target === "home" && view === "all" && activeCategory === "all") ||
              (target === "bookmarks" && view === "bookmarks");

            return (
              <button
                type="button"
                key={label}
                className={`sidebar-link ${isActive ? "is-active" : ""}`}
                title={label}
                aria-label={label}
                aria-current={isActive ? "page" : undefined}
                onClick={() => handleNavigation(target)}
              >
                <Icon size={18} aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-divider" />

        <p className="sidebar-section-label">Quick Links</p>
        <div className="quick-links">
          {quickLinks.map(({ label, icon }) => {
            const Icon = quickLinkIcons[icon];
            const socialLinkKey: SocialLinkKey = icon;
            const configuredLink = settings.profile.socialLinks[socialLinkKey].trim();

            return configuredLink ? (
              <a className="quick-link" key={label} href={configuredLink} target="_blank" rel="noreferrer" title={label} aria-label={label}>
                <Icon size={17} aria-hidden="true" />
                <span>{label}</span>
              </a>
            ) : (
              <button type="button" className="quick-link" key={label} title={label} aria-label={label} onClick={() => onQuickAction(`${label} link`)}>
                <Icon size={17} aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

      </div>
    </aside>
  );
}
