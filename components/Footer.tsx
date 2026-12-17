import Link from "next/link";

import { MailIcon, PinIcon, socialIcons } from "./icons";
import { site } from "../content/site";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/certificates", label: "Certificates" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-ink">
      <div className="container-page grid gap-12 py-24 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-5">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-panel font-mono text-xs font-medium text-accent-text">
              {site.initials}
            </span>
            <span className="text-base font-medium text-fg">{site.name}</span>
          </Link>
          <p className="max-w-sm text-sm leading-relaxed text-fg-2">
            {site.tagline}
          </p>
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

        <div className="space-y-4">
          <h3 className="font-mono text-xs text-fg-3">Navigate</h3>
          <ul className="space-y-3 text-sm text-fg-2">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="link-underline inline-block transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:text-fg"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="font-mono text-xs text-fg-3">Get in touch</h3>
          <ul className="space-y-3 text-sm text-fg-2">
            <li>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:text-accent-text"
              >
                <MailIcon className="h-4 w-4" />
                {site.email}
              </a>
            </li>
            <li className="inline-flex items-start gap-2">
              <PinIcon className="mt-0.5 h-4 w-4 shrink-0" />
              {site.location}
            </li>
          </ul>
          <p className="inline-flex items-center gap-2 text-xs text-fg-3">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-ok" />
            {site.availability}
          </p>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-page flex flex-col items-start justify-between gap-3 py-6 text-xs text-fg-3 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. Built with Next.js,
            TypeScript &amp; Tailwind CSS.
          </p>
          <p className="font-mono">Designed &amp; built in the dark</p>
        </div>
      </div>
    </footer>
  );
}
