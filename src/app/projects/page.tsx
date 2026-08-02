import { Suspense } from "react";
import { ProjectListPage } from "@/components/project-list-page";

export default function ProjectsPage() {
  return (
    <Suspense fallback={<div className="route-loading" aria-label="Loading projects" />}>
      <ProjectListPage mode="projects" />
    </Suspense>
  );
}
