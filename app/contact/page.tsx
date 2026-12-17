import type { Metadata } from "next";

import { ContactForm } from "@/components/ContactForm";
import { MailIcon, PhoneIcon, PinIcon, socialIcons } from "@/components/icons";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name} — available for freelance projects and full-time roles.`,
};

export default function ContactPage() {
  const details = [
    { icon: MailIcon, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: PhoneIcon, label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    { icon: PinIcon, label: "Based in", value: site.location, href: null },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's build something"
        highlight="worth shipping"
        description="Tell me about your product, your timeline and what success looks like. Every message lands straight in my inbox — no forms disappearing into the void."
      />

      <section className="container-page grid gap-10 py-24 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal className="space-y-6">
          <div className="rounded-[1.75rem] border border-line bg-sheer p-1.5">
            <div className="space-y-4 rounded-[calc(1.75rem-0.375rem)] bg-panel-2 p-6 sm:p-8">
            <h2 className="text-lg font-medium text-fg">Direct lines</h2>
            <ul className="space-y-4">
              {details.map((detail) => (
                <li key={detail.label} className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-ink text-fg-2">
                    <detail.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-xs text-fg-3">
                      {detail.label}
                    </p>
                    {detail.href ? (
                      <a
                        href={detail.href}
                        className="text-sm font-medium text-fg transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:text-accent-text"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-fg">
                        {detail.value}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 border-t border-line pt-5">
              {site.socials.map((social) => {
                const Icon = socialIcons[social.label];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 py-2.5 text-xs font-medium text-fg-2 transition-[border-color,color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-line-2 hover:text-fg active:scale-[0.98]"
                  >
                    {Icon ? <Icon className="h-4 w-4" /> : null}
                    {social.handle}
                  </a>
                );
              })}
            </div>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-line bg-sheer p-1.5">
            <div className="rounded-[calc(1.75rem-0.375rem)] bg-panel-2 p-6">
              <p className="flex items-center gap-2 text-sm font-medium text-fg">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-ok" />
                {site.availability}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-fg-2">
                Two project slots open for next quarter. Response time averages
                under 24 hours.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </section>
    </>
  );
}
