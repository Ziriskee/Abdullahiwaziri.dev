import type { Metadata } from "next";

import { CertificatesExplorer } from "@/components/CertificatesExplorer";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/ui";
import { getCertificates } from "@/lib/data";

export const metadata: Metadata = {
  title: "Certificates",
  description:
    "Verified certifications in cloud architecture, front-end engineering, containers and data.",
};

export default async function CertificatesPage() {
  const certificates = await getCertificates();
  const issuerCount = new Set(certificates.map((item) => item.issuer)).size;
  const skillCount = new Set(certificates.flatMap((item) => item.skills)).size;

  const summary = [
    { value: certificates.length, label: "Credentials earned" },
    { value: issuerCount, label: "Issuing organisations" },
    { value: skillCount, label: "Validated skills" },
  ];

  return (
    <>
      <PageHero
        eyebrow="Credentials"
        title="Certificates that"
        highlight="back the work"
        description="I keep learning in public. Each credential below links out to its verification page — filter by issuing organisation to explore."
      />

      <section className="container-page md:py-14">
        <div className="grid gap-4 sm:grid-cols-3">
          {summary.map((item, index) => (
            <Reveal key={item.label} delay={index * 90}>
              <div className="rounded-2xl border border-white/8 bg-panel p-6">
                <p className="text-3xl font-medium tabular-nums text-fg">
                  {item.value}
                </p>
                <p className="mt-1 font-mono text-xs text-fg-3">
                  {item.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-page pt-4 pb-16">
        <CertificatesExplorer certificates={certificates} />
      </section>
    </>
  );
}
