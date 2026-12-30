import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Projects({ projects }: { projects: Project[] }) {
  return (
    <section id="projects" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Projects"
            title="Project Portfolio"
            description="Selected work and ongoing builds. Project details are placeholders until verified entries are added."
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 80}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--card)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--accent-dim)] hover:shadow-[0_24px_50px_-28px_var(--glow-strong)]">
                <div className="relative flex h-40 items-center justify-center overflow-hidden border-b border-[var(--line)] bg-[var(--chip)]">
                  <div className="absolute inset-0 bg-[var(--grid)] opacity-40" />
                  {project.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="relative h-full w-full object-cover"
                    />
                  ) : (
                    <span className="relative text-sm font-semibold tracking-[0.2em] text-[var(--muted-text)] uppercase">
                      {project.title}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-base font-semibold text-[var(--text)]">
                      {project.title}
                    </h3>
                    {project.isPlaceholder ? (
                      <span className="shrink-0 rounded-md border border-dashed border-[var(--line)] px-2 py-0.5 text-[10px] tracking-wide text-[var(--muted-text)] uppercase">
                        Placeholder
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--muted-text)]">
                    {project.description}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-[var(--line)] bg-[var(--chip)] px-2.5 py-1 text-xs text-[var(--muted-text)]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-soft)] transition-colors hover:text-[var(--accent)]"
                    >
                      <Github className="h-4 w-4" />
                      View on GitHub
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
