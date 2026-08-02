"use client";

import Link from "next/link";
import { BriefcaseBusiness, FlaskConical, Heart, ArrowUpRight, Sparkles } from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { useProjects } from "@/lib/projects-store";

const categories = [
  { key: "work", label: "Work", description: "Products, systems, and tools built for real-world teams.", icon: BriefcaseBusiness, tone: "violet" },
  { key: "personal", label: "Personal", description: "Ideas and side projects that are useful, thoughtful, or fun.", icon: Heart, tone: "pink" },
  { key: "experiment", label: "Experiments", description: "Small labs for trying new technologies and patterns.", icon: FlaskConical, tone: "cyan" },
] as const;

export default function CategoriesPage() {
  const { projects: projectCollection } = useProjects();

  return (
    <SiteShell>
      <div className="page-container">
        <header className="route-header">
          <div>
            <p className="eyebrow"><Sparkles size={14} aria-hidden="true" /> Explore the hub</p>
            <h1>Browse by category</h1>
            <p>Jump into a focused view of the work, side projects, and experiments.</p>
          </div>
          <div className="route-header-stat"><strong>{projectCollection.length}</strong><span>projects indexed</span></div>
        </header>

        <div className="category-grid">
          {categories.map(({ key, label, description, icon: Icon, tone }) => {
            const count = projectCollection.filter((project) => project.category === key).length;

            return (
              <Link className={`category-card tone-${tone}`} href={`/projects?category=${key}`} key={key}>
                <div className="category-card-icon" aria-hidden="true"><Icon size={24} /></div>
                <div>
                  <p className="eyebrow">{count} {count === 1 ? "project" : "projects"}</p>
                  <h2>{label}</h2>
                  <p>{description}</p>
                </div>
                <span className="category-card-arrow" aria-hidden="true"><ArrowUpRight size={19} /></span>
              </Link>
            );
          })}
        </div>
      </div>
    </SiteShell>
  );
}
