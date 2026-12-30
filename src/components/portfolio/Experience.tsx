import { Briefcase, MapPin } from "lucide-react";
import type { Experience } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience({ experiences }: { experiences: Experience[] }) {
  return (
    <section id="experience" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="Professional Experience"
            description="Roles where I have supported systems, users, and business processes."
          />
        </Reveal>

        <div className="relative">
          <div
            aria-hidden
            className="absolute left-[19px] top-2 hidden h-[calc(100%-1rem)] w-px bg-[var(--line)] sm:block"
          />
          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <Reveal key={exp.id} delay={index * 90}>
                <article className="group relative rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 transition-all duration-300 hover:border-[var(--accent-dim)] hover:bg-[var(--card-hover)] sm:pl-16">
                  <span
                    aria-hidden
                    className="absolute left-4 top-8 hidden h-3 w-3 rounded-full border-2 border-[var(--accent)] bg-[var(--bg)] transition-transform duration-300 group-hover:scale-125 sm:block"
                  />

                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold text-[var(--text)]">
                        {exp.company}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[var(--accent-soft)]">
                        {exp.role}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--chip)] px-3 py-1 text-xs text-[var(--muted-text)]">
                      <Briefcase className="h-3.5 w-3.5" />
                      {exp.period}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center gap-1.5 text-xs text-[var(--muted-text)]">
                    <MapPin className="h-3.5 w-3.5" />
                    {exp.location}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--muted-text)]">
                    {exp.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {exp.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-3 text-sm leading-relaxed text-[var(--muted-text)]"
                      >
                        <span
                          aria-hidden
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  {exp.placeholderNote ? (
                    <p className="mt-5 rounded-lg border border-dashed border-[var(--line)] bg-[var(--chip)] px-3 py-2 text-xs text-[var(--muted-text)]">
                      Note: {exp.placeholderNote}
                    </p>
                  ) : null}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
