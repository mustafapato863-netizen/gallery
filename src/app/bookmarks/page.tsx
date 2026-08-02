import { Suspense } from "react";
import { ProjectListPage } from "@/components/project-list-page";

export default function BookmarksPage() {
  return (
    <Suspense fallback={<div className="route-loading" aria-label="Loading bookmarks" />}>
      <ProjectListPage mode="bookmarks" />
    </Suspense>
  );
}
