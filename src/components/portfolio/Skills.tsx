import type { ComponentType } from "react";
import { Code2, Layers, Server, ShieldCheck } from "lucide-react";
import type { SkillGroup } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const icons: Record<string, ComponentType<{ className?: string }>> = {
  code: Code2,
  layers: Layers,
  server: Server,
  shield: ShieldCheck,
};

function SkillCard({ group, index }: { group: SkillGroup; index: number }) {
  const Icon = icons[group.icon] ?? Code2;

  return (
    <Reveal delay={index * 80}>
      <div className="group h-full rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent-dim)] hover:shadow-[0_18px_40px_-24px_var(--glow-strong)]">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--chip)] text-[var(--accent)] transition-colors group-hover:border-[var(--accent-dim)]">
            <Icon className="h-5 w-5" />
          </span>
          <h3 className="text-base font-semibold text-[var(--text)]">
            {group.category}
          </h3>
        </div>

        <ul className="mt-5 flex flex-wrap gap-2">
          {group.items.map((item) => (
            <li
              key={item}
              className="rounded-lg border border-[var(--line)] bg-[var(--chip)] px-3 py-1.5 text-sm text-[var(--muted-text)] transition-colors hover:border-[var(--accent-dim)] hover:text-[var(--accent-soft)]"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

export default function Skills({ skillGroups }: { skillGroups: SkillGroup[] }) {
  return (
    <section id="skills" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Skills"
            title="Technical Skills"
            description="A practical toolkit spanning application development, enterprise systems, IT operations, and security."
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, index) => (
            <SkillCard key={group.id} group={group} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
