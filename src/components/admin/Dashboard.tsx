
import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { SignOutButton } from "@lovable.dev/lovable-auth-js";
import { lovable } from "@/integrations/lovable-client";
import { savePortfolio } from "@/lib/portfolio.functions";
import {
  Briefcase,
  Award,
  FolderGit2,
  LayoutDashboard,
  Loader2,
  LogOut,
  Menu,
  Save,
  Settings2,
  ShieldCheck,
  User,
  Wrench,
} from "lucide-react";
import type {
  PortfolioContent,
  Project,
  Certification,
  Experience,
  ContactLink,
  NavLink,
  FocusArea,
  SkillGroup,
} from "@/data/portfolio";
import {
  EditorCard,
  Field,
  SaveBar,
  StringListEditor,
  TextArea,
  TextInput,
  Toggle,
} from "./ui";

type TabKey =
  | "profile"
  | "about"
  | "skills"
  | "experience"
  | "projects"
  | "certifications"
  | "contact"
  | "navigation";

const TABS: { key: TabKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: "profile", label: "Profile", icon: User },
  { key: "about", label: "About", icon: LayoutDashboard },
  { key: "skills", label: "Skills", icon: Wrench },
  { key: "experience", label: "Experience", icon: Briefcase },
  { key: "projects", label: "Projects", icon: FolderGit2 },
  { key: "certifications", label: "Certifications", icon: Award },
  { key: "contact", label: "Contact", icon: ShieldCheck },
  { key: "navigation", label: "Navigation", icon: Settings2 },
];

