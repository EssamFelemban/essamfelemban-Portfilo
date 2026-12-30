import type { ComponentType } from "react";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import type { ContactLink, ContactSettings } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const icons: Record<string, ComponentType<{ className?: string }>> = {
  mail: Mail,
  linkedin: Linkedin,
  github: Github,
  globe: Mail,
};

export default function Contact({
  contact,
  links,
}: {
  contact: ContactSettings;
  links: ContactLink[];
}) {
  return (
    <section id="contact" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title={contact.heading}
            description={contact.description}
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="h-full rounded-2xl border border-[var(--line)] bg-[var(--card)] p-7">
              <h3 className="text-lg font-semibold text-[var(--text)]">
                {contact.lead}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted-text)]">
                {contact.description}
              </p>

              <a
                href={`mailto:${contact.email}`}
                className="mt-7 flex items-center justify-between gap-4 rounded-xl border border-[var(--line)] bg-[var(--chip)] px-5 py-4 transition-colors hover:border-[var(--accent-dim)]"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-medium break-all text-[var(--text)]">
                    {contact.email}
                  </span>
                </span>
                <Send className="h-4 w-4 shrink-0 text-[var(--accent)]" />
              </a>

              {contact.placeholderNote ? (
                <p className="mt-5 rounded-lg border border-dashed border-[var(--line)] px-3 py-2 text-xs text-[var(--muted-text)]">
                  Note: {contact.placeholderNote}
                </p>
              ) : null}
            </div>
          </Reveal>

          <Reveal delay={90}>
            <div className="grid gap-4 sm:grid-cols-2">
              {links.map((link) => {
                const Icon = icons[link.icon] ?? Mail;
                const external = link.href.startsWith("http");
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group flex items-center gap-4 rounded-xl border border-[var(--line)] bg-[var(--card)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent-dim)] hover:bg-[var(--card-hover)]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--chip)] text-[var(--accent)] transition-colors group-hover:border-[var(--accent-dim)]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-[var(--text)]">
                        {link.label}
                      </span>
                      <span className="block truncate text-xs text-[var(--muted-text)]">
                        {link.handle}
                      </span>
                    </span>
                  </a>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
