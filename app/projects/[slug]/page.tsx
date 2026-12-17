import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ProjectCard } from "@/components/cards";
import {
  ArrowRight,
  CheckIcon,
  ExternalLink,
  GithubIcon,
} from "@/components/icons";
import { Reveal } from "@/components/motion";
import { PrimaryLink, Prompt } from "@/components/ui";
import { getProjectBySlug, getProjects } from "@/lib/data";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return { title: project.title, description: project.summary };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) notFound();

  const all = await getProjects();
  const related = all.filter((item) => item.slug !== project.slug).slice(0, 3);

  const meta = [
    { label: "Role", value: project.role },
    { label: "Year", value: String(project.year) },
    { label: "Category", value: project.category },
  ];

  return (
    <article className="pb-10">
      <section className="border-b border-line py-24">
        <div className="container-page space-y-8">
          <Link
            href="/projects"
            className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium text-fg-2 transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:text-accent-text"
          >
            <ArrowRight className="h-4 w-4 rotate-180 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-x-0.5" />
            Back to all projects
          </Link>

          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-6 animate-fade-up">
              <Prompt>
                {project.category} · {project.year}
              </Prompt>
              <h1 className="text-4xl font-medium leading-[1.1] tracking-tight text-fg sm:text-5xl">
                {project.title}
              </h1>
              <p className="text-lg text-fg-2">{project.tagline}</p>
              <p className="max-w-xl text-base leading-relaxed text-fg-3">
                {project.summary}
              </p>
              <div className="flex flex-wrap gap-3">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group inline-flex min-h-11 items-center gap-3 rounded-full bg-accent px-6 py-3 pr-1.5 text-sm font-medium text-ink transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-accent-2 active:scale-[0.98]"
                  >
                    Visit live site
                    <span
                      aria-hidden
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-chip transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-px group-hover:scale-105"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </span>
                  </a>
                ) : null}
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group inline-flex min-h-11 items-center gap-3 rounded-full border border-line px-6 py-3 pr-1.5 text-sm font-medium text-fg transition-[background-color,border-color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-line-2 hover:bg-sheer active:scale-[0.98]"
                  >
                    Source code
                    <span
                      aria-hidden
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-chip transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-px group-hover:scale-105"
                    >
                      <GithubIcon className="h-4 w-4" />
                    </span>
                  </a>
                ) : null}
              </div>
            </div>

            <div className="animate-fade-in">
              <div className="rounded-[1.75rem] border border-line bg-sheer p-1.5">
                <div className="overflow-hidden rounded-[calc(1.75rem-0.375rem)] bg-panel-2">
                  {project.coverUrl ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={project.coverUrl}
                      alt={`${project.title} cover`}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  ) : (
                    <div className="aspect-[16/10] w-full bg-panel-2" />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page grid gap-10 py-24 lg:grid-cols-[1.4fr_0.6fr]">
        <Reveal className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-2xl font-medium tracking-tight text-fg">
              Overview
            </h2>
            <p className="text-base leading-relaxed text-fg-2">
              {project.description}
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-medium tracking-tight text-fg">
              Impact &amp; highlights
            </h2>
            <ul className="space-y-3">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 rounded-2xl border border-line bg-panel p-4"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border border-line bg-panel-2 text-ok">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm leading-relaxed text-fg-2">
                    {highlight}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <aside className="sticky top-28 rounded-[1.75rem] border border-line bg-sheer p-1.5">
            <div className="space-y-6 rounded-[calc(1.75rem-0.375rem)] bg-panel-2 p-6">
            {meta.map((item) => (
              <div key={item.label}>
                <Prompt>{item.label}</Prompt>
                <p className="mt-1.5 text-sm font-medium text-fg">
                  {item.value}
                </p>
              </div>
            ))}
            <div>
              <Prompt>Tech stack</Prompt>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-line px-2 py-0.5 text-xs text-fg-2"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <PrimaryLink href="/contact" className="w-full justify-center">
              Build something similar
            </PrimaryLink>
            </div>
          </aside>
        </Reveal>
      </section>

      {related.length > 0 ? (
        <section className="container-page pb-8">
          <Prompt>more work</Prompt>
          <h2 className="mt-3 text-2xl font-medium tracking-tight text-fg">
            More projects
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => (
              <Reveal key={item.id} delay={index * 100} className="h-full">
                <ProjectCard project={item} compact />
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}
