/**
 * Portfolio content model — the shared shape used by both the public site and
 * the admin dashboard.
 *
 * `DEFAULT_CONTENT` is the seed/fallback used when the database is
 * unreachable, and the dashboard writes to the database which mirrors these
 * exact structures.
 */

export type Profile = {
  name: string;
  title: string;
  location: string;
  initials: string;
  tagline: string;
  intro: string;
  availability: string;
};

export type AboutSection = {
  heading: string;
  lead: string;
  paragraphs: string[];
};

export type FocusArea = {
  id: string;
  title: string;
  description: string;
};

export type SkillGroup = {
  id: string;
  category: string;
  icon: string;
  items: string[];
};

export type Experience = {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  placeholderNote?: string | undefined;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  repoUrl: string;
  imageUrl?: string | undefined;
  isPlaceholder: boolean;
};

export type Certification = {
  id: string;
  name: string;
  issuer: string;
  issued: string;
  credentialId?: string | undefined;
  verifyUrl?: string | undefined;
};

export type ContactSettings = {
  heading: string;
  lead: string;
  description: string;
  email: string;
  placeholderNote?: string | undefined;
};

export type ContactLink = {
  id: string;
  label: string;
  handle: string;
  href: string;
  icon: string;
};

export type NavLink = {
  id: string;
  label: string;
  targetId: string;
};

export type PortfolioContent = {
  profile: Profile;
  about: AboutSection;
  focusAreas: FocusArea[];
  skillGroups: SkillGroup[];
  experiences: Experience[];
  projects: Project[];
  certifications: Certification[];
  contact: ContactSettings;
  contactLinks: ContactLink[];
  navLinks: NavLink[];
};

/** Tables that the dashboard can create / update / delete individual rows in. */
export const LIST_COLLECTIONS = [
  "focus_areas",
  "skill_groups",
  "skills",
  "experiences",
  "projects",
  "certifications",
  "contact_links",
  "nav_links",
] as const;

export type ListCollection = (typeof LIST_COLLECTIONS)[number];

/** Single-row settings tables the dashboard can update. */
export const SETTINGS_KEYS = [
  "site_profile",
  "about_section",
  "contact_settings",
] as const;

export type SettingsKey = (typeof SETTINGS_KEYS)[number];

