# Portfolio with a private admin dashboard

## What you will get

1. Your portfolio site, looking and reading the same as in the uploaded files: Home, About, Skills, Experience, Projects, Certifications, Contact, with the light/dark switch.
2. A **Sign in** button in the top bar, next to **Hire me** (and in the phone menu).
3. A private **Dashboard** only you can open, where you can add, remove, change and reorder everything on the site.

## The dashboard

One page with a section list on the side, a Save button and a "View site" link. Changes appear on the public site as soon as you save.

| Section | What you can edit |
|---|---|
| Profile | Name, title, location, initials, tagline, intro, availability note |
| About | Heading, lead text, paragraphs, focus areas (add / remove) |
| Skills | Skill groups and the skills in each (add / remove / rename) |
| Experience | Jobs: company, role, period, location, summary, highlights |
| Projects | Title, description, technologies, link, image |
| Certifications | Name, issuer, date, credential ID, verify link |
| Contact | Heading, texts, email, contact links |
| Navigation | Menu labels and which section each one jumps to |

Deleting an item asks for confirmation first.

## Sign-in, only for you

- Sign in with email and password. There is no public sign-up.
- Only essamfelemban@gmail.com can ever get dashboard access. Any other account is refused, and visitors who open the dashboard address are sent to the sign-in page.
- After signing in, the top bar shows **Dashboard** and **Sign out** instead of **Sign in**.
- Your password will not be written into the site's code or files. You set it yourself on a one-time "Create admin account" step that works only for your email and disappears once the account exists. Because the password was typed in this chat, I recommend choosing a different one there.
- A "Forgot password" link sends a reset email to your address.

## Build steps

1. Create the web app and move the portfolio pages and styling over from the uploaded files.
2. Turn on Lovable Cloud and create the storage for the site content, filled with the text already in your files so nothing is lost.
3. Add sign-in, the admin-only rule and the Sign in button.
4. Rebuild the dashboard with all eight sections and connect it to the stored content.
5. Check it in the running site: visitor view, sign-in, an add / edit / delete in the dashboard, and that a non-admin is refused.

## Technical details

- The upload is a Next.js 15 app exported from Zoer; a web app here is TanStack Start, so pages, API routes and server rendering are ported. Zoer-only parts (`zoer_proxy`, `useZoerIframe`, `@zoerai/integration`, the iframe middleware) are dropped.
- The archive contains no database schema or record export (its generated types are empty), so tables are recreated from `src/lib/portfolio-db.ts` and seeded from `DEFAULT_CONTENT` in `src/data/portfolio.ts`: `site_profile`, `about_section`, `contact_settings` (single row each) and `focus_areas`, `skill_groups`, `skills`, `experiences`, `projects`, `certifications`, `contact_links`, `nav_links` (with `sort_order`).
- Access: everyone can read content; only an admin can write. The admin role lives in a separate roles table checked by a security-definer function used in the row-level policies, replacing the source's `admins` email allow-list and custom signed cookie. The role is granted on the server only to the verified allowed email.
- The source's `/api/admin/*` routes become server functions that require a signed-in admin; `/admin` and `/admin/login` become a protected dashboard route and a sign-in route.
- A small test covers the rule "only the admin email gets dashboard access".

## Optional ideas

- Upload project images from your computer instead of pasting an image link.
- A contact form whose messages show up in the dashboard.
