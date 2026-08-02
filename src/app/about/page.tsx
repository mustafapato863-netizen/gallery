import { Code2, Layers3, LockKeyhole, Sparkles } from "lucide-react";
import { profile } from "@/content/profile";
import { SiteShell } from "@/components/site-shell";

const principles = [
  { title: "Small, clear systems", body: "Prefer useful surfaces and calm interactions over feature noise.", icon: Layers3 },
  { title: "Static-first thinking", body: "Keep content portable so the hub can grow into an API later without rewriting the UI.", icon: Code2 },
  { title: "Privacy by default", body: "Only publish project links and details that are intentionally marked for sharing.", icon: LockKeyhole },
];

export default function AboutPage() {
  return (
    <SiteShell>
      <div className="page-container">
        <header className="route-header">
          <div>
            <p className="eyebrow"><Sparkles size={14} aria-hidden="true" /> About the workspace</p>
            <h1>A home for curious builders.</h1>
            <p>{profile.about}</p>
          </div>
        </header>

        <section className="about-hero-panel">
          <div className="about-avatar" aria-hidden="true">{profile.initials}</div>
          <div>
            <p className="eyebrow">{profile.role}</p>
            <h2>Build things worth revisiting.</h2>
            <p>{profile.intro} This hub keeps the context close: what exists, what is changing, and where to go next.</p>
          </div>
        </section>

        <section className="principles-grid" aria-label="Workspace principles">
          {principles.map(({ title, body, icon: Icon }) => (
            <article className="principle-card" key={title}>
              <div className="lower-info-icon" aria-hidden="true"><Icon size={18} /></div>
              <h2>{title}</h2>
              <p>{body}</p>
            </article>
          ))}
        </section>
      </div>
    </SiteShell>
  );
}
