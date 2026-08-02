import Link from "next/link";
import { ArrowLeft, Compass, LayoutGrid } from "lucide-react";
import { SiteShell } from "@/components/site-shell";

export default function NotFound() {
  return (
    <SiteShell>
      <div className="not-found-page">
        <div className="not-found-mark" aria-hidden="true">
          <Compass size={34} strokeWidth={1.8} />
        </div>
        <p className="eyebrow">Lost in the gallery</p>
        <h1>That page does not exist.</h1>
        <p className="not-found-description">The link may be outdated, or this project has moved somewhere else in the hub.</p>
        <div className="not-found-actions">
          <Link href="/" className="action-button primary-action">
            <ArrowLeft size={15} aria-hidden="true" />
            Back to home
          </Link>
          <Link href="/projects" className="action-button secondary-action">
            <LayoutGrid size={15} aria-hidden="true" />
            Browse projects
          </Link>
        </div>
      </div>
    </SiteShell>
  );
}
