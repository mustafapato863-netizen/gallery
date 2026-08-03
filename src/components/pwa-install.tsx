"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { Check, Download, Info, X } from "lucide-react";

type InstallStatus = "checking" | "available" | "installed" | "unavailable";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

type NavigatorWithStandalone = Navigator & {
  standalone?: boolean;
};

type PwaInstallContextValue = {
  status: InstallStatus;
  notice: string | null;
  install: () => Promise<void>;
  clearNotice: () => void;
};

const PwaInstallContext = createContext<PwaInstallContextValue | null>(null);

function isStandaloneDisplayMode() {
  if (typeof window === "undefined") return false;

  const standaloneNavigator = navigator as NavigatorWithStandalone;
  return window.matchMedia("(display-mode: standalone)").matches || standaloneNavigator.standalone === true;
}

export function PwaInstallProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<InstallStatus>(() => isStandaloneDisplayMode() ? "installed" : "checking");
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    function handleBeforeInstallPrompt(event: Event) {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
      setStatus("available");
    }

    function handleAppInstalled() {
      setDeferredPrompt(null);
      setStatus("installed");
      setNotice("Gallery Hub was added to your desktop.");
    }

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    }

    const unavailableTimer = window.setTimeout(() => {
      setStatus((current) => current === "checking" ? "unavailable" : current);
    }, 1800);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
      window.clearTimeout(unavailableTimer);
    };
  }, []);

  const install = useCallback(async () => {
    setNotice(null);

    if (status === "installed") {
      setNotice("Gallery Hub is already installed.");
      return;
    }

    if (!deferredPrompt) {
      setNotice("Open your browser menu and choose “Install Gallery Hub” or “Add to desktop”.");
      return;
    }

    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    setDeferredPrompt(null);
    setStatus(choice.outcome === "accepted" ? "installed" : "unavailable");

    if (choice.outcome === "accepted") {
      setNotice("Gallery Hub was added to your desktop.");
    }
  }, [deferredPrompt, status]);

  const value = useMemo(() => ({
    status,
    notice,
    install,
    clearNotice: () => setNotice(null),
  }), [install, notice, status]);

  return <PwaInstallContext.Provider value={value}>{children}</PwaInstallContext.Provider>;
}

function usePwaInstall() {
  const context = useContext(PwaInstallContext);
  if (!context) throw new Error("usePwaInstall must be used within PwaInstallProvider");
  return context;
}

type PwaInstallButtonProps = {
  compact?: boolean;
};

export function PwaInstallButton({ compact = false }: PwaInstallButtonProps) {
  const { status, notice, install, clearNotice } = usePwaInstall();
  const isInstalled = status === "installed";
  const label = isInstalled ? "Installed" : "Install app";

  return (
    <div className={`pwa-install-control ${compact ? "is-compact" : ""}`}>
      <button
        type="button"
        className={compact ? `icon-button pwa-install-button ${isInstalled ? "is-installed" : ""}` : `action-button secondary-action pwa-install-button ${isInstalled ? "is-installed" : ""}`}
        aria-label={isInstalled ? "Gallery Hub is installed" : "Install Gallery Hub on this device"}
        title={isInstalled ? "Gallery Hub is installed" : "Install Gallery Hub"}
        onClick={install}
        disabled={isInstalled}
      >
        {isInstalled ? <Check size={compact ? 18 : 15} aria-hidden="true" /> : <Download size={compact ? 18 : 15} aria-hidden="true" />}
        {compact ? null : label}
      </button>

      {notice ? (
        <div className="pwa-install-notice" role="status" aria-live="polite">
          <Info size={14} aria-hidden="true" />
          <span>{notice}</span>
          <button type="button" className="pwa-install-notice-close" aria-label="Dismiss install message" onClick={clearNotice}>
            <X size={13} aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </div>
  );
}

export function PwaInstallPanel() {
  const { status } = usePwaInstall();

  return (
    <section className="settings-panel pwa-install-panel" aria-labelledby="install-app-title">
      <div className="pwa-install-panel-copy">
        <div className="settings-panel-heading">
          <div>
            <p className="eyebrow"><Download size={14} aria-hidden="true" /> Desktop app</p>
            <h2 id="install-app-title">Keep Gallery Hub one click away</h2>
          </div>
          <span className={`pwa-install-status ${status === "installed" ? "is-installed" : ""}`}>
            {status === "installed" ? "Installed" : "Browser app"}
          </span>
        </div>
        <p className="settings-panel-description">Install a standalone Gallery Hub window with its own icon, without downloading anything from a third party.</p>
      </div>
      <PwaInstallButton />
    </section>
  );
}
