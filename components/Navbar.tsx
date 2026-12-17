"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { site } from "@/content/site";
import { MoonIcon, SunIcon } from "./icons";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/certificates", label: "Certificates" },
  { href: "/contact", label: "Contact" },
];

type Theme = "dark" | "light";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    setTheme(
      document.documentElement.dataset.theme === "light" ? "light" : "dark",
    );
  }, []);

  const toggleTheme = () => {
    const next: Theme =
      document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Persistence is best-effort; the in-page switch still applies.
    }
    setTheme(next);
  };

  const themeToggle = (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      }
      aria-pressed={theme === "light"}
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-sheer text-fg transition-[border-color,background-color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-line-2 active:scale-[0.98]"
    >
      {theme === "dark" ? (
        <SunIcon aria-hidden className="h-5 w-5" />
      ) : (
        <MoonIcon aria-hidden className="h-5 w-5" />
      )}
    </button>
  );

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
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        aria-label="Primary"
        className="mx-auto mt-6 flex w-max max-w-[calc(100%-2rem)] items-center gap-3 rounded-full border border-line bg-ink/80 px-2 py-2 backdrop-blur-xl sm:gap-5"
      >
        <Link
          href="/"
          className="group flex min-h-11 items-center gap-3"
          aria-label={`${site.name} — home`}
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-panel font-mono text-xs font-medium text-accent-text">
            {site.initials}
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="text-sm font-medium text-fg">{site.name}</span>
            <span className="font-mono text-xs text-fg-3">{site.role}</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`inline-flex min-h-11 items-center rounded-full px-3.5 text-sm transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                isActive(link.href)
                  ? "bg-sheer-2 text-accent-text"
                  : "text-fg-2 hover:text-fg"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {themeToggle}
          <Link
            href="/contact"
            className="hidden min-h-11 items-center rounded-full bg-accent px-5 text-sm font-medium text-ink transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-accent-2 active:scale-[0.98] sm:inline-flex"
          >
            Let&apos;s talk
          </Link>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-sheer text-fg transition-[border-color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:border-line-2 active:scale-[0.98] md:hidden"
          >
            <span aria-hidden className="relative block h-[18px] w-5">
              <span
                className="absolute left-0 top-0 block h-0.5 w-full rounded-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
                style={{
                  transform: open
                    ? "translateY(8px) rotate(45deg)"
                    : "translateY(0px) rotate(0deg)",
                }}
              />
              <span
                className="absolute left-0 top-0 block h-0.5 w-full rounded-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
                style={{
                  transform: open
                    ? "translateY(8px) rotate(-45deg)"
                    : "translateY(16px) rotate(0deg)",
                }}
              />
            </span>
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-x-4 top-[6.25rem] z-40 origin-top transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] md:hidden ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-3 opacity-0"
        }`}
      >
        <div className="rounded-[1.75rem] border border-line bg-ink/90 p-2 backdrop-blur-xl">
          <div className="flex flex-col gap-1">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                style={{
                  transitionDelay: open ? `${index * 70}ms` : "0ms",
                }}
                className={`min-h-11 rounded-full px-4 py-3 text-base transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  open
                    ? "translate-y-0 opacity-100"
                    : "translate-y-12 opacity-0"
                } ${
                  isActive(link.href)
                    ? "bg-sheer-2 text-accent-text"
                    : "text-fg-2 hover:bg-sheer hover:text-fg"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="mt-2 flex items-center">{themeToggle}</div>
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-2 flex min-h-11 items-center justify-center rounded-full bg-accent px-4 py-3 text-base font-medium text-ink transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98]"
            style={{ transitionDelay: open ? "280ms" : "0ms" }}
          >
            Start a project
          </Link>
        </div>
      </div>
    </header>
  );
}
