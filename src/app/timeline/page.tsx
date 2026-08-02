import { Suspense } from "react";
import { ProjectListPage } from "@/components/project-list-page";

export default function TimelinePage() {
  return (
    <Suspense fallback={<div className="route-loading" aria-label="Loading timeline" />}>
      <ProjectListPage mode="timeline" />
    </Suspense>
  );
}
