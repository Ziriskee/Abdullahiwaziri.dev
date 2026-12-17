import { GhostLink, PrimaryLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[70vh] flex-col items-center justify-center gap-6 py-24 text-center">
      <p className="animate-fade-up font-mono text-sm text-accent-text">
        {"// error 404"}
      </p>
      <h1 className="animate-fade-up text-5xl font-medium tracking-tight text-fg sm:text-7xl">
        Lost in the dark
      </h1>
      <p className="max-w-md animate-fade-in text-base leading-relaxed text-fg-2">
        The page you are looking for drifted off into deep space. Let&apos;s get
        you back to something useful.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <PrimaryLink href="/">Back home</PrimaryLink>
        <GhostLink href="/projects">Browse projects</GhostLink>
      </div>
    </section>
  );
}
