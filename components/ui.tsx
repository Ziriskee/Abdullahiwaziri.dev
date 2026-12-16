import Link from "next/link";
import type { ReactNode } from "react";

import { ArrowRight } from "@/components/icons";

export function Prompt({ children }: { children: ReactNode }) {
  return (
    <span className="prompt-label">
      <span aria-hidden className="text-accent">
        {"> "}
      </span>
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
}) {
  return (
    <div className="flex max-w-2xl flex-col gap-3">
      <Prompt>{eyebrow}</Prompt>
      <h2 className="text-3xl font-medium leading-tight tracking-tight text-fg sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="text-base leading-relaxed text-fg-2">{description}</p>
      ) : null}
    </div>
  );
}

export function PrimaryLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-200 hover:bg-accent-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${className}`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </Link>
  );
}

export function GhostLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 rounded-lg border border-white/12 px-5 py-2.5 text-sm font-medium text-fg transition-colors duration-200 hover:border-white/25 hover:bg-white/[0.03] ${className}`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </Link>
  );
}

export function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative border-b border-white/8 py-16 lg:py-24">
      <div className="container-page flex max-w-3xl flex-col items-start gap-4 animate-fade-up">
        <Prompt>{eyebrow}</Prompt>
        <h1 className="text-4xl font-medium leading-[1.1] tracking-tight text-fg sm:text-5xl">
          {title} {highlight}
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-fg-2 sm:text-lg">
          {description}
        </p>
        {children}
      </div>
    </section>
  );
}

export function TechRow({ items }: { items: readonly string[] }) {
  return (
    <div className="border-y border-white/8 bg-panel/60">
      <div className="container-page flex flex-wrap items-center gap-x-6 gap-y-2 py-4 font-mono text-xs text-fg-3">
        {items.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </div>
  );
}
