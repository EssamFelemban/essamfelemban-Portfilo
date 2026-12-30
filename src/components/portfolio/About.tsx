import type { AboutSection, FocusArea } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function About({
  about,
  focusAreas,
}: {
  about: AboutSection;
  focusAreas: FocusArea[];
}) {
  return (
    <section id="about" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="About"
            title={about.heading}
            description={about.lead}
          />
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <div className="space-y-5">
              {about.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-relaxed text-[var(--muted-text)]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {focusAreas.map((area, index) => (
              <Reveal key={area.id} delay={index * 70}>
                <div className="group h-full rounded-xl border border-[var(--line)] bg-[var(--card)] p-5 transition-all duration-300 hover:border-[var(--accent-dim)] hover:bg-[var(--card-hover)]">
                  <h3 className="text-sm font-semibold text-[var(--text)]">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted-text)]">
                    {area.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
