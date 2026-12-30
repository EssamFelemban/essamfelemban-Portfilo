import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { DEFAULT_CONTENT, type PortfolioContent } from "@/data/portfolio";

type Db = SupabaseClient<Database>;

/** Only an account holding the admin role may change the site. */
export async function ensureAdmin(
  db: Pick<Db, "rpc">,
  userId: string,
): Promise<void> {
  const { data, error } = await db.rpc("has_role", { _user_id: userId, _role: "admin" });
  if (error || data !== true) {
    throw new Error("This account does not have dashboard access.");
  }
}

export async function isAdmin(db: Pick<Db, "rpc">, userId: string): Promise<boolean> {
  const { data, error } = await db.rpc("has_role", { _user_id: userId, _role: "admin" });
  return !error && data === true;
}

function rows<T>(table: string, result: { data: T[] | null; error: unknown }): T[] | null {
  if (result.error) {
    console.error(`[portfolio] read ${table} failed`, result.error);
    return null;
  }
  return result.data ?? [];
}

/** Reads every content table into one object. A table that fails to load falls back to the built-in text. */
export async function readPortfolioContent(db: Db): Promise<PortfolioContent> {
  const [profile, about, contact, focus, groups, skills, exps, projects, certs, links, nav] =
    await Promise.all([
      db.from("site_profile").select("*").limit(1),
      db.from("about_section").select("*").limit(1),
      db.from("contact_settings").select("*").limit(1),
      db.from("focus_areas").select("*").order("sort_order"),
      db.from("skill_groups").select("*").order("sort_order"),
      db.from("skills").select("*").order("sort_order"),
      db.from("experiences").select("*").order("sort_order"),
      db.from("projects").select("*").order("sort_order"),
      db.from("certifications").select("*").order("sort_order"),
      db.from("contact_links").select("*").order("sort_order"),
      db.from("nav_links").select("*").order("sort_order"),
    ]);

  const profileRow = rows("site_profile", profile)?.[0];
  const aboutRow = rows("about_section", about)?.[0];
  const contactRow = rows("contact_settings", contact)?.[0];
  const skillRows = rows("skills", skills) ?? [];

  return {
    profile: profileRow
      ? {
          name: profileRow.name,
          title: profileRow.title,
          location: profileRow.location,
          initials: profileRow.initials,
          tagline: profileRow.tagline,
          intro: profileRow.intro,
          availability: profileRow.availability,
        }
      : DEFAULT_CONTENT.profile,
    about: aboutRow
      ? { heading: aboutRow.heading, lead: aboutRow.lead, paragraphs: aboutRow.paragraphs }
      : DEFAULT_CONTENT.about,
    focusAreas:
      rows("focus_areas", focus)?.map((r) => ({
        id: r.id,
        title: r.title,
        description: r.description,
      })) ?? DEFAULT_CONTENT.focusAreas,
    skillGroups:
      rows("skill_groups", groups)?.map((r) => ({
        id: r.id,
        category: r.category,
        icon: r.icon,
        items: skillRows.filter((s) => s.group_id === r.id).map((s) => s.name),
      })) ?? DEFAULT_CONTENT.skillGroups,
    experiences:
      rows("experiences", exps)?.map((r) => ({
        id: r.id,
        company: r.company,
        role: r.role,
        period: r.period,
        location: r.location,
        summary: r.summary,
        highlights: r.highlights,
        placeholderNote: r.placeholder_note ?? undefined,
      })) ?? DEFAULT_CONTENT.experiences,
    projects:
      rows("projects", projects)?.map((r) => ({
        id: r.id,
        title: r.title,
        description: r.description,
        technologies: r.technologies,
        repoUrl: r.repo_url,
        imageUrl: r.image_url ?? undefined,
        isPlaceholder: r.is_placeholder,
      })) ?? DEFAULT_CONTENT.projects,
    certifications:
      rows("certifications", certs)?.map((r) => ({
        id: r.id,
        name: r.name,
        issuer: r.issuer,
        issued: r.issued,
        credentialId: r.credential_id ?? undefined,
        verifyUrl: r.verify_url ?? undefined,
      })) ?? DEFAULT_CONTENT.certifications,
    contact: contactRow
      ? {
          heading: contactRow.heading,
          lead: contactRow.lead,
          description: contactRow.description,
          email: contactRow.email,
          placeholderNote: contactRow.placeholder_note ?? undefined,
        }
      : DEFAULT_CONTENT.contact,
    contactLinks:
      rows("contact_links", links)?.map((r) => ({
        id: r.id,
        label: r.label,
        handle: r.handle,
        href: r.href,
        icon: r.icon,
      })) ?? DEFAULT_CONTENT.contactLinks,
    navLinks:
      rows("nav_links", nav)?.map((r) => ({
        id: r.id,
        label: r.label,
        targetId: r.target_id,
      })) ?? DEFAULT_CONTENT.navLinks,
  };
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const clean = (values: string[]) => values.map((v) => v.trim()).filter(Boolean);
const orNull = (value: string | undefined) => (value && value.trim() ? value.trim() : null);

type ListTable =
  | "focus_areas"
  | "skill_groups"
  | "experiences"
  | "projects"
  | "certifications"
  | "contact_links"
  | "nav_links";

async function must(query: PromiseLike<{ error: { message: string } | null }>) {
  const { error } = await query;
  if (error) throw new Error(error.message);
}

/** Makes a table match the given list: keeps the order, adds new rows, removes missing ones. Returns the row ids in order. */
async function syncList(
  db: SupabaseClient,
  table: ListTable,
  items: ({ id: string } & Record<string, unknown>)[],
): Promise<string[]> {
  const withIds = items.map((item, index) => ({
    ...item,
    id: UUID.test(item.id) ? item.id : crypto.randomUUID(),
    sort_order: index,
  }));
  const ids = withIds.map((row) => row.id);
  if (withIds.length > 0) await must(db.from(table).upsert(withIds));
  const stale = db.from(table).delete();
  await must(
    ids.length > 0 ? stale.not("id", "in", `(${ids.join(",")})`) : stale.not("id", "is", null),
  );
  return ids;
}

/** Saves the whole site content as the signed-in user; the database refuses anyone who is not an admin. */
export async function savePortfolioContent(typed: Db, c: PortfolioContent): Promise<void> {
  const db = typed as unknown as SupabaseClient;

  await must(db.from("site_profile").upsert({ id: 1, ...c.profile }));
  await must(
    db.from("about_section").upsert({
      id: 1,
      heading: c.about.heading,
      lead: c.about.lead,
      paragraphs: clean(c.about.paragraphs),
    }),
  );
  await must(
    db.from("contact_settings").upsert({
      id: 1,
      heading: c.contact.heading,
      lead: c.contact.lead,
      description: c.contact.description,
      email: c.contact.email,
      placeholder_note: orNull(c.contact.placeholderNote),
    }),
  );

  await syncList(
    db,
    "focus_areas",
    c.focusAreas.map((f) => ({ id: f.id, title: f.title, description: f.description })),
  );

  const groupIds = await syncList(
    db,
    "skill_groups",
    c.skillGroups.map((g) => ({ id: g.id, category: g.category, icon: g.icon })),
  );
  await must(db.from("skills").delete().not("id", "is", null));
  const skills = c.skillGroups.flatMap((group, groupIndex) =>
    clean(group.items).map((name, index) => ({
      group_id: groupIds[groupIndex],
      name,
      sort_order: index,
    })),
  );
  if (skills.length > 0) await must(db.from("skills").insert(skills));

  await syncList(
    db,
    "experiences",
    c.experiences.map((e) => ({
      id: e.id,
      company: e.company,
      role: e.role,
      period: e.period,
      location: e.location,
      summary: e.summary,
      highlights: clean(e.highlights),
      placeholder_note: orNull(e.placeholderNote),
    })),
  );
  await syncList(
    db,
    "projects",
    c.projects.map((p) => ({
      id: p.id,
      title: p.title,
      description: p.description,
      technologies: clean(p.technologies),
      repo_url: p.repoUrl,
      image_url: orNull(p.imageUrl),
      is_placeholder: p.isPlaceholder,
    })),
  );
  await syncList(
    db,
    "certifications",
    c.certifications.map((cert) => ({
      id: cert.id,
      name: cert.name,
      issuer: cert.issuer,
      issued: cert.issued,
      credential_id: orNull(cert.credentialId),
      verify_url: orNull(cert.verifyUrl),
    })),
  );
  await syncList(
    db,
    "contact_links",
    c.contactLinks.map((l) => ({
      id: l.id,
      label: l.label,
      handle: l.handle,
      href: l.href,
      icon: l.icon,
    })),
  );
  await syncList(
    db,
    "nav_links",
    c.navLinks.map((l) => ({ id: l.id, label: l.label, target_id: l.targetId })),
  );
}
