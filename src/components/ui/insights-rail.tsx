import { ArrowUpRight, BarChart3, ChevronRight, Code2, LayoutGrid, Plus, Zap } from "lucide-react";
import type { Project } from "@/types/project";
import { getProjectStats } from "@/lib/project-utils";

type InsightsRailProps = {
  projects: Project[];
  onQuickAction: (label: string) => void;
};

export function InsightsRail({ projects, onQuickAction }: InsightsRailProps) {
  const stats = getProjectStats(projects);

  return (
    <aside className="insights-rail" aria-label="Project insights">
      <section className="rail-panel" aria-labelledby="at-a-glance-title">
        <div className="rail-heading">
          <div className="rail-heading-icon purple-icon" aria-hidden="true">
            <BarChart3 size={17} />
          </div>
          <h2 id="at-a-glance-title">At a Glance</h2>
          <span className="live-indicator" aria-hidden="true" />
        </div>
        <div className="stats-grid">
          <div className="stat-item"><strong>{stats.total}</strong><span>Projects</span></div>
          <div className="stat-item"><strong>{stats.live}</strong><span>Live</span></div>
          <div className="stat-item"><strong>{stats.inProgress}</strong><span>In Progress</span></div>
          <div className="stat-item"><strong>{stats.completed}</strong><span>Completed</span></div>
        </div>
      </section>

      <section className="rail-panel" aria-labelledby="technologies-title">
        <div className="rail-heading">
          <div className="rail-heading-icon purple-icon" aria-hidden="true">
            <Code2 size={17} />
          </div>
          <h2 id="technologies-title">Top Technologies</h2>
        </div>
        <div className="technology-list" style={{ maxHeight: "280px", overflowY: "auto", paddingRight: "4px" }}>
          {stats.technologies.length > 0 ? (
            stats.technologies.map((tech) => (
              <div className="technology-row" key={tech.name}>
                <div className="technology-label">
                  <span>{tech.name} <small style={{ color: "var(--muted)", fontWeight: 400 }}>({tech.count})</small></span>
                  <b>{tech.percentage}%</b>
                </div>
                <div className="technology-track">
                  <span style={{ width: `${tech.percentage}%` }} />
                </div>
              </div>
            ))
          ) : (
            <p style={{ color: "var(--muted)", fontSize: "12px", margin: "8px 0 0" }}>No technology data available.</p>
          )}
        </div>
      </section>

      <section className="rail-panel quick-actions-panel" aria-labelledby="quick-actions-title">
        <div className="rail-heading">
          <div className="rail-heading-icon purple-icon" aria-hidden="true">
            <Zap size={17} />
          </div>
          <h2 id="quick-actions-title">Quick Actions</h2>
        </div>
        <div className="rail-actions" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "8px" }}>
          {[
            { label: "Add New Project", tooltip: "Quickly add a new project", icon: Plus },
            { label: "View All Projects", tooltip: "View entire collection", icon: LayoutGrid },
            { label: "Browse Categories", tooltip: "Discover by categories", icon: BarChart3 },
            { label: "View Timeline", tooltip: "See recent updates", icon: ArrowUpRight },
          ].map(({ label, tooltip, icon: Icon }) => (
            <button 
              type="button" 
              className="icon-button" 
              key={label} 
              onClick={() => onQuickAction(label)}
              title={tooltip}
              aria-label={label}
              style={{
                width: "100%",
                height: "44px",
                borderRadius: "12px",
              }}
            >
              <Icon size={18} aria-hidden="true" />
            </button>
          ))}
        </div>
      </section>
    </aside>
  );
}
