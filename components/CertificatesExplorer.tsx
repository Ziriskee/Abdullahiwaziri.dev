"use client";

import { useMemo, useState } from "react";

import { CertificateRow } from "@/components/cards";
import type { CertificateView } from "@/lib/data";

export function CertificatesExplorer({
  certificates,
}: {
  certificates: CertificateView[];
}) {
  const [issuer, setIssuer] = useState("All");

  const issuers = useMemo(
    () => ["All", ...Array.from(new Set(certificates.map((item) => item.issuer)))],
    [certificates],
  );

  const filtered = useMemo(
    () =>
      issuer === "All"
        ? certificates
        : certificates.filter((item) => item.issuer === issuer),
    [certificates, issuer],
  );

  return (
    <div className="space-y-10">
      <div className="rounded-[1.75rem] border border-line bg-sheer p-1.5">
        <div className="flex flex-wrap gap-2 rounded-[calc(1.75rem-0.375rem)] bg-panel-2 p-4">
          {issuers.map((item) => {
            const active = item === issuer;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setIssuer(item)}
                aria-pressed={active}
                className={`inline-flex min-h-11 items-center rounded-full px-4 py-2.5 text-sm font-medium transition-[background-color,border-color,color,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] ${
                  active
                    ? "bg-accent text-ink"
                    : "border border-line text-fg-2 hover:border-line-2 hover:text-fg"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-t border-line">
        {filtered.map((certificate, index) => (
          <div
            key={certificate.id}
            className="animate-fade-up"
            style={{ animationDelay: `${Math.min(index, 6) * 70}ms` }}
          >
            <CertificateRow certificate={certificate} />
          </div>
        ))}
      </div>

      <p className="text-center font-mono text-xs text-fg-3">
        Showing {filtered.length} of {certificates.length} credentials
      </p>
    </div>
  );
}
