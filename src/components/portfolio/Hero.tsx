
import { ArrowRight, Mail, MapPin } from "lucide-react";
import type { Profile } from "@/data/portfolio";
import Reveal from "./Reveal";

export default function Hero({ profile }: { profile: Profile }) {
  const scrollTo = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[var(--glow)] blur-[140px]" />
        <div className="absolute inset-0 bg-[var(--grid)] opacity-[0.35]" />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--chip)] px-3 py-1.5 text-xs font-medium tracking-wide text-[var(--accent-soft)]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              </span>
              {profile.availability}
            </div>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-7 text-4xl font-bold tracking-tight text-[var(--text)] sm:text-6xl">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] bg-clip-text text-transparent">
                {profile.name}
              </span>
            </h1>
          </Reveal>

          <Reveal delay={140}>
            <p className="mt-5 text-lg font-medium text-[var(--accent-soft)] sm:text-xl">
              {profile.title}
            </p>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--muted-text)] sm:text-lg">
              {profile.tagline}
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => scrollTo("projects")}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-[var(--accent-contrast)] transition-all hover:gap-3 hover:shadow-[0_0_30px_var(--glow-strong)]"
              >
                View Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--chip)] px-6 py-3.5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-soft)]"
              >
                <Mail className="h-4 w-4" />
                Contact Me
              </button>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--muted-text)]">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[var(--accent)]" />
                {profile.location}
              </span>
              <span className="hidden h-1 w-1 rounded-full bg-[var(--muted-text)] sm:block" />
              <span>Software Development · IT Operations · Cybersecurity</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