export default function Dashboard({ initialContent }: { initialContent: PortfolioContent }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const saveFn = useServerFn(savePortfolio);
  const [draft, setDraft] = useState<PortfolioContent>(initialContent);
  const [original, setOriginal] = useState<PortfolioContent>(initialContent);
  const [tab, setTab] = useState<TabKey>("profile");
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const dirty = useMemo(
    () => JSON.stringify(draft) !== JSON.stringify(original),
    [draft, original]
  );

  const patch = useCallback((updater: (prev: PortfolioContent) => PortfolioContent) => {
    setDraft((prev) => updater(prev));
    setSaved(false);
    setError("");
  }, []);

  // One save stores every section, so nothing edited in another section is lost.
  const mutation = useMutation({
    mutationFn: (content: PortfolioContent) => saveFn({ data: content }),
    onSuccess: async (stored) => {
      setOriginal(stored);
      setDraft(stored);
      setSaved(true);
      await queryClient.invalidateQueries({ queryKey: ["portfolio"] });
    },
    onError: (err) => {
      setError(err instanceof Error ? err.message : "Could not save changes.");
    },
  });
  const saving = mutation.isPending;

  const save = () => {
    setError("");
    mutation.mutate(draft);
  };

  const reset = () => {
    setDraft(original);
    setSaved(false);
    setError("");
  };

  useEffect(() => {
    setSaved(false);
    setError("");
  }, [tab]);

  /* --------------------------------------------------------------- */
  /* Render                                                           */
  /* --------------------------------------------------------------- */

  const activeTab = TABS.find((t) => t.key === tab)!;

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--nav-bg)] backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle sections"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--line)] text-[var(--text)] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div>
              <p className="text-sm font-semibold text-[var(--text)]">
                Portfolio Dashboard
              </p>
              <p className="text-xs text-[var(--muted-text)]">
                Edit anything — saved changes show on your site right away.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              className="hidden rounded-lg border border-[var(--line)] px-3.5 py-2 text-xs font-medium text-[var(--muted-text)] transition-colors hover:border-[var(--accent-dim)] hover:text-[var(--text)] sm:block"
            >
              View site
            </a>
            <SignOutButton
              client={lovable.auth}
              callbackURL="/"
              onSignedOut={() => {
                void router.invalidate();
              }}
            >
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--line)] px-3.5 py-2 text-xs font-medium text-[var(--muted-text)] transition-colors hover:border-red-500/40 hover:text-red-300"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign out
              </button>
            </SignOutButton>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:gap-8 lg:py-8">
        {/* Sidebar */}
        <aside
          className={`${
            menuOpen ? "block" : "hidden"
          } lg:block lg:w-56 lg:shrink-0`}
        >
          <nav className="sticky top-24 space-y-1">
            {TABS.map((item) => {
              const Icon = item.icon;
              const isActive = item.key === tab;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    setTab(item.key);
                    setMenuOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm transition-colors ${
                    isActive
                      ? "bg-[var(--chip)] text-[var(--accent-soft)]"
                      : "text-[var(--muted-text)] hover:bg-[var(--chip)]/60 hover:text-[var(--text)]"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Content */}
        <main className="min-w-0 flex-1">
          <div className="mb-5 flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--chip)] text-[var(--accent)]">
              <activeTab.icon className="h-4 w-4" />
            </span>
            <h1 className="text-xl font-semibold tracking-tight text-[var(--text)]">
              {activeTab.label}
            </h1>
          </div>

          {error ? (
            <div className="mb-5 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {error}
            </div>
          ) : null}

          <div className="pb-4">
            {tab === "profile" ? <ProfileTab draft={draft} patch={patch} /> : null}
            {tab === "about" ? <AboutTab draft={draft} patch={patch} /> : null}
            {tab === "skills" ? <SkillsTab draft={draft} patch={patch} /> : null}
            {tab === "experience" ? (
              <ExperienceTab draft={draft} patch={patch} />
            ) : null}
            {tab === "projects" ? <ProjectsTab draft={draft} patch={patch} /> : null}
            {tab === "certifications" ? (
              <CertificationsTab draft={draft} patch={patch} />
            ) : null}
            {tab === "contact" ? <ContactTab draft={draft} patch={patch} /> : null}
            {tab === "navigation" ? (
              <NavigationTab draft={draft} patch={patch} />
            ) : null}
          </div>

          <SaveBar
            dirty={dirty}
            saving={saving}
            saved={saved}
            onSave={save}
            onReset={reset}
          />
        </main>
      </div>
    </div>
  );
}

/* ================================================================== */
/* Tabs                                                                */
/* ================================================================== */

function moveById<T extends { id: string }>(items: T[], id: string, direction: -1 | 1): T[] {
  const from = items.findIndex((item) => item.id === id);
  const to = from + direction;
  const moved = items[from];
  const swapped = items[to];
  if (!moved || !swapped) return items;
  const copy = [...items];
  copy[from] = swapped;
  copy[to] = moved;
  return copy;
}

type PatchFn = (updater: (prev: PortfolioContent) => PortfolioContent) => void;

function ProfileTab({ draft, patch }: { draft: PortfolioContent; patch: PatchFn }) {
  return (
    <div className="space-y-4">
      <EditorCard title="Identity" description="How you appear across the site.">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name">
            <TextInput
              value={draft.profile.name}
              onChange={(value) =>
                patch((prev) => ({
                  ...prev,
                  profile: { ...prev.profile, name: value },
                }))
              }
            />
          </Field>
          <Field label="Initials" hint="Shown in the logo badge.">
            <TextInput
              value={draft.profile.initials}
              onChange={(value) =>
                patch((prev) => ({
                  ...prev,
                  profile: { ...prev.profile, initials: value },
                }))
              }
            />
          </Field>
          <Field label="Job title">
            <TextInput
              value={draft.profile.title}
              onChange={(value) =>
                patch((prev) => ({
                  ...prev,
                  profile: { ...prev.profile, title: value },
                }))
              }
            />
          </Field>
          <Field label="Location">
            <TextInput
              value={draft.profile.location}
              onChange={(value) =>
                patch((prev) => ({
                  ...prev,
                  profile: { ...prev.profile, location: value },
                }))
              }
            />
          </Field>
        </div>
      </EditorCard>

      <EditorCard title="Hero copy" description="The first thing visitors read.">
        <div className="space-y-4">
          <Field label="Availability badge">
            <TextInput
              value={draft.profile.availability}
              onChange={(value) =>
                patch((prev) => ({
                  ...prev,
                  profile: { ...prev.profile, availability: value },
                }))
              }
            />
          </Field>
          <Field label="Tagline" hint="Short summary shown under your name.">
            <TextArea
              value={draft.profile.tagline}
              rows={3}
              onChange={(value) =>
                patch((prev) => ({
                  ...prev,
                  profile: { ...prev.profile, tagline: value },
                }))
              }
            />
          </Field>
          <Field label="Full introduction">
            <TextArea
              value={draft.profile.intro}
              rows={5}
              onChange={(value) =>
                patch((prev) => ({
                  ...prev,
                  profile: { ...prev.profile, intro: value },
                }))
              }
            />
          </Field>
        </div>
      </EditorCard>
    </div>
  );
}

function AboutTab({ draft, patch }: { draft: PortfolioContent; patch: PatchFn }) {
  return (
    <div className="space-y-4">
      <EditorCard title="Section header">
        <div className="space-y-4">
          <Field label="Heading">
            <TextInput
              value={draft.about.heading}
              onChange={(value) =>
                patch((prev) => ({ ...prev, about: { ...prev.about, heading: value } }))
              }
            />
          </Field>
          <Field label="Lead line">
            <TextArea
              value={draft.about.lead}
              rows={2}
              onChange={(value) =>
                patch((prev) => ({ ...prev, about: { ...prev.about, lead: value } }))
              }
            />
          </Field>
        </div>
      </EditorCard>

      <EditorCard title="Paragraphs" description="Shown in order on the About section.">
        <StringListEditor
          values={draft.about.paragraphs}
          multiline
          addLabel="Add paragraph"
          placeholder="Write a paragraph…"
          onChange={(paragraphs) =>
            patch((prev) => ({ ...prev, about: { ...prev.about, paragraphs } }))
          }
        />
      </EditorCard>

      <EditorCard
        title="Focus areas"
        description="The small cards beside the paragraphs."
      >
        <div className="space-y-4">
          {draft.focusAreas.map((area, index) => (
            <div
              key={area.id}
              className="rounded-lg border border-[var(--line)] bg-[var(--chip)] p-4"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-medium text-[var(--muted-text)]">
                  Area {index + 1}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    patch((prev) => ({
                      ...prev,
                      focusAreas: prev.focusAreas.filter((a) => a.id !== area.id),
                    }))
                  }
                  className="rounded border border-[var(--line)] px-2.5 py-1 text-[10px] text-[var(--muted-text)] transition-colors hover:border-red-500/40 hover:text-red-300"
                >
                  Remove
                </button>
              </div>
              <div className="space-y-3">
                <TextInput
                  value={area.title}
                  onChange={(value) =>
                    patch((prev) => ({
                      ...prev,
                      focusAreas: prev.focusAreas.map((a) =>
                        a.id === area.id ? { ...a, title: value } : a
                      ),
                    }))
                  }
                />
                <TextArea
                  value={area.description}
                  rows={2}
                  onChange={(value) =>
                    patch((prev) => ({
                      ...prev,
                      focusAreas: prev.focusAreas.map((a) =>
                        a.id === area.id ? { ...a, description: value } : a
                      ),
                    }))
                  }
                />
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              patch((prev) => ({
                ...prev,
                focusAreas: [
                  ...prev.focusAreas,
                  {
                    id: `tmp-${Date.now()}-${prev.focusAreas.length}`,
                    title: "New area",
                    description: "",
                  },
                ],
              }))
            }
            className="w-full rounded-lg border border-dashed border-[var(--line)] px-3 py-2.5 text-xs text-[var(--muted-text)] transition-colors hover:border-[var(--accent-dim)] hover:text-[var(--accent-soft)]"
          >
            + Add focus area
          </button>
        </div>
      </EditorCard>
    </div>
  );
}

const ICON_CHOICES = ["code", "layers", "server", "shield"];

function SkillsTab({ draft, patch }: { draft: PortfolioContent; patch: PatchFn }) {
  return (
    <div className="space-y-4">
      {draft.skillGroups.map((group) => (
        <EditorCard
          key={group.id}
          title={group.category || "Untitled group"}
          description="Category name, icon, and the skills inside it."
          onRemove={() =>
            patch((prev) => ({
              ...prev,
              skillGroups: prev.skillGroups.filter((g) => g.id !== group.id),
            }))
          }
          onMove={(direction) =>
            patch((prev) => ({ ...prev, skillGroups: moveById(prev.skillGroups, group.id, direction) }))
          }
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Category name">
              <TextInput
                value={group.category}
                onChange={(value) =>
                  patch((prev) => ({
                    ...prev,
                    skillGroups: prev.skillGroups.map((g) =>
                      g.id === group.id ? { ...g, category: value } : g
                    ),
                  }))
                }
              />
            </Field>
            <Field label="Icon">
              <div className="flex flex-wrap gap-2">
                {ICON_CHOICES.map((icon) => (
                  <button
                    key={icon}
                    type="button"
                    onClick={() =>
                      patch((prev) => ({
                        ...prev,
                        skillGroups: prev.skillGroups.map((g) =>
                          g.id === group.id ? { ...g, icon } : g
                        ),
                      }))
                    }
                    className={`rounded-lg border px-3 py-1.5 text-xs transition-colors ${
                      group.icon === icon
                        ? "border-[var(--accent)] text-[var(--accent-soft)]"
                        : "border-[var(--line)] text-[var(--muted-text)] hover:border-[var(--accent-dim)]"
                    }`}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </Field>
          </div>

          <Field label="Skills in this group">
            <StringListEditor
              values={group.items}
              addLabel="Add skill"
              placeholder="Skill name…"
              onChange={(items) =>
                patch((prev) => ({
                  ...prev,
                  skillGroups: prev.skillGroups.map((g) =>
                    g.id === group.id ? { ...g, items } : g
                  ),
                }))
              }
            />
          </Field>
        </EditorCard>
      ))}

      <button
        type="button"
        onClick={() =>
          patch((prev) => ({
            ...prev,
            skillGroups: [
              ...prev.skillGroups,
              {
                id: `tmp-${Date.now()}-${prev.skillGroups.length}`,
                category: "New category",
                icon: "code",
                items: [],
              },
            ],
          }))
        }
        className="w-full rounded-lg border border-dashed border-[var(--line)] px-3 py-3 text-xs text-[var(--muted-text)] transition-colors hover:border-[var(--accent-dim)] hover:text-[var(--accent-soft)]"
      >
        + Add skill group
      </button>
    </div>
  );
}

function ExperienceTab({ draft, patch }: { draft: PortfolioContent; patch: PatchFn }) {
  return (
    <div className="space-y-4">
      {draft.experiences.map((exp) => (
        <EditorCard
          key={exp.id}
          title={exp.company || "New role"}
          description="Company details and responsibilities."
          onRemove={() =>
            patch((prev) => ({
              ...prev,
              experiences: prev.experiences.filter((e) => e.id !== exp.id),
            }))
          }
          onMove={(direction) =>
            patch((prev) => ({ ...prev, experiences: moveById(prev.experiences, exp.id, direction) }))
          }
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Company">
              <TextInput
                value={exp.company}
                onChange={(value) =>
                  patch((prev) => ({
                    ...prev,
                    experiences: prev.experiences.map((e) =>
                      e.id === exp.id ? { ...e, company: value } : e
                    ),
                  }))
                }
              />
            </Field>
            <Field label="Job title">
              <TextInput
                value={exp.role}
                onChange={(value) =>
                  patch((prev) => ({
                    ...prev,
                    experiences: prev.experiences.map((e) =>
                      e.id === exp.id ? { ...e, role: value } : e
                    ),
                  }))
                }
              />
            </Field>
            <Field label="Period" hint="e.g. 2022 — Present">
              <TextInput
                value={exp.period}
                onChange={(value) =>
                  patch((prev) => ({
                    ...prev,
                    experiences: prev.experiences.map((e) =>
                      e.id === exp.id ? { ...e, period: value } : e
                    ),
                  }))
                }
              />
            </Field>
            <Field label="Location">
              <TextInput
                value={exp.location}
                onChange={(value) =>
                  patch((prev) => ({
                    ...prev,
                    experiences: prev.experiences.map((e) =>
                      e.id === exp.id ? { ...e, location: value } : e
                    ),
                  }))
                }
              />
            </Field>
          </div>

          <Field label="Summary">
            <TextArea
              value={exp.summary}
              rows={3}
              onChange={(value) =>
                patch((prev) => ({
                  ...prev,
                  experiences: prev.experiences.map((e) =>
                    e.id === exp.id ? { ...e, summary: value } : e
                  ),
                }))
              }
            />
          </Field>

          <Field label="Key highlights">
            <StringListEditor
              values={exp.highlights}
              multiline
              addLabel="Add highlight"
              placeholder="Describe a responsibility or outcome…"
              onChange={(highlights) =>
                patch((prev) => ({
                  ...prev,
                  experiences: prev.experiences.map((e) =>
                    e.id === exp.id ? { ...e, highlights } : e
                  ),
                }))
              }
            />
          </Field>

          <Field
            label="Editor note"
            hint="Optional. Shows a dashed note on the site — use it to mark details that still need confirming."
          >
            <TextInput
              value={exp.placeholderNote ?? ""}
              onChange={(value) =>
                patch((prev) => ({
                  ...prev,
                  experiences: prev.experiences.map((e) =>
                    e.id === exp.id ? { ...e, placeholderNote: value } : e
                  ),
                }))
              }
            />
          </Field>
        </EditorCard>
      ))}

      <button
        type="button"
        onClick={() =>
          patch((prev) => ({
            ...prev,
            experiences: [
              ...prev.experiences,
              {
                id: `tmp-${Date.now()}-${prev.experiences.length}`,
                company: "New company",
                role: "",
                period: "",
                location: "",
                summary: "",
                highlights: [],
              },
            ],
          }))
        }
        className="w-full rounded-lg border border-dashed border-[var(--line)] px-3 py-3 text-xs text-[var(--muted-text)] transition-colors hover:border-[var(--accent-dim)] hover:text-[var(--accent-soft)]"
      >
        + Add experience
      </button>
    </div>
  );
}

function ProjectsTab({ draft, patch }: { draft: PortfolioContent; patch: PatchFn }) {
  return (
    <div className="space-y-4">
      {draft.projects.map((project) => (
        <EditorCard
          key={project.id}
          title={project.title || "New project"}
          onRemove={() =>
            patch((prev) => ({
              ...prev,
              projects: prev.projects.filter((p) => p.id !== project.id),
            }))
          }
          onMove={(direction) =>
            patch((prev) => ({ ...prev, projects: moveById(prev.projects, project.id, direction) }))
          }
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Title">
              <TextInput
                value={project.title}
                onChange={(value) =>
                  patch((prev) => ({
                    ...prev,
                    projects: prev.projects.map((p) =>
                      p.id === project.id ? { ...p, title: value } : p
                    ),
                  }))
                }
              />
            </Field>
            <Field label="GitHub link">
              <TextInput
                value={project.repoUrl}
                onChange={(value) =>
                  patch((prev) => ({
                    ...prev,
                    projects: prev.projects.map((p) =>
                      p.id === project.id ? { ...p, repoUrl: value } : p
                    ),
                  }))
                }
              />
            </Field>
          </div>

          <Field label="Description">
            <TextArea
              value={project.description}
              rows={4}
              onChange={(value) =>
                patch((prev) => ({
                  ...prev,
                  projects: prev.projects.map((p) =>
                    p.id === project.id ? { ...p, description: value } : p
                  ),
                }))
              }
            />
          </Field>

          <Field label="Technologies">
            <StringListEditor
              values={project.technologies}
              addLabel="Add technology"
              placeholder="Technology…"
              onChange={(technologies) =>
                patch((prev) => ({
                  ...prev,
                  projects: prev.projects.map((p) =>
                    p.id === project.id ? { ...p, technologies } : p
                  ),
                }))
              }
            />
          </Field>

          <Field
            label="Image URL"
            hint="Optional. Paste a direct image link to show a project preview."
          >
            <TextInput
              value={project.imageUrl ?? ""}
              onChange={(value) =>
                patch((prev) => ({
                  ...prev,
                  projects: prev.projects.map((p) =>
                    p.id === project.id ? { ...p, imageUrl: value } : p
                  ),
                }))
              }
            />
          </Field>

          <Toggle
            checked={project.isPlaceholder}
            onChange={(checked) =>
              patch((prev) => ({
                ...prev,
                projects: prev.projects.map((p) =>
                  p.id === project.id ? { ...p, isPlaceholder: checked } : p
                ),
              }))
            }
            label="Mark as placeholder (shows a small badge)"
          />
        </EditorCard>
      ))}

      <button
        type="button"
        onClick={() =>
          patch((prev) => ({
            ...prev,
            projects: [
              ...prev.projects,
              {
                id: `tmp-${Date.now()}-${prev.projects.length}`,
                title: "New project",
                description: "",
                technologies: [],
                repoUrl: "https://github.com/EssamFelemban",
                isPlaceholder: true,
              },
            ],
          }))
        }
        className="w-full rounded-lg border border-dashed border-[var(--line)] px-3 py-3 text-xs text-[var(--muted-text)] transition-colors hover:border-[var(--accent-dim)] hover:text-[var(--accent-soft)]"
      >
        + Add project
      </button>
    </div>
  );
}

function CertificationsTab({
  draft,
  patch,
}: {
  draft: PortfolioContent;
  patch: PatchFn;
}) {
  return (
    <div className="space-y-4">
      {draft.certifications.map((cert) => (
        <EditorCard
          key={cert.id}
          title={cert.name || "New certification"}
          onRemove={() =>
            patch((prev) => ({
              ...prev,
              certifications: prev.certifications.filter((c) => c.id !== cert.id),
            }))
          }
          onMove={(direction) =>
            patch((prev) => ({ ...prev, certifications: moveById(prev.certifications, cert.id, direction) }))
          }
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name">
              <TextInput
                value={cert.name}
                onChange={(value) =>
                  patch((prev) => ({
                    ...prev,
                    certifications: prev.certifications.map((c) =>
                      c.id === cert.id ? { ...c, name: value } : c
                    ),
                  }))
                }
              />
            </Field>
            <Field label="Issuing organization">
              <TextInput
                value={cert.issuer}
                onChange={(value) =>
                  patch((prev) => ({
                    ...prev,
                    certifications: prev.certifications.map((c) =>
                      c.id === cert.id ? { ...c, issuer: value } : c
                    ),
                  }))
                }
              />
            </Field>
            <Field label="Issued" hint="e.g. 2024">
              <TextInput
                value={cert.issued}
                onChange={(value) =>
                  patch((prev) => ({
                    ...prev,
                    certifications: prev.certifications.map((c) =>
                      c.id === cert.id ? { ...c, issued: value } : c
                    ),
                  }))
                }
              />
            </Field>
            <Field label="Credential ID">
              <TextInput
                value={cert.credentialId ?? ""}
                onChange={(value) =>
                  patch((prev) => ({
                    ...prev,
                    certifications: prev.certifications.map((c) =>
                      c.id === cert.id ? { ...c, credentialId: value } : c
                    ),
                  }))
                }
              />
            </Field>
          </div>

          <Field label="Verification link" hint="Optional.">
            <TextInput
              value={cert.verifyUrl ?? ""}
              onChange={(value) =>
                patch((prev) => ({
                  ...prev,
                  certifications: prev.certifications.map((c) =>
                    c.id === cert.id ? { ...c, verifyUrl: value } : c
                  ),
                }))
              }
            />
          </Field>
        </EditorCard>
      ))}

      <button
        type="button"
        onClick={() =>
          patch((prev) => ({
            ...prev,
            certifications: [
              ...prev.certifications,
              {
                id: `tmp-${Date.now()}-${prev.certifications.length}`,
                name: "New certification",
                issuer: "",
                issued: "",
              },
            ],
          }))
        }
        className="w-full rounded-lg border border-dashed border-[var(--line)] px-3 py-3 text-xs text-[var(--muted-text)] transition-colors hover:border-[var(--accent-dim)] hover:text-[var(--accent-soft)]"
      >
        + Add certification
      </button>
    </div>
  );
}

const LINK_ICONS = ["mail", "linkedin", "github", "globe"];

function ContactTab({ draft, patch }: { draft: PortfolioContent; patch: PatchFn }) {
  return (
    <div className="space-y-4">
      <EditorCard title="Section copy">
        <div className="space-y-4">
          <Field label="Heading">
            <TextInput
              value={draft.contact.heading}
              onChange={(value) =>
                patch((prev) => ({
                  ...prev,
                  contact: { ...prev.contact, heading: value },
                }))
              }
            />
          </Field>
          <Field label="Lead line">
            <TextArea
              value={draft.contact.lead}
              rows={2}
              onChange={(value) =>
                patch((prev) => ({
                  ...prev,
                  contact: { ...prev.contact, lead: value },
                }))
              }
            />
          </Field>
          <Field label="Description">
            <TextArea
              value={draft.contact.description}
              rows={4}
              onChange={(value) =>
                patch((prev) => ({
                  ...prev,
                  contact: { ...prev.contact, description: value },
                }))
              }
            />
          </Field>
          <Field label="Email">
            <TextInput
              type="email"
              value={draft.contact.email}
              onChange={(value) =>
                patch((prev) => ({
                  ...prev,
                  contact: { ...prev.contact, email: value },
                }))
              }
            />
          </Field>
          <Field
            label="Editor note"
            hint="Optional. Shown as a dashed note on the site."
          >
            <TextInput
              value={draft.contact.placeholderNote ?? ""}
              onChange={(value) =>
                patch((prev) => ({
                  ...prev,
                  contact: { ...prev.contact, placeholderNote: value },
                }))
              }
            />
          </Field>
        </div>
      </EditorCard>

      {draft.contactLinks.map((link) => (
        <EditorCard
          key={link.id}
          title={link.label || "New link"}
          onRemove={() =>
            patch((prev) => ({
              ...prev,
              contactLinks: prev.contactLinks.filter((l) => l.id !== link.id),
            }))
          }
          onMove={(direction) =>
            patch((prev) => ({ ...prev, contactLinks: moveById(prev.contactLinks, link.id, direction) }))
          }
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Label">
              <TextInput
                value={link.label}
                onChange={(value) =>
                  patch((prev) => ({
                    ...prev,
                    contactLinks: prev.contactLinks.map((l) =>
                      l.id === link.id ? { ...l, label: value } : l
                    ),
                  }))
                }
              />
            </Field>
            <Field label="Icon">
              <div className="flex flex-wrap gap-2">
                {LINK_ICONS.map((icon) => (
                  <button
                    key={icon}
                    type="button"
                    onClick={() =>
                      patch((prev) => ({
                        ...prev,
                        contactLinks: prev.contactLinks.map((l) =>
                          l.id === link.id ? { ...l, icon } : l
                        ),
                      }))
                    }
                    className={`rounded-lg border px-3 py-1.5 text-xs transition-colors ${
                      link.icon === icon
                        ? "border-[var(--accent)] text-[var(--accent-soft)]"
                        : "border-[var(--line)] text-[var(--muted-text)] hover:border-[var(--accent-dim)]"
                    }`}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </Field>
            <Field label="Displayed text">
              <TextInput
                value={link.handle}
                onChange={(value) =>
                  patch((prev) => ({
                    ...prev,
                    contactLinks: prev.contactLinks.map((l) =>
                      l.id === link.id ? { ...l, handle: value } : l
                    ),
                  }))
                }
              />
            </Field>
            <Field label="Link URL">
              <TextInput
                value={link.href}
                onChange={(value) =>
                  patch((prev) => ({
                    ...prev,
                    contactLinks: prev.contactLinks.map((l) =>
                      l.id === link.id ? { ...l, href: value } : l
                    ),
                  }))
                }
              />
            </Field>
          </div>
        </EditorCard>
      ))}

      <button
        type="button"
        onClick={() =>
          patch((prev) => ({
            ...prev,
            contactLinks: [
              ...prev.contactLinks,
              {
                id: `tmp-${Date.now()}-${prev.contactLinks.length}`,
                label: "New link",
                handle: "",
                href: "",
                icon: "globe",
              },
            ],
          }))
        }
        className="w-full rounded-lg border border-dashed border-[var(--line)] px-3 py-3 text-xs text-[var(--muted-text)] transition-colors hover:border-[var(--accent-dim)] hover:text-[var(--accent-soft)]"
      >
        + Add contact link
      </button>
    </div>
  );
}

function NavigationTab({ draft, patch }: { draft: PortfolioContent; patch: PatchFn }) {
  return (
    <div className="space-y-4">
      <EditorCard
        title="Navigation links"
        description="The section IDs must match the sections on the page."
      >
        <div className="space-y-3">
          {draft.navLinks.map((link) => (
            <div
              key={link.id}
              className="rounded-lg border border-[var(--line)] bg-[var(--chip)] p-4"
            >
              <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
                <TextInput
                  value={link.label}
                  onChange={(value) =>
                    patch((prev) => ({
                      ...prev,
                      navLinks: prev.navLinks.map((l) =>
                        l.id === link.id ? { ...l, label: value } : l
                      ),
                    }))
                  }
                />
                <TextInput
                  value={link.targetId}
                  onChange={(value) =>
                    patch((prev) => ({
                      ...prev,
                      navLinks: prev.navLinks.map((l) =>
                        l.id === link.id ? { ...l, targetId: value } : l
                      ),
                    }))
                  }
                />
                <button
                  type="button"
                  onClick={() =>
                    patch((prev) => ({
                      ...prev,
                      navLinks: prev.navLinks.filter((l) => l.id !== link.id),
                    }))
                  }
                  className="rounded border border-[var(--line)] px-3 py-2 text-[10px] text-[var(--muted-text)] transition-colors hover:border-red-500/40 hover:text-red-300"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              patch((prev) => ({
                ...prev,
                navLinks: [
                  ...prev.navLinks,
                  {
                    id: `tmp-${Date.now()}-${prev.navLinks.length}`,
                    label: "New section",
                    targetId: "home",
                  },
                ],
              }))
            }
            className="w-full rounded-lg border border-dashed border-[var(--line)] px-3 py-2.5 text-xs text-[var(--muted-text)] transition-colors hover:border-[var(--accent-dim)] hover:text-[var(--accent-soft)]"
          >
            + Add navigation link
          </button>
        </div>
      </EditorCard>
    </div>
  );
}
