"use client";

import { useState, type FormEvent } from "react";

import { ArrowRight, CheckIcon } from "@/components/icons";

type Status = "idle" | "loading" | "success";

const fieldClass =
  "w-full rounded-lg border border-white/10 bg-panel-2 px-4 py-3 text-sm text-fg placeholder:text-fg-3 transition-colors duration-200 focus:border-accent/60 focus:outline-none";

const labelClass = "mb-2 block font-mono text-xs text-fg-3";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    );
    const mailto = `mailto:waziriabdullahi36@gmail.com?subject=${encodeURIComponent(
      subject,
    )}&body=${body}`;

    window.location.href = mailto;
    setStatus("success");
    form.reset();
  }

  if (status === "success") {
    return (
      <div className="flex min-h-[26rem] flex-col items-center justify-center gap-5 rounded-2xl border border-white/8 bg-panel p-10 text-center animate-fade-up">
        <span className="flex h-12 w-12 items-center justify-center rounded-lg border border-white/10 bg-panel-2 text-ok">
          <CheckIcon className="h-6 w-6" />
        </span>
        <h3 className="text-xl font-medium text-fg">Email client opened</h3>
        <p className="max-w-sm text-sm leading-relaxed text-fg-2">
          Your default mail app should have opened with a pre-filled message. If
          not, you can email me directly at waziriabdullahi36@gmail.com.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="rounded-lg border border-white/12 px-5 py-2.5 text-sm font-medium text-fg transition-colors duration-200 hover:border-white/25 hover:bg-white/[0.03]"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-white/8 bg-panel p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="name">
            Your name
          </label>
          <input
            id="name"
            name="name"
            required
            maxLength={120}
            placeholder="Abdullahi Waziri"
            className={fieldClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="email">
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={160}
            placeholder="you@example.com"
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="subject">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          required
          maxLength={180}
          placeholder="Internship opportunity"
          className={fieldClass}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          maxLength={4000}
          placeholder="Tell me about the opportunity, project, or just say hello."
          className={`${fieldClass} resize-none`}
        />
      </div>

      <button
        type="submit"
        className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-medium text-ink transition-colors duration-200 hover:bg-accent-2 sm:w-auto"
      >
        Send message
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      </button>

      <p className="text-xs text-fg-3">
        Opens your mail app with a pre-filled email. No data is stored on any
        server.
      </p>
    </form>
  );
}
