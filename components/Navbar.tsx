"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { CloseIcon, MenuIcon } from "@/components/icons";
import { site } from "@/content/site";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/certificates", label: "Certificates" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "border-white/8 bg-ink/90 py-3 backdrop-blur-xl"
          : "border-transparent bg-transparent py-5"
      }`}
    >
      <nav className="container-page flex items-center justify-between gap-4">
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label={`${site.name} — home`}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-panel font-mono text-xs font-medium text-accent">
            {site.initials}
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="text-sm font-medium text-fg">{site.name}</span>
            <span className="font-mono text-xs text-fg-3">{site.role}</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 rounded-lg border border-white/8 bg-panel p-1.5 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded px-3 py-1.5 text-sm transition-colors duration-200 ${
                isActive(link.href)
                  ? "text-accent"
                  : "text-fg-2 hover:text-fg"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden rounded-lg bg-accent px-4 py-2 text-sm font-medium text-ink transition-colors duration-200 hover:bg-accent-2 sm:inline-flex"
          >
            Let&apos;s talk
          </Link>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-panel text-fg transition-colors duration-200 hover:border-white/20 md:hidden"
          >
            {open ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-x-0 top-[72px] z-40 origin-top px-5 transition-all duration-300 md:hidden ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-3 opacity-0"
        }`}
      >
        <div className="rounded-2xl border border-white/8 bg-panel p-2 shadow-2xl">
          <div className="flex flex-col gap-1">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: `${index * 45}ms` }}
                className={`rounded-lg px-4 py-3 text-base transition-colors duration-200 ${
                  isActive(link.href)
                    ? "bg-panel-2 text-accent"
                    : "text-fg-2 hover:bg-white/[0.03] hover:text-fg"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-2 flex items-center justify-center rounded-lg bg-accent px-4 py-3 text-base font-medium text-ink"
          >
            Start a project
          </Link>
        </div>
      </div>
    </header>
  );
}
