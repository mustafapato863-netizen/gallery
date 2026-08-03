import Image from "next/image";
import { Home, LayoutGrid, Mail, Menu, Moon, PanelLeft, PanelLeftClose, Settings, Sun, Target, UserRound } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { PwaInstallButton } from "@/components/pwa-install";
import { useGallerySettings } from "@/lib/settings-store";

export type NavigationTarget =
  | "home"
  | "projects"
  | "categories"
  | "bookmarks"
  | "timeline"
  | "about"
  | "contact"
  | "settings";

type TopbarProps = {
  onMenu: () => void;
  onNavigate: (target: NavigationTarget) => void;
  activeTarget: NavigationTarget;
  focusMode?: boolean;
  onFocusToggle?: () => void;
  sidebarCollapsed?: boolean;
  onToggleSidebar?: () => void;
};

const navItems = [
  { label: "Home", target: "home" as const, icon: Home },
  { label: "Projects", target: "projects" as const, icon: LayoutGrid },
  { label: "About", target: "about" as const, icon: UserRound },
  { label: "Contact", target: "contact" as const, icon: Mail },
];

export function Topbar({
  onMenu,
  onNavigate,
  activeTarget,
  focusMode,
  onFocusToggle,
  sidebarCollapsed = false,
  onToggleSidebar,
}: TopbarProps) {
  const { settings } = useGallerySettings();

  return (
    <header className="topbar">
      <div className="topbar-brand-group">
        <button
          type="button"
          className="sidebar-toggle-button icon-button"
          aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          onClick={onToggleSidebar || onMenu}
        >
          {sidebarCollapsed ? <PanelLeft size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
        <button type="button" className="brand-button" onClick={() => onNavigate("home")} aria-label="Go to home">
          <span className="brand-mark" aria-hidden="true">
            <Image
              className="brand-image"
              src="/brand/gallery-app-icon-v1.png"
              alt=""
              width={36}
              height={36}
              priority
            />
          </span>
          <span className="brand-name">Gallery Hub</span>
        </button>
      </div>

      <nav className="top-navigation" aria-label="Primary navigation">
        {navItems.map(({ label, target, icon: Icon }) => (
          <button
            type="button"
            key={target}
            className={`top-navigation-link ${activeTarget === target ? "is-active" : ""}`}
            aria-current={activeTarget === target ? "page" : undefined}
            onClick={() => onNavigate(target)}
          >
            <Icon size={17} aria-hidden="true" />
            {label}
          </button>
        ))}
      </nav>

      <div className="topbar-actions">
        <PwaInstallButton compact />
        {onFocusToggle ? (
          <button
            type="button"
            className={`icon-button ${focusMode ? "is-active" : ""}`}
            aria-label={focusMode ? "Show Insights Rail" : "Enable Focus Mode"}
            title={focusMode ? "Show Insights Rail" : "Enable Focus Mode"}
            onClick={onFocusToggle}
          >
            <Target size={18} aria-hidden="true" />
          </button>
        ) : null}
        <div className="theme-control" aria-label="Theme switcher">
          <Sun size={16} aria-hidden="true" />
          <ThemeToggle />
          <Moon size={15} aria-hidden="true" />
        </div>
        <button type="button" className="topbar-settings icon-button" aria-label="Open settings" onClick={() => onNavigate("settings")}>
          <Settings size={18} aria-hidden="true" />
        </button>
        <button type="button" className="profile-avatar" aria-label={`Open settings for ${settings.profile.displayName}`} onClick={() => onNavigate("settings")}>
          {settings.profile.initials}
        </button>
      </div>
    </header>
  );
}