export const DEFAULT_CONTENT: PortfolioContent = {
  profile: {
    name: "Essam Felemban",
    title: "Software Developer | IT Professional",
    location: "Saudi Arabia",
    initials: "EF",
    tagline:
      "Software developer and IT professional with hands-on experience across application development, IT operations, ERP systems, and cybersecurity.",
    intro:
      "I build and maintain software while running the IT operations behind it — from writing code and shaping database-backed applications, to supporting production systems, working with enterprise ERP platforms, and applying a security-first mindset to every system I touch.",
    availability: "Open to software development, IT, and cybersecurity roles.",
  },
  about: {
    heading: "About Me",
    lead:
      "A developer who thinks like an IT operator — and an IT operator who thinks like a developer.",
    paragraphs: [
      "My work sits at the intersection of software development and IT operations. On the development side, I work with HTML, CSS, JavaScript, PHP, and Python to design clean, practical applications backed by MySQL. On the operations side, I provide technical support, keep systems running, and troubleshoot the issues that slow teams down.",
      "I also work with enterprise platforms such as Oracle Fusion Cloud ERP, helping business processes run on reliable, well-governed systems. Alongside this, I focus on cybersecurity — holding Security+, CySA+, and CEH certifications, and applying defensive, risk-aware practices to infrastructure, endpoints, and data.",
      "Together, these areas shape the way I work: understand the whole system, not just the ticket in front of me. I care about solutions that are secure, maintainable, and genuinely useful to the people using them.",
    ],
  },
  focusAreas: [
    {
      id: "fa-1",
      title: "Software Development",
      description:
        "Designing and building web applications with modern front-end craft and solid back-end logic.",
    },
    {
      id: "fa-2",
      title: "IT Support & Operations",
      description:
        "Providing technical support, running day-to-day IT operations, and troubleshooting issues fast.",
    },
    {
      id: "fa-3",
      title: "ERP Systems",
      description:
        "Working with Oracle Fusion Cloud to keep enterprise processes consistent and visible.",
    },
    {
      id: "fa-4",
      title: "Cybersecurity",
      description:
        "Applying a defender's mindset to protect systems, data, and the people who rely on them.",
    },
    {
      id: "fa-5",
      title: "Digital Transformation",
      description:
        "Helping teams move from manual processes to well-supported digital workflows.",
    },
  ],
  skillGroups: [
    {
      id: "sg-1",
      category: "Programming",
      icon: "code",
      items: ["HTML", "CSS", "JavaScript", "PHP", "Python", "MySQL"],
    },
    {
      id: "sg-2",
      category: "ERP",
      icon: "layers",
      items: ["Oracle Fusion Cloud"],
    },
    {
      id: "sg-3",
      category: "IT",
      icon: "server",
      items: ["Technical Support", "IT Operations", "Troubleshooting"],
    },
    {
      id: "sg-4",
      category: "Cybersecurity",
      icon: "shield",
      items: ["Security+", "CySA+", "CEH", "ITIL"],
    },
  ],
  experiences: [
    {
      id: "exp-1",
      company: "Yanbu Cement Company",
      role: "IT Professional",
      period: "Period to be confirmed",
      location: "Saudi Arabia",
      summary:
        "Delivered IT support and operations support inside a large industrial environment, where uptime and predictability matter more than anything else.",
      highlights: [
        "Provided technical support for workplace systems, endpoints, and day-to-day user issues.",
        "Supported IT operations activities including monitoring, troubleshooting, and issue resolution.",
        "Worked with enterprise systems and ERP-connected processes to keep business workflows running.",
        "Applied security-conscious practices when handling systems, access, and infrastructure.",
      ],
      placeholderNote:
        "Exact job title, employment dates, and measurable outcomes to be filled in.",
    },
    {
      id: "exp-2",
      company: "Teleperformance",
      role: "Technology Support Professional",
      period: "Period to be confirmed",
      location: "Saudi Arabia",
      summary:
        "Supported customers through technical issues in a fast-paced, service-focused environment with strong communication and diagnostic discipline.",
      highlights: [
        "Resolved customer-facing technical issues and escalated complex cases with clear documentation.",
        "Followed structured troubleshooting procedures to restore service quickly.",
        "Communicated technical solutions to non-technical users in a professional, clear way.",
        "Maintained consistent service quality and knowledge of internal support processes and tools.",
      ],
      placeholderNote:
        "Exact job title, employment dates, and measurable outcomes to be filled in.",
    },
  ],
  projects: [
    {
      id: "prj-1",
      title: "Project Title One",
      description:
        "Add a short summary of the project: the problem it solves, your role, and the outcome. Replace this placeholder with a verified project from your own work.",
      technologies: ["JavaScript", "PHP", "MySQL"],
      repoUrl: "https://github.com/EssamFelemban",
      isPlaceholder: true,
    },
    {
      id: "prj-2",
      title: "Project Title Two",
      description:
        "Add a short summary of the project: the problem it solves, your role, and the outcome. Replace this placeholder with a verified project from your own work.",
      technologies: ["Python", "MySQL"],
      repoUrl: "https://github.com/EssamFelemban",
      isPlaceholder: true,
    },
    {
      id: "prj-3",
      title: "Project Title Three",
      description:
        "Add a short summary of the project: the problem it solves, your role, and the outcome. Replace this placeholder with a verified project from your own work.",
      technologies: ["HTML", "CSS", "JavaScript"],
      repoUrl: "https://github.com/EssamFelemban",
      isPlaceholder: true,
    },
  ],
  certifications: [
    {
      id: "cert-1",
      name: "CompTIA Security+",
      issuer: "CompTIA",
      issued: "Year to be confirmed",
      credentialId: "Credential ID to be added",
    },
    {
      id: "cert-2",
      name: "CompTIA CySA+",
      issuer: "CompTIA",
      issued: "Year to be confirmed",
      credentialId: "Credential ID to be added",
    },
    {
      id: "cert-3",
      name: "Certified Ethical Hacker (CEH)",
      issuer: "EC-Council",
      issued: "Year to be confirmed",
      credentialId: "Credential ID to be added",
    },
    {
      id: "cert-4",
      name: "ITIL Foundation",
      issuer: "Axelos / PeopleCert",
      issued: "Year to be confirmed",
      credentialId: "Credential ID to be added",
    },
  ],
  contact: {
    heading: "Contact",
    lead: "Let's talk about your next project or role.",
    description:
      "I'm open to software development, IT operations, and cybersecurity opportunities. If you have a role, a project, or a question, reach out — I'll get back to you.",
    email: "essamfelemban0@gmail.com",
  },
  contactLinks: [
    {
      id: "cl-1",
      label: "Email",
      handle: "essamfelemban0@gmail.com",
      href: "mailto:essamfelemban0@gmail.com",
      icon: "mail",
    },
    {
      id: "cl-2",
      label: "LinkedIn",
      handle: "linkedin.com/in/essamfelemban",
      href: "https://www.linkedin.com/in/essamfelemban",
      icon: "linkedin",
    },
    {
      id: "cl-3",
      label: "GitHub",
      handle: "github.com/EssamFelemban",
      href: "https://github.com/EssamFelemban",
      icon: "github",
    },
  ],
  navLinks: [
    { id: "nav-1", label: "Home", targetId: "home" },
    { id: "nav-2", label: "About", targetId: "about" },
    { id: "nav-3", label: "Skills", targetId: "skills" },
    { id: "nav-4", label: "Experience", targetId: "experience" },
    { id: "nav-5", label: "Projects", targetId: "projects" },
    { id: "nav-6", label: "Certifications", targetId: "certifications" },
    { id: "nav-7", label: "Contact", targetId: "contact" },
  ],
};
