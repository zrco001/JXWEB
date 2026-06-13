# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start development server (localhost:3000)
npm run build        # Production build (use to catch type errors)
npm run lint         # ESLint check
npm run db:push      # Sync Prisma schema → SQLite (run after any schema change)
npm run db:seed      # Seed sample posts, admin account, external links, and site settings
```

## Architecture

**Next.js 15 App Router** full-stack application.

### Route Groups

- `src/app/(frontend)/` — Public site. The layout is a **Server Component** that fetches `SiteSetting` + active `ExternalLink` rows in parallel, then passes them as props to `<Header>` and `<Footer>`. Pages that need settings (homepage, contact) call `getSettings()` directly.
- `src/app/admin/` — Admin panel. `dashboard/layout.tsx` calls `getAdmin()` and redirects to `/admin/login` if the JWT cookie is absent or invalid.
- `src/app/api/` — REST handlers: `posts`, `links`, `settings`, `contact`, `contacts/[id]/read`, `auth/login`, `auth/logout`.

### Authentication

`src/lib/auth.ts` — HS256 JWT stored in an `admin_token` httpOnly cookie (7-day expiry), signed with `JWT_SECRET` env var. `getAdmin()` reads the cookie server-side; all mutating API routes call it and return 401 if null.

### Database — Five Models

Prisma + SQLite (`prisma/dev.db`, gitignored). After schema changes run `npm run db:push`.

| Model | Key notes |
|---|---|
| `Post` | `slug` unique, auto-generated via `slugify`; `published` gates public visibility |
| `Admin` | bcrypt-hashed password; seed creates `admin@jxweb.com` / `admin123` |
| `Contact` | Visitor enquiry form submissions; `read` toggled via `PATCH /api/contacts/[id]/read` |
| `SiteSetting` | **Always a single row with `id = 1`**. Never insert a second row. |
| `ExternalLink` | `position` is one of `"header"` / `"homepage"` / `"footer"`; `sortOrder` controls display order |

### Site Settings (`SiteSetting`)

`src/lib/settings.ts` exports `getSettings()` — fetches `id = 1`, auto-creates with schema defaults on first call. Covers: `siteName`, `siteSlogan`, `logoText`, `logoImageUrl`, hero copy (`heroTitle`/`heroSubtitle`/`heroBadge`), contact info, `footerDesc`, `metaDesc`.

- `logoImageUrl`: if set, renders an `<Image>` in Header/Footer; otherwise falls back to the coloured box + `logoText`.
- `heroTitle` supports `\n` — the frontend splits on newline to render the second line in a lighter colour.
- `PUT /api/settings` upserts `id = 1`; no other row should exist.

Logo static files go in `public/` and are referenced as `/filename.ext` in the `logoImageUrl` field.

### External Links (`ExternalLink`)

Managed at `/admin/dashboard/links`. The frontend layout queries all active links once per request and filters by `position`. The "線上客服" buttons (Header, Hero, bottom CTA) hard-link to the configured LINE URL — they are **not** driven by `ExternalLink`; they are hardcoded in `Header.tsx` and `page.tsx`.

### Styling

TailwindCSS v4 (`@import "tailwindcss"` in `globals.css`; no `tailwind.config.*`). Component-layer utilities in `globals.css`: `.container-main`, `.btn-primary`, `.btn-outline`, `.card`, `.badge`, `.prose-blog` (blog Markdown typography).

### Blog Content

Post bodies are Markdown strings rendered with `react-markdown` + `remark-gfm` on the detail page. The `.prose-blog` CSS class in `globals.css` provides all heading, table, and code styles.
