import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: ReactNode;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-14 max-w-2xl">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--chip)] px-3 py-1 text-xs font-medium tracking-[0.18em] text-[var(--accent-soft)] uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
        {eyebrow}
      </div>
      <h2 className="text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-[var(--muted-text)]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
