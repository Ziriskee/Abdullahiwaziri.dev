import type { Metadata } from "next";

import { ContactForm } from "@/components/ContactForm";
import { MailIcon, PhoneIcon, PinIcon, socialIcons } from "@/components/icons";
import { Reveal } from "@/components/motion";
import { PageHero, Prompt } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name} — available for freelance projects and full-time roles.`,
};

const faqs = [
  {
    question: "How fast do you reply?",
    answer:
      "Usually within 24 hours on weekdays. If it's urgent, mention it in the subject line and I'll bump it to the top.",
  },
  {
    question: "What does a typical engagement look like?",
    answer:
      "A short discovery call, a written scope with milestones, then weekly demos. Most builds run between 3 and 12 weeks.",
  },
  {
    question: "Do you take on long-term retainers?",
    answer:
      "Yes — I keep two retainer slots open for ongoing product work, performance audits and design-system maintenance.",
  },
];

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

      <section className="container-page grid gap-10 py-16 lg:grid-cols-[0.85fr_1.15fr] lg:py-20">
        <Reveal className="space-y-6">
          <div className="space-y-4 rounded-2xl border border-white/8 bg-panel p-6 sm:p-8">
            <h2 className="text-lg font-medium text-fg">Direct lines</h2>
            <ul className="space-y-4">
              {details.map((detail) => (
                <li key={detail.label} className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-panel-2 text-fg-2">
                    <detail.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-xs text-fg-3">
                      {detail.label}
                    </p>
                    {detail.href ? (
                      <a
                        href={detail.href}
                        className="text-sm font-medium text-fg transition-colors duration-200 hover:text-accent"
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

            <div className="flex flex-wrap gap-2 border-t border-white/8 pt-5">
              {site.socials.map((social) => {
                const Icon = socialIcons[social.label];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3.5 py-2 text-xs font-medium text-fg-2 transition-colors duration-200 hover:border-white/25 hover:text-fg"
                  >
                    {Icon ? <Icon className="h-4 w-4" /> : null}
                    {social.handle}
                  </a>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-white/8 bg-panel p-6">
            <p className="flex items-center gap-2 text-sm font-medium text-fg">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-ok" />
              {site.availability}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-fg-2">
              Two project slots open for next quarter. Response time averages
              under 24 hours.
            </p>
          </div>

          <div className="space-y-3">
            <Prompt>faq</Prompt>
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-white/8 bg-panel p-5 transition-colors duration-200 hover:border-white/16"
                open={index === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-fg">
                  {faq.question}
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded border border-white/12 font-mono text-xs text-accent transition-transform duration-200 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-fg-2">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </section>
    </>
  );
}
