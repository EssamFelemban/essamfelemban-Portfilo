import type { Profile } from "@/data/portfolio";

export default function Footer({ profile }: { profile: Profile }) {
  return (
    <footer className="border-t border-[var(--line)] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-center sm:flex-row sm:px-8 sm:text-left">
        <p className="text-xs text-[var(--muted-text)]">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <p className="text-xs text-[var(--muted-text)]">
          {profile.name} · {profile.title} — {profile.location}
        </p>
      </div>
    </footer>
  );
}
