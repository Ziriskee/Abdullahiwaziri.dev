import Link from "next/link";

import { CertificateRow, ProjectCard } from "@/components/cards";
import { Hero } from "@/components/Hero";
import { ArrowRight, DownloadIcon, serviceIcons } from "@/components/icons";
import { Reveal } from "@/components/motion";
import { GhostLink, PrimaryLink, Prompt, SectionHeading } from "@/components/ui";
import { site } from "@/content/site";
import { getFeaturedCertificates, getProjects } from "@/lib/data";

export default async function HomePage() {
  const [projects, certificates] = await Promise.all([
    getProjects(),
    getFeaturedCertificates(3),
  ]);

  return (
    <>
      <Hero />

      {/* About — portrait + socials left, introduction right */}
      <section className="container-page py-24">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal className="mx-auto w-full max-w-md lg:mx-0">
            <div className="rounded-[1.75rem] border border-line bg-sheer p-1.5">
              <div className="overflow-hidden rounded-[calc(1.75rem-0.375rem)] bg-panel-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/avatar.png"
                  alt={`Illustrated portrait of ${site.name}`}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="flex flex-col gap-6">
            <SectionHeading
              eyebrow="about"
              title="A quick introduction"
            />
            <div className="space-y-4">
              {site.bio.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-sm leading-relaxed text-fg-2 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <GhostLink href="/contact">Work with me</GhostLink>
              <a
                href="/cv.pdf"
                download
                className="group inline-flex min-h-11 items-center gap-3 rounded-full border border-line px-6 py-3 pr-1.5 text-sm font-medium text-fg transition-[background-color,border-color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-line-2 hover:bg-sheer active:scale-[0.98]"
              >
                Download CV
                <span
                  aria-hidden
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-chip transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-y-0.5 group-hover:scale-105"
                >
                  <DownloadIcon className="h-4 w-4" />
                </span>
              </a>
            </div>

            <div className="grid gap-6 border-t border-line pt-6 sm:grid-cols-3">
              {site.skills.map((group) => (
                <div key={group.group} className="space-y-3">
                  <h4 className="font-mono text-xs text-fg-3">{group.group}</h4>
                  <ul className="space-y-1.5">
                    {group.items.map((item) => (
                      <li key={item} className="text-sm text-fg-2">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Portfolio — centered, all projects */}
      <section className="py-24">
        <div className="container-page">
          <SectionHeading
            centered
            eyebrow="selected work"
            title="Portfolio"
            description="A selection of projects I have designed and built — every one went to production."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <Reveal key={project.id} delay={index * 110} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <PrimaryLink href="/projects">All projects</PrimaryLink>
          </div>
        </div>
      </section>

      {/* What I do — text + button left, service cards right */}
      <section className="container-page py-24">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="what i do"
              title="From Python scripts to production web apps"
              description="Three ways I help turn ambitious ideas into products that load fast, scale calmly and work on every screen."
            />
            <div className="mt-6">
              <GhostLink href="/projects" className="self-start">
                My portfolio
              </GhostLink>
            </div>
          </Reveal>

          <div className="flex flex-col gap-4">
            {site.services.map((service, index) => {
              const Icon = serviceIcons[service.icon];
              return (
                <Reveal key={service.title} delay={index * 80}>
                  <div className="rounded-[1.5rem] border border-line bg-sheer p-1.5">
                    <div className="flex gap-4 rounded-[calc(1.5rem-0.375rem)] bg-panel p-6">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-panel-2 text-fg-2">
                        <Icon aria-hidden className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-base font-medium text-fg">
                          {service.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-fg-2">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Certificates preview */}
      <section className="py-24">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="credentials"
              title="Certificates"
              description="Completed courses with verification links — HTML, SQL and Python."
            />
            <Reveal delay={120}>
              <Link
                href="/certificates"
                className="group inline-flex min-h-11 items-center gap-3 self-start rounded-full border border-line px-6 py-3 pr-1.5 text-sm font-medium text-fg transition-[background-color,border-color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-line-2 hover:bg-sheer active:scale-[0.98] md:self-auto"
              >
                All certificates
                <span
                  aria-hidden
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-chip transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-px group-hover:scale-105"
                >
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </Reveal>
          </div>

          <div className="mt-10 border-t border-line">
            {certificates.map((certificate, index) => (
              <Reveal key={certificate.id} delay={index * 90}>
                <CertificateRow certificate={certificate} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="container-page py-24">
        <SectionHeading eyebrow="track record" title="Experience & education" />
        <div className="mt-10 space-y-4">
          {site.experience.map((role, index) => (
            <Reveal key={role.company} delay={index * 90}>
              <div className="group rounded-[1.75rem] border border-line bg-sheer p-1.5 transition-[border-color] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-line-2">
                <div className="grid gap-2 rounded-[calc(1.75rem-0.375rem)] bg-panel p-6 transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:bg-panel-2 md:grid-cols-[200px_1fr] md:items-start md:gap-6">
                  <div>
                    <p className="font-mono text-xs tabular-nums text-fg-3">
                      {role.period}
                    </p>
                    <p className="mt-1 text-base font-medium text-fg">
                      {role.company}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-fg-2">{role.role}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-fg-3">
                      {role.description}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-page pb-4">
        <Reveal>
          <div className="rounded-[1.75rem] border border-line bg-sheer p-1.5">
            <div className="rounded-[calc(1.75rem-0.375rem)] bg-panel-2 p-10 text-center sm:p-14">
              <div className="mx-auto max-w-2xl space-y-5">
                <Prompt>contact</Prompt>
                <h2 className="text-3xl font-medium tracking-tight text-fg sm:text-4xl">
                  Got something worth building?
                </h2>
                <p className="text-base leading-relaxed text-fg-2">
                  I take on a small number of projects each quarter so every
                  build gets real attention. Tell me what you have in mind — I
                  usually reply within 24 hours.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  <PrimaryLink href="/contact">Get in touch</PrimaryLink>
                  <a
                    href={`mailto:${site.email}`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium text-fg transition-[background-color,border-color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-line-2 hover:bg-sheer active:scale-[0.98]"
                  >
                    {site.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
