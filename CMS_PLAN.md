# Haltev CMS — Development Plan & Architecture
**Internal · May 2026**

---

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Runtime | React 19 — Server Components default |
| Database | PostgreSQL via Prisma 7 + `@prisma/adapter-pg` |
| Styling | Tailwind CSS v4 |
| Language | TypeScript 5 |

> All mutations go through Server Actions (`"use server"`). No API routes. No client-side data fetching unless strictly necessary for interactivity (optimistic UI, real-time seat counts).

---

## High-Level Architecture

```
src/
├── actions/          ← Server Actions (data layer)
├── app/
│   ├── (admin)/      ← Admin panel (route group, auth-protected)
│   │   ├── layout.tsx
│   │   ├── dashboard/
│   │   ├── programs/
│   │   ├── schedules/
│   │   ├── instructors/
│   │   ├── categories/
│   │   ├── promotions/
│   │   ├── certifications/
│   │   ├── testimonials/
│   │   ├── faqs/
│   │   ├── partners/
│   │   ├── locations/
│   │   ├── services/
│   │   ├── pages/
│   │   ├── media/
│   │   ├── leads/
│   │   ├── inquiries/
│   │   ├── newsletter/
│   │   └── settings/
│   ├── (public)/     ← Public site (SSR, cached)
│   │   ├── layout.tsx
│   │   ├── page.tsx              (homepage)
│   │   ├── programs/
│   │   │   ├── page.tsx          (catalogue)
│   │   │   └── [slug]/page.tsx   (detail)
│   │   ├── categories/[slug]/
│   │   ├── certifications/[slug]/
│   │   ├── instructors/
│   │   ├── [slug]/page.tsx       (CMS pages)
│   │   └── ...
│   └── layout.tsx    (root)
├── components/
│   ├── ui/           ← primitives (Button, Input, Table, Badge…)
│   ├── admin/        ← admin-specific (DataTable, FormSection…)
│   └── public/       ← site-specific (ProgramCard, Hero…)
└── lib/
    ├── prisma.ts
    ├── auth.ts
    └── cache.ts      ← shared cache tag constants
```

---

## Data & Caching Strategy

### Read functions — `unstable_cache` with tags

Every read action wraps its query in `unstable_cache`. Cache tags are defined in `lib/cache.ts` as constants so typos are caught at compile time.

```ts
// lib/cache.ts
export const TAGS = {
  programs: "programs",
  categories: "categories",
  schedules: "schedules",
  instructors: "instructors",
  promotions: "promotions",
  certifications: "certifications",
  testimonials: "testimonials",
  faqs: "faqs",
  partners: "partners",
  locations: "locations",
  services: "services",
  pages: "pages",
  media: "media",
  settings: "settings",
  leads: "leads",
  inquiries: "inquiries",
  newsletter: "newsletter",
} as const;
```

Pattern for every read action:
```ts
export async function getPrograms(filters: ProgramFilters = {}) {
  return unstable_cache(
    () => prisma.program.findMany({ where: buildWhere(filters), ... }),
    ["programs", JSON.stringify(filters)],
    { tags: [TAGS.programs] }
  )();
}
```

Single-item lookups (by id, by slug) get their own scoped tag so only that record is busted when mutated (future enhancement — start with entity-level tags).

### Write functions — `revalidateTag` + return shape

All mutations:
1. Execute Prisma write
2. Call `revalidateTag(TAGS.x)` — **one arg only**
3. Return `{ success: true, data }` or `{ success: false, error: string }`

```ts
// Correct pattern
export async function createProgram(data: ProgramCreateInput) {
  try {
    const record = await prisma.program.create({ data });
    revalidateTag(TAGS.programs);
    return { success: true, data: record };
  } catch (e) {
    return { success: false, error: "Failed to create program" };
  }
}
```

### `setSettings` — transaction

```ts
export async function setSettings(entries: { key: string; value: string }[]) {
  await prisma.$transaction(
    entries.map(({ key, value }) =>
      prisma.siteSetting.upsert({
        where: { key },
        create: { key, value },
        update: { value, updated_at: new Date() },
      })
    )
  );
  revalidateTag(TAGS.settings);
}
```

---

## Admin Panel

### Auth

Use Next.js middleware to protect all `/admin` routes. Simple session cookie (JWT in cookie) — no third-party auth service required for internal tool.

```
src/middleware.ts  ← redirects unauthenticated to /login
src/app/login/    ← login page with server action
src/lib/auth.ts   ← sign/verify JWT, set/clear cookie
```

Admin users stored in `site_settings` or a separate `admin_users` table (add via migration).

### Layout

```
(admin)/layout.tsx
  ├── Sidebar nav (links to all 18 sections)
  ├── Header (user, logout)
  └── <main>{children}</main>
```

Sidebar collapses to icon-only on narrow viewports. Pure SSR — no client state for nav.

### Per-section pattern

Each admin section follows the same structure:

