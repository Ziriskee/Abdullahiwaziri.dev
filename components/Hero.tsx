import { socialIcons } from "@/components/icons";
import { Reveal } from "@/components/motion";
import { GhostLink, PrimaryLink } from "@/components/ui";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="relative pb-20 pt-10 sm:pt-16 lg:pb-28">
      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-7">
          <Reveal>
            <p className="flex items-center gap-2 font-mono text-xs text-fg-2">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-ok" />
              {site.availability}
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="text-4xl font-medium leading-[1.08] tracking-tight text-fg sm:text-5xl lg:text-6xl">
              {site.name}
            </h1>
          </Reveal>

          <Reveal delay={140}>
            <p className="font-mono text-xs text-fg-3">{site.roles.join(" · ")}</p>
          </Reveal>

          <Reveal delay={200}>
            <p className="max-w-xl text-base leading-relaxed text-fg-2 sm:text-lg">
              {site.tagline} Currently a SIWES intern at Earlycode Institute,
              building real products with React and Django.
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="flex flex-wrap items-center gap-3">
              <PrimaryLink href="/projects">Explore my work</PrimaryLink>
              <GhostLink href="/contact">Start a conversation</GhostLink>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <span className="font-mono text-xs text-fg-3">Find me</span>
              <span aria-hidden className="h-px w-10 bg-line-2" />
              <div className="flex gap-2">
                {site.socials.map((social) => {
                  const Icon = socialIcons[social.label];
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={social.label}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-panel text-fg-2 transition-[border-color,color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-accent-text/40 hover:text-accent-text active:scale-[0.98]"
                    >
                      {Icon ? (
                        <Icon className="h-[18px] w-[18px]" />
                      ) : (
                        social.label.charAt(0)
                      )}
                    </a>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="mx-auto w-full max-w-md">
          <div className="rounded-[1.75rem] border border-line bg-sheer p-1.5">
            <div className="overflow-hidden rounded-[calc(1.75rem-0.375rem)] bg-panel-2">
              <div className="overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/avatar.png"
                  alt={`Illustrated portrait of ${site.name}`}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex items-center justify-between gap-3 px-4 py-4">
                <div>
                  <p className="text-sm font-medium text-fg">{site.name}</p>
                  <p className="font-mono text-xs text-fg-3">{site.location}</p>
                </div>
                <span className="flex shrink-0 items-center gap-2 text-xs text-fg-2">
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-ok" />
                  Open to work
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="container-page mt-16">
        <Reveal delay={120}>
          <div className="rounded-[1.75rem] border border-line bg-sheer p-1.5">
            <dl className="grid grid-cols-2 gap-6 rounded-[calc(1.75rem-0.375rem)] bg-panel-2 p-6 sm:grid-cols-4 sm:p-8">
            {site.stats.map((stat) => (
              <div key={stat.label} className="text-left">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block text-3xl font-medium tabular-nums text-fg">
                    {stat.value}
                    {stat.suffix}
                  </span>
                  <span className="mt-1 block font-mono text-xs text-fg-3">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
