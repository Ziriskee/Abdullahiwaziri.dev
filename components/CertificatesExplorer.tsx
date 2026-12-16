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
      <div className="flex flex-wrap gap-2 rounded-2xl border border-white/8 bg-panel p-4">
        {issuers.map((item) => {
          const active = item === issuer;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setIssuer(item)}
              className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                active
                  ? "bg-accent text-ink"
                  : "border border-white/10 text-fg-2 hover:border-white/25 hover:text-fg"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      <div className="border-t border-white/8">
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
