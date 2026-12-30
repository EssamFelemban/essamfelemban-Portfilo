import { z } from "zod";

const text = z.string().max(5000);
const list = z.array(text).max(100);
const opt = text.optional();

export const portfolioContentSchema = z.object({
  profile: z.object({
    name: text,
    title: text,
    location: text,
    initials: text,
    tagline: text,
    intro: text,
    availability: text,
  }),
  about: z.object({ heading: text, lead: text, paragraphs: list }),
  focusAreas: z.array(z.object({ id: text, title: text, description: text })).max(100),
  skillGroups: z
    .array(z.object({ id: text, category: text, icon: text, items: list }))
    .max(100),
  experiences: z
    .array(
      z.object({
        id: text,
        company: text,
        role: text,
        period: text,
        location: text,
        summary: text,
        highlights: list,
        placeholderNote: opt,
      }),
    )
    .max(100),
  projects: z
    .array(
      z.object({
        id: text,
        title: text,
        description: text,
        technologies: list,
        repoUrl: text,
        imageUrl: opt,
        isPlaceholder: z.boolean(),
      }),
    )
    .max(200),
  certifications: z
    .array(
      z.object({
        id: text,
        name: text,
        issuer: text,
        issued: text,
        credentialId: opt,
        verifyUrl: opt,
      }),
    )
    .max(200),
  contact: z.object({
    heading: text,
    lead: text,
    description: text,
    email: text,
    placeholderNote: opt,
  }),
  contactLinks: z
    .array(z.object({ id: text, label: text, handle: text, href: text, icon: text }))
    .max(100),
  navLinks: z.array(z.object({ id: text, label: text, targetId: text })).max(100),
});
