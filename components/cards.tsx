import Link from "next/link";

import {
  ArrowUpRight,
  CheckIcon,
  ExternalLink,
  GithubIcon,
} from "@/components/icons";
import type { CertificateView, ProjectView } from "@/lib/data";

export function ProjectCard({
  project,
  compact = false,
}: {
  project: ProjectView;
  compact?: boolean;
}) {
  return (
    <article className="group flex h-full flex-col rounded-[1.75rem] border border-line bg-sheer p-1.5 transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-line-2">
      <div className="flex h-full flex-1 flex-col overflow-hidden rounded-[calc(1.75rem-0.375rem)] bg-panel transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:bg-panel-2">
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line">
        {project.coverUrl ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={project.coverUrl}
            alt={`${project.title} preview`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full bg-panel-2" />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-baseline justify-between gap-3">
          <span className="font-mono text-xs text-fg-3">{project.category}</span>
          <span className="font-mono text-xs tabular-nums text-fg-3">
            {project.year}
          </span>
        </div>

        <div className="space-y-1.5">
          <h3 className="text-lg font-medium tracking-tight text-fg">
            {project.title}
          </h3>
          <p className="text-sm text-fg-2">{project.tagline}</p>
        </div>

        <p className="line-clamp-3 text-sm leading-relaxed text-fg-3">
          {project.summary}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {project.stack.slice(0, compact ? 3 : 5).map((tech) => (
            <span
              key={tech}
              className="rounded border border-line px-2 py-0.5 text-xs text-fg-3"
            >
              {tech}
            </span>
          ))}
          {project.stack.length > (compact ? 3 : 5) ? (
            <span className="rounded border border-line px-2 py-0.5 text-xs text-fg-3">
              +{project.stack.length - (compact ? 3 : 5)}
            </span>
          ) : null}
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4">
          <Link
            href={`/projects/${project.slug}`}
            className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-fg-2 transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:text-accent-text"
          >
            Case study
            <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </Link>
          <div className="flex items-center gap-2">
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${project.title} source code`}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-fg-3 transition-[border-color,color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-line-2 hover:text-fg active:scale-[0.98]"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
            ) : null}
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${project.title} live site`}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-fg-3 transition-[border-color,color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-line-2 hover:text-fg active:scale-[0.98]"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
      </div>
    </article>
  );
}

export function CertificateRow({
  certificate,
}: {
  certificate: CertificateView;
}) {
  return (
    <article className="group grid gap-3 border-b border-line py-5 md:grid-cols-[1fr_auto] md:items-center md:gap-6">
      <div className="space-y-2">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="text-base font-medium text-fg">{certificate.title}</h3>
          <span className="font-mono text-xs text-fg-3">
            {certificate.issuer} · {certificate.issuedOn}
          </span>
        </div>
        <p className="max-w-2xl text-sm leading-relaxed text-fg-2">
          {certificate.description}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {certificate.skills.map((skill) => (
            <span
              key={skill}
              className="rounded border border-line px-2 py-0.5 text-xs text-fg-3"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4 md:flex-col md:items-end md:gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-fg-3">
          <CheckIcon className="h-3.5 w-3.5 text-ok" />
          {certificate.credentialId ?? "Verified"}
        </span>
        {certificate.credentialUrl ? (
          <a
            href={certificate.credentialUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-fg-2 transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:text-accent-text"
          >
            Verify
            <ArrowUpRight className="h-4 w-4" />
          </a>
        ) : null}
      </div>
    </article>
  );
}
