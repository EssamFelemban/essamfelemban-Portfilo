
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import type { NavLink, Profile } from "@/data/portfolio";
import AuthControls from "./AuthControls";

export default function Navbar({
  navLinks,
  profile,
}: {
  navLinks: NavLink[];
  profile: Profile;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(navLinks[0]?.targetId ?? "home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.targetId))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { threshold: [0.25, 0.5], rootMargin: "-80px 0px -40% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [navLinks]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    const target = document.getElementById(id);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[var(--line)] bg-[var(--nav-bg)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            go("home");
          }}
          className="flex items-center gap-3"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent)] text-sm font-bold text-[var(--accent-contrast)]">
            {profile.initials}
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-[var(--text)] sm:block">
            {profile.name}
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.targetId}`}
                onClick={(e) => {
                  e.preventDefault();
                  go(link.targetId);
                }}
                aria-current={active === link.targetId ? "true" : undefined}
                className={`rounded-md px-3 py-2 text-sm transition-colors ${
                  active === link.targetId
                    ? "bg-[var(--chip)] text-[var(--accent-soft)]"
                    : "text-[var(--muted-text)] hover:text-[var(--text)]"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => go("contact")}
            className="hidden rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-contrast)] transition-opacity hover:opacity-90 md:block"
          >
            Hire me
          </button>
          <div className="hidden items-center gap-2 md:flex">
            <AuthControls />
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--line)] text-[var(--text)] md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="border-t border-[var(--line)] bg-[var(--nav-bg)] backdrop-blur-xl md:hidden">
          <ul className="mx-auto max-w-6xl px-5 py-4 sm:px-8">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.targetId}`}
                  onClick={(e) => {
                    e.preventDefault();
                    go(link.targetId);
                  }}
                  className={`block rounded-md px-3 py-3 text-base transition-colors ${
                    active === link.targetId
                      ? "bg-[var(--chip)] text-[var(--accent-soft)]"
                      : "text-[var(--muted-text)]"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <button
                type="button"
                onClick={() => go("contact")}
                className="w-full rounded-lg bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-[var(--accent-contrast)]"
              >
                Hire me
              </button>
            </li>
            <li className="mt-3 flex flex-wrap items-center gap-2 border-t border-[var(--line)] pt-4">
              <AuthControls />
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
