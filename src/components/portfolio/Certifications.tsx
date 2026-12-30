import { Award, BadgeCheck, ExternalLink } from "lucide-react";
import type { Certification } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Certifications({
  certifications,
}: {
  certifications: Certification[];
}) {
  return (
    <section id="certifications" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Certifications"
            title="Professional Certifications"
            description="Formal credentials across security and IT service management."
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert, index) => (
            <Reveal key={cert.id} delay={index * 70}>
              <div className="group flex h-full flex-col rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent-dim)] hover:shadow-[0_18px_40px_-24px_var(--glow-strong)]">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--chip)] text-[var(--accent)] transition-colors group-hover:border-[var(--accent-dim)]">
                  <Award className="h-5 w-5" />
                </span>

                <h3 className="mt-5 text-base font-semibold text-[var(--text)]">
                  {cert.name}
                </h3>
                <p className="mt-1 text-sm text-[var(--muted-text)]">{cert.issuer}</p>

                <dl className="mt-5 space-y-2 border-t border-[var(--line)] pt-4 text-xs text-[var(--muted-text)]">
                  <div className="flex justify-between gap-3">
                    <dt>Issued</dt>
                    <dd className="text-right">{cert.issued}</dd>
                  </div>
                  {cert.credentialId ? (
                    <div className="flex justify-between gap-3">
                      <dt>Credential ID</dt>
                      <dd className="text-right">{cert.credentialId}</dd>
                    </div>
                  ) : null}
                </dl>

                {cert.verifyUrl ? (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-soft)] hover:text-[var(--accent)]"
                  >
                    <BadgeCheck className="h-3.5 w-3.5" />
                    Verify credential
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
