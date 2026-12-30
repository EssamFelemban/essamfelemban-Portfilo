create type public.app_role as enum ('admin', 'user');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  role public.app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Users can read own roles" on public.user_roles
  for select to authenticated using (user_id = (select auth.uid()));

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles where user_id = _user_id and role = _role
  )
$$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

create table public.site_profile (
  id integer primary key default 1 check (id = 1),
  name text not null default '',
  title text not null default '',
  location text not null default '',
  initials text not null default '',
  tagline text not null default '',
  intro text not null default '',
  availability text not null default ''
);
create table public.about_section (
  id integer primary key default 1 check (id = 1),
  heading text not null default '',
  lead text not null default '',
  paragraphs text[] not null default '{}'
);
create table public.contact_settings (
  id integer primary key default 1 check (id = 1),
  heading text not null default '',
  lead text not null default '',
  description text not null default '',
  email text not null default '',
  placeholder_note text
);
create table public.focus_areas (
  id uuid primary key default gen_random_uuid(),
  title text not null default '',
  description text not null default '',
  sort_order integer not null default 0
);
create table public.skill_groups (
  id uuid primary key default gen_random_uuid(),
  category text not null default '',
  icon text not null default 'code',
  sort_order integer not null default 0
);
create table public.skills (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references public.skill_groups(id) on delete cascade,
  name text not null default '',
  sort_order integer not null default 0
);
create index skills_group_id_idx on public.skills (group_id);
create table public.experiences (
  id uuid primary key default gen_random_uuid(),
  company text not null default '',
  role text not null default '',
  period text not null default '',
  location text not null default '',
  summary text not null default '',
  highlights text[] not null default '{}',
  placeholder_note text,
  sort_order integer not null default 0
);
create table public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null default '',
  description text not null default '',
  technologies text[] not null default '{}',
  repo_url text not null default '',
  image_url text,
  is_placeholder boolean not null default false,
  sort_order integer not null default 0
);
create table public.certifications (
  id uuid primary key default gen_random_uuid(),
  name text not null default '',
  issuer text not null default '',
  issued text not null default '',
  credential_id text,
  verify_url text,
  sort_order integer not null default 0
);
create table public.contact_links (
  id uuid primary key default gen_random_uuid(),
  label text not null default '',
  handle text not null default '',
  href text not null default '',
  icon text not null default 'mail',
  sort_order integer not null default 0
);
create table public.nav_links (
  id uuid primary key default gen_random_uuid(),
  label text not null default '',
  target_id text not null default '',
  sort_order integer not null default 0
);

