import Link from "next/link";
import type { ReactNode } from "react";

import { ArrowRight } from "@/components/icons";

export function Prompt({ children }: { children: ReactNode }) {
  return <span className="prompt-label">{children}</span>;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  centered?: boolean;
}) {
  return (
    <div
      className={`flex flex-col gap-3 ${
        centered ? "mx-auto items-center text-center" : "max-w-2xl"
      }`}
    >
      <Prompt>{eyebrow}</Prompt>
      <h2 className="text-3xl font-medium leading-tight tracking-tight text-fg sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p
          className={`text-base leading-relaxed text-fg-2 ${
            centered ? "max-w-2xl" : ""
          }`}
        >
          {description}
        </p>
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
      className={`group inline-flex min-h-11 items-center gap-3 rounded-full bg-accent px-6 py-3 pr-1.5 text-sm font-medium text-ink transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-accent-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text active:scale-[0.98] ${className}`}
    >
      {children}
      <span
        aria-hidden
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-chip transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-px group-hover:scale-105"
      >
        <ArrowRight className="h-4 w-4" />
      </span>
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
      className={`group inline-flex min-h-11 items-center gap-3 rounded-full border border-line px-6 py-3 pr-1.5 text-sm font-medium text-fg transition-[background-color,border-color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-line-2 hover:bg-sheer active:scale-[0.98] ${className}`}
    >
      {children}
      <span
        aria-hidden
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-chip transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-px group-hover:scale-105"
      >
        <ArrowRight className="h-4 w-4" />
      </span>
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
    <section className="relative border-b border-line py-24">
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

