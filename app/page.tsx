import Link from "next/link";

import { CertificateRow, ProjectCard } from "@/components/cards";
import { Hero } from "@/components/Hero";
import { ArrowRight, serviceIcons } from "@/components/icons";
import { Reveal } from "@/components/motion";
import { GhostLink, PrimaryLink, Prompt, SectionHeading, TechRow } from "@/components/ui";
import { site } from "@/content/site";
import { getFeaturedCertificates, getFeaturedProjects } from "@/lib/data";

export default async function HomePage() {
  const [projects, certificates] = await Promise.all([
    getFeaturedProjects(3),
    getFeaturedCertificates(3),
  ]);

  return (
    <>
      <Hero />

      <TechRow items={site.marquee} />

      {/* What I do */}
      <section className="container-page py-20 lg:py-24">
        <SectionHeading
          eyebrow="What I do"
          title="From Python scripts to production web apps"
          description="Three ways I help turn ambitious ideas into products that load fast, scale calmly and work on every screen."
        />

        <div className="mt-10 border-t border-white/8">
          {site.services.map((service, index) => {
            const Icon = serviceIcons[service.icon];
            return (
              <Reveal key={service.title} delay={index * 80}>
                <div className="grid gap-2 border-b border-white/8 py-6 md:grid-cols-[3rem_15rem_1fr] md:items-baseline md:gap-6">
                  <span className="font-mono text-xs tabular-nums text-fg-3">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="flex items-center gap-2.5 text-base font-medium text-fg">
                    <Icon
                      aria-hidden
                      className="h-[18px] w-[18px] shrink-0 text-fg-2"
                    />
                    {service.title}
                  </h3>
                  <p className="max-w-2xl text-sm leading-relaxed text-fg-2">
                    {service.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-16 grid gap-10 rounded-2xl border border-white/8 bg-panel p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
          <Reveal>
            <div className="space-y-5">
              <h3 className="text-2xl font-medium tracking-tight text-fg sm:text-3xl">
                A quick introduction
              </h3>
              {site.bio.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-sm leading-relaxed text-fg-2 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
              <GhostLink href="/contact">Work with me</GhostLink>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="grid gap-6 sm:grid-cols-3">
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

      {/* Featured projects preview */}
      <section className="py-20 lg:py-24">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Selected work"
              title="Recent projects"
              description="A preview of recent builds, with full case studies on the projects page."
            />
            <Reveal delay={120}>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 self-start rounded-lg border border-white/12 px-4 py-2 text-sm font-medium text-fg transition-colors duration-200 hover:border-white/25 hover:bg-white/[0.03] md:self-auto"
              >
                All projects
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <Reveal key={project.id} delay={index * 110}>
                <ProjectCard project={project} compact />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates preview */}
      <section className="py-20 lg:py-24">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Credentials"
              title="Certificates"
              description="Completed courses with verification links — HTML, SQL and Python."
            />
            <Reveal delay={120}>
              <Link
                href="/certificates"
                className="group inline-flex items-center gap-2 self-start rounded-lg border border-white/12 px-4 py-2 text-sm font-medium text-fg transition-colors duration-200 hover:border-white/25 hover:bg-white/[0.03] md:self-auto"
              >
                All certificates
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-10 border-t border-white/8">
            {certificates.map((certificate, index) => (
              <Reveal key={certificate.id} delay={index * 90}>
                <CertificateRow certificate={certificate} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="container-page py-20 lg:py-24">
        <SectionHeading eyebrow="Track record" title="Experience & education" />
        <div className="mt-10 space-y-4">
          {site.experience.map((role, index) => (
            <Reveal key={role.company} delay={index * 90}>
              <div className="grid gap-2 rounded-2xl border border-white/8 bg-panel p-6 transition-colors duration-200 hover:border-white/16 md:grid-cols-[200px_1fr] md:items-start md:gap-6">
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
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-page pb-8">
        <Reveal>
          <div className="rounded-2xl border border-white/8 bg-panel p-10 text-center sm:p-14">
            <div className="mx-auto max-w-2xl space-y-5">
              <Prompt>contact</Prompt>
              <h2 className="text-3xl font-medium tracking-tight text-fg sm:text-4xl">
                Got something worth building?
              </h2>
              <p className="text-base leading-relaxed text-fg-2">
                I take on a small number of projects each quarter so every build
                gets real attention. Tell me what you have in mind — I usually
                reply within 24 hours.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <PrimaryLink href="/contact">Get in touch</PrimaryLink>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/12 px-5 py-2.5 text-sm font-medium text-fg transition-colors duration-200 hover:border-white/25 hover:bg-white/[0.03]"
                >
                  {site.email}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
