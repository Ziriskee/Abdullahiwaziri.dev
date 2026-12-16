import type { Metadata } from "next";

import { ProjectsExplorer } from "@/components/ProjectsExplorer";
import { PageHero } from "@/components/ui";
import { getProjects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Case studies and shipped products — analytics platforms, commerce storefronts, PWAs and developer tools.",
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  const years = projects.map((project) => project.year);
  const range = years.length
    ? `${Math.min(...years)} — ${Math.max(...years)}`
    : "";

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Things I have"
        highlight="designed & shipped"
        description="Every project here went to production. Filter by category or search the stack to find what's relevant to you."
      >
        <div className="flex flex-wrap gap-x-5 gap-y-1 pt-2 font-mono text-xs text-fg-3">
          <span>{projects.length} case studies</span>
          {range ? <span>{range}</span> : null}
        </div>
      </PageHero>

      <section className="container-page py-16 lg:py-20">
        <ProjectsExplorer projects={projects} />
      </section>
    </>
  );
}
