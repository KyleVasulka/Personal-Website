import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { Suspense } from "react";
import { ProjectExplorer } from "@/components/project-explorer";
import { SectionLink } from "@/components/section-link";

export const metadata: Metadata = {
  title: "All projects | Kyle Vasulka",
  description: "Search Kyle’s project archive by technology, use case, era, or demo availability.",
};

export default function Archive() {
  return (
    <>
      <SectionLink className="project-back-link" section="Work">
        <ArrowLeft /> Selected work
      </SectionLink>
      <h1>
        All projects
        <span className="period" />
      </h1>
      <Suspense fallback={<p role="status">Loading projects…</p>}>
        <ProjectExplorer />
      </Suspense>
    </>
  );
}