do $$
declare t text;
begin
  foreach t in array array['site_profile','about_section','contact_settings','focus_areas','skill_groups','skills','experiences','projects','certifications','contact_links','nav_links']
  loop
    execute format('grant select on public.%I to anon', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    execute format('grant all on public.%I to service_role', t);
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy "Anyone can read" on public.%I for select to anon, authenticated using (true)', t);
    execute format('create policy "Admins can insert" on public.%I for insert to authenticated with check ((select public.has_role((select auth.uid()), ''admin'')))', t);
    execute format('create policy "Admins can update" on public.%I for update to authenticated using ((select public.has_role((select auth.uid()), ''admin''))) with check ((select public.has_role((select auth.uid()), ''admin'')))', t);
    execute format('create policy "Admins can delete" on public.%I for delete to authenticated using ((select public.has_role((select auth.uid()), ''admin'')))', t);
  end loop;
end $$;

insert into public.user_roles (user_id, role)
values ('7f128a16-8621-4a82-aaa6-8ddc4b9c545b', 'admin')
on conflict (user_id, role) do nothing;

INSERT INTO public.site_profile (id, name, title, location, initials, tagline, intro, availability) VALUES (1, 'Essam Felemban', 'Software Developer | IT Professional', 'Saudi Arabia', 'EF', 'Software developer and IT professional with hands-on experience across application development, IT operations, ERP systems, and cybersecurity.', 'I build and maintain software while running the IT operations behind it — from writing code and shaping database-backed applications, to supporting production systems, working with enterprise ERP platforms, and applying a security-first mindset to every system I touch.', 'Open to software development, IT, and cybersecurity roles.');

INSERT INTO public.about_section (id, heading, lead, paragraphs) VALUES (1, 'About Me', 'A developer who thinks like an IT operator — and an IT operator who thinks like a developer.', ARRAY['My work sits at the intersection of software development and IT operations. On the development side, I work with HTML, CSS, JavaScript, PHP, and Python to design clean, practical applications backed by MySQL. On the operations side, I provide technical support, keep systems running, and troubleshoot the issues that slow teams down.', 'I also work with enterprise platforms such as Oracle Fusion Cloud ERP, helping business processes run on reliable, well-governed systems. Alongside this, I focus on cybersecurity — holding Security+, CySA+, and CEH certifications, and applying defensive, risk-aware practices to infrastructure, endpoints, and data.', 'Together, these areas shape the way I work: understand the whole system, not just the ticket in front of me. I care about solutions that are secure, maintainable, and genuinely useful to the people using them.']::text[]);

INSERT INTO public.contact_settings (id, heading, lead, description, email, placeholder_note) VALUES (1, 'Contact', 'Let''s talk about your next project or role.', 'I''m open to software development, IT operations, and cybersecurity opportunities. If you have a role, a project, or a question, reach out — I''ll get back to you.', 'essamfelemban0@gmail.com', NULL);

INSERT INTO public.focus_areas (title, description, sort_order) VALUES
  ('Software Development', 'Designing and building web applications with modern front-end craft and solid back-end logic.', 0),
  ('IT Support & Operations', 'Providing technical support, running day-to-day IT operations, and troubleshooting issues fast.', 1),
  ('ERP Systems', 'Working with Oracle Fusion Cloud to keep enterprise processes consistent and visible.', 2),
  ('Cybersecurity', 'Applying a defender''s mindset to protect systems, data, and the people who rely on them.', 3),
  ('Digital Transformation', 'Helping teams move from manual processes to well-supported digital workflows.', 4);

INSERT INTO public.skill_groups (id, category, icon, sort_order) VALUES
  ('00000000-0000-4000-8000-000000000001', 'Programming', 'code', 0),
  ('00000000-0000-4000-8000-000000000002', 'ERP', 'layers', 1),
  ('00000000-0000-4000-8000-000000000003', 'IT', 'server', 2),
  ('00000000-0000-4000-8000-000000000004', 'Cybersecurity', 'shield', 3);

INSERT INTO public.skills (group_id, name, sort_order) VALUES
  ('00000000-0000-4000-8000-000000000001', 'HTML', 0),
  ('00000000-0000-4000-8000-000000000001', 'CSS', 1),
  ('00000000-0000-4000-8000-000000000001', 'JavaScript', 2),
  ('00000000-0000-4000-8000-000000000001', 'PHP', 3),
  ('00000000-0000-4000-8000-000000000001', 'Python', 4),
  ('00000000-0000-4000-8000-000000000001', 'MySQL', 5),
  ('00000000-0000-4000-8000-000000000002', 'Oracle Fusion Cloud', 0),
  ('00000000-0000-4000-8000-000000000003', 'Technical Support', 0),
  ('00000000-0000-4000-8000-000000000003', 'IT Operations', 1),
  ('00000000-0000-4000-8000-000000000003', 'Troubleshooting', 2),
  ('00000000-0000-4000-8000-000000000004', 'Security+', 0),
  ('00000000-0000-4000-8000-000000000004', 'CySA+', 1),
  ('00000000-0000-4000-8000-000000000004', 'CEH', 2),
  ('00000000-0000-4000-8000-000000000004', 'ITIL', 3);

INSERT INTO public.experiences (company, role, period, location, summary, highlights, placeholder_note, sort_order) VALUES
  ('Yanbu Cement Company', 'IT Professional', 'Period to be confirmed', 'Saudi Arabia', 'Delivered IT support and operations support inside a large industrial environment, where uptime and predictability matter more than anything else.', ARRAY['Provided technical support for workplace systems, endpoints, and day-to-day user issues.', 'Supported IT operations activities including monitoring, troubleshooting, and issue resolution.', 'Worked with enterprise systems and ERP-connected processes to keep business workflows running.', 'Applied security-conscious practices when handling systems, access, and infrastructure.']::text[], 'Exact job title, employment dates, and measurable outcomes to be filled in.', 0),
  ('Teleperformance', 'Technology Support Professional', 'Period to be confirmed', 'Saudi Arabia', 'Supported customers through technical issues in a fast-paced, service-focused environment with strong communication and diagnostic discipline.', ARRAY['Resolved customer-facing technical issues and escalated complex cases with clear documentation.', 'Followed structured troubleshooting procedures to restore service quickly.', 'Communicated technical solutions to non-technical users in a professional, clear way.', 'Maintained consistent service quality and knowledge of internal support processes and tools.']::text[], 'Exact job title, employment dates, and measurable outcomes to be filled in.', 1);

INSERT INTO public.projects (title, description, technologies, repo_url, image_url, is_placeholder, sort_order) VALUES
  ('Project Title One', 'Add a short summary of the project: the problem it solves, your role, and the outcome. Replace this placeholder with a verified project from your own work.', ARRAY['JavaScript', 'PHP', 'MySQL']::text[], 'https://github.com/EssamFelemban', NULL, true, 0),
  ('Project Title Two', 'Add a short summary of the project: the problem it solves, your role, and the outcome. Replace this placeholder with a verified project from your own work.', ARRAY['Python', 'MySQL']::text[], 'https://github.com/EssamFelemban', NULL, true, 1),
  ('Project Title Three', 'Add a short summary of the project: the problem it solves, your role, and the outcome. Replace this placeholder with a verified project from your own work.', ARRAY['HTML', 'CSS', 'JavaScript']::text[], 'https://github.com/EssamFelemban', NULL, true, 2);

INSERT INTO public.certifications (name, issuer, issued, credential_id, verify_url, sort_order) VALUES
  ('CompTIA Security+', 'CompTIA', 'Year to be confirmed', 'Credential ID to be added', NULL, 0),
  ('CompTIA CySA+', 'CompTIA', 'Year to be confirmed', 'Credential ID to be added', NULL, 1),
  ('Certified Ethical Hacker (CEH)', 'EC-Council', 'Year to be confirmed', 'Credential ID to be added', NULL, 2),
  ('ITIL Foundation', 'Axelos / PeopleCert', 'Year to be confirmed', 'Credential ID to be added', NULL, 3);

INSERT INTO public.contact_links (label, handle, href, icon, sort_order) VALUES
  ('Email', 'essamfelemban0@gmail.com', 'mailto:essamfelemban0@gmail.com', 'mail', 0),
  ('LinkedIn', 'linkedin.com/in/essamfelemban', 'https://www.linkedin.com/in/essamfelemban', 'linkedin', 1),
  ('GitHub', 'github.com/EssamFelemban', 'https://github.com/EssamFelemban', 'github', 2);

INSERT INTO public.nav_links (label, target_id, sort_order) VALUES
  ('Home', 'home', 0),
  ('About', 'about', 1),
  ('Skills', 'skills', 2),
  ('Experience', 'experience', 3),
  ('Projects', 'projects', 4),
  ('Certifications', 'certifications', 5),
  ('Contact', 'contact', 6);
