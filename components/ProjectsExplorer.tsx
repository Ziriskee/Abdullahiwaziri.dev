"use client";

import { useMemo, useState } from "react";

import { ProjectCard } from "@/components/cards";
import type { ProjectView } from "@/lib/data";

export function ProjectsExplorer({ projects }: { projects: ProjectView[] }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((project) => project.category)))],
    [projects],
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = category === "All" || project.category === category;
      const matchesQuery =
        needle.length === 0 ||
        [project.title, project.tagline, project.summary, ...project.stack]
          .join(" ")
          .toLowerCase()
          .includes(needle);
      return matchesCategory && matchesQuery;
    });
  }, [projects, category, query]);

  return (
    <div className="space-y-10">
      <div className="rounded-[1.75rem] border border-line bg-sheer p-1.5">
        <div className="flex flex-col gap-4 rounded-[calc(1.75rem-0.375rem)] bg-panel-2 p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((item) => {
            const active = item === category;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={active}
                className={`inline-flex min-h-11 items-center rounded-full px-4 py-2.5 text-sm font-medium transition-[background-color,border-color,color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] ${
                  active
                    ? "bg-accent text-ink"
                    : "border border-line text-fg-2 hover:border-line-2 hover:text-fg"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <label className="relative flex w-full items-center lg:max-w-xs">
          <span className="sr-only">Search projects</span>
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.6}
            className="pointer-events-none absolute left-4 h-4 w-4 text-fg-3"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.2-3.2" strokeLinecap="round" />
          </svg>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search stack or title..."
            className="min-h-11 w-full rounded-full border border-line bg-ink py-3 pl-11 pr-5 text-sm text-fg placeholder:text-fg-3 transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] focus:border-accent-text/60 focus:outline-none"
          />
        </label>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[1.75rem] border border-dashed border-line bg-sheer p-16 text-center">
          <p className="text-lg font-medium text-fg">
            No projects match that filter
          </p>
          <p className="mt-2 text-sm text-fg-2">
            Try a different category or clear your search.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
            className="mt-6 inline-flex min-h-11 items-center rounded-full bg-accent px-6 py-3 text-sm font-medium text-ink transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-accent-2 active:scale-[0.98]"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, index) => (
            <div
              key={project.id}
              className="h-full animate-fade-up"
              style={{ animationDelay: `${Math.min(index, 6) * 70}ms` }}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      )}

      <p className="text-center font-mono text-xs text-fg-3">
        Showing {filtered.length} of {projects.length} projects
      </p>
    </div>
  );
}