```
/admin/programs/
├── page.tsx          ← Server Component: fetch list, render DataTable
├── new/page.tsx      ← Server Component: render empty form
└── [id]/page.tsx     ← Server Component: fetch record, render prefilled form
```

Forms submit to Server Actions directly — no `fetch`, no `useState` for form data. Use React 19 `useActionState` only where pending/error state is needed client-side.

### DataTable

A shared `<DataTable>` Server Component renders rows from props. Sorting/filtering on the server (via URL search params passed to action). No JS-heavy client table library.

---

## Public Site

All public pages are Server Components. No client bundles for data display.

### Homepage (`/`)

Parallel data fetch:
```ts
const [programs, testimonials, partners, settings, promotions] = await Promise.all([
  getPrograms({ is_featured: true, is_published: true }),
  getTestimonials({ is_featured: true }),
  getPartners(),
  getSettings(["hero_headline", "hero_subheading"]),
  getPromotions(true),
]);
```

### Program Catalogue (`/programs`)

URL search params → filter passed to `getPrograms(filters)`. Each unique filter combo cached separately via `unstable_cache` key.

### Program Detail (`/programs/[slug]`)

```ts
const program = await getProgramBySlug(slug);
// includes: category, features, outcomes, instructors, schedules, testimonials, faqs
```

Static generation candidate: `generateStaticParams` from published slugs.

### CMS Pages (`/[slug]`)

```ts
const page = await getPageBySlug(slug);
// Render page.content as HTML/MDX
```

---

## Media Uploads

`mediaAction.ts` stores metadata only — actual file storage is external (S3 / Cloudflare R2 / Supabase Storage).

Upload flow:
1. Client requests presigned URL via Server Action
2. Client uploads directly to storage (avoids routing binary through Next.js)
3. Server Action saves `{ filename, url, mime_type, size_bytes }` to `media` table
4. Returns `{ success: true, url }`

---

## Action Fixes (Phase 0 — before building UI)

These must be fixed before any UI work builds on top.

| # | File | Fix |
|---|---|---|
| 1 | All mutations | Add `revalidateTag(TAGS.x)` |
| 2 | `programAction.ts` | Fix `revalidateTag("programs", "max")` → `revalidateTag(TAGS.programs)` |
| 3 | `programAction.ts` | Remove unused `revalidatePath` import |
| 4 | `programAction.ts` | Cache `getProgramById` and `getProgramBySlug` |
| 5 | All actions | Add try/catch, return `{ success, error }` shape |
| 6 | `categoryAction.ts` | Wrap reads in `unstable_cache` |
| 7 | `pageAction.ts` | Wrap reads in `unstable_cache` |
| 8 | `scheduleAction.ts` | Wrap reads in `unstable_cache` |
| 9 | `instructorAction.ts` | Wrap reads in `unstable_cache` |
| 10 | `siteSettingAction.ts` | Wrap reads in `unstable_cache`, use `$transaction` in `setSettings` |
| 11 | `promotionAction.ts` | Add `revalidateTag` to mutations |
| 12 | `certificationAction.ts` | Add `revalidateTag` to mutations |

---

## Build Phases

### Phase 0 — Action layer fixes
Fix all items in the table above. No UI work yet. Establishes reliable data foundation.

### Phase 1 — Admin shell
- Auth (login page, middleware, JWT)
- Root admin layout (sidebar + header)
- Dashboard page (counts: programs, leads, schedules open)

### Phase 2 — Programs & Categories (core content)
- Category CRUD (list, create, edit, delete)
- Program CRUD (list with filters, create, edit, delete)
- Program sub-entities inline on edit page: features, outcomes, instructors, schedules

### Phase 3 — Supporting content
- Instructors CRUD
- Promotions CRUD + program assignment
- Certifications CRUD + competencies
- Testimonials CRUD
- FAQs CRUD
- Partners CRUD
- Locations CRUD
- Services CRUD
- CMS Pages CRUD (with rich-text editor)

### Phase 4 — CRM & submissions
- Leads list (read-only + status update)
- Corporate Inquiries list (read-only + status update)
- Newsletter subscribers list (export CSV)

### Phase 5 — Media & Settings
- Media library (upload, browse, delete)
- Site Settings editor (key-value form)
- Carousels CRUD

### Phase 6 — Public site
- Homepage
- Program catalogue + filters
- Program detail page
- Category pages
- Certification pages
- CMS pages (`/[slug]`)
- SEO metadata (`generateMetadata` per page)

---

## Key Constraints

- **Server-first**: default to Server Components. Add `"use client"` only for interactive elements (image picker, rich-text editor, toggle switches with optimistic UI).
- **No unnecessary client bundles**: tables, lists, and read-only displays are always server-rendered.
- **Cache tags are the source of truth for invalidation** — never use `revalidatePath` as primary invalidation (it's too broad and bypasses the tag graph).
- Read the Next.js 16 guide in `node_modules/next/dist/docs/` before using any caching or rendering API — this version has breaking changes from Next.js 14/15.
