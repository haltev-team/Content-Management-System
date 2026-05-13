# HALTEV — Frontend Website

Public-facing website for HALTEV, an Indonesian IT Education platform. Built with Next.js 16 App Router, React 19, Tailwind CSS v4, and TypeScript 5.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Runtime | React 19 (Server Components default) |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui (base-nova style) |
| Animations | Framer Motion |
| Icons | Lucide React |
| Language | TypeScript 5 |
| Font | Inter (Google Fonts) |

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx                        # Root layout (font, metadata, dark mode init)
│   ├── page.tsx                          # Homepage
│   └── (public)/
│       └── programs/
│           ├── page.tsx                  # Program catalogue (filtered by type/category/level)
│           └── [slug]/
│               └── page.tsx              # Program detail page
├── components/
│   ├── ui/                               # Primitives: Button, Accordion
│   └── public/                           # Public site components
│       ├── navbar/Navbar.tsx             # Sticky navbar with mega menu + mobile accordion
│       ├── hero/Hero.tsx                 # Homepage hero section
│       ├── program/
│       │   ├── ProgramCard.tsx           # Reusable program card
│       │   ├── ProgramShowcase.tsx       # Tabbed program grid (homepage)
│       │   └── ProgramSearch.tsx         # Search/filter bar (navigates to /programs)
│       ├── shared/
│       │   ├── SectionTitle.tsx          # Reusable section heading component
│       │   └── TrustedCompanies.tsx      # Partner logo grid
│       ├── testimonials/Testimonials.tsx # Alumni testimonial cards
│       ├── faq/FAQ.tsx                   # Accordion FAQ section
│       └── footer/Footer.tsx             # Footer with links and social
├── data/                                 # Static data (replaces DB until backend ready)
│   ├── programs.ts                       # 11 programs with full details
│   ├── categories.ts                     # 9 program categories
│   ├── instructors.ts                    # 6 instructor profiles
│   ├── schedules.ts                      # 11 class schedules with seat data
│   ├── testimonials.ts                   # 7 alumni testimonials
│   ├── partners.ts                       # 12 partner companies
│   ├── faqs.ts                           # 8 global FAQs
│   └── nav.ts                            # Navbar menu data
├── lib/
│   ├── utils.ts                          # cn() utility (clsx + tailwind-merge)
│   └── cache.ts                          # TAGS constants (ready for unstable_cache)
└── types/
    └── index.ts                          # All TypeScript types + display label maps
```

---

## Pages

### Homepage (`/`)
- Sticky navbar with multi-level dropdown and mega menu
- Hero section with stats (10k+ alumni, 50+ programs, 95% placement rate)
- Program search bar (navigates to `/programs` with filters)
- Program showcase with type tabs (Bootcamp / Kursus Reguler / Kursus Intensif)
- Trusted partner companies grid
- Alumni testimonials
- FAQ accordion
- Footer

### Program Catalogue (`/programs`)
- Server Component — reads URL search params for filtering
- Filters: program type, category, level, audience
- Responsive program grid
- Empty state when no results

### Program Detail (`/programs/[slug]`)
- Statically generated for all 11 programs (`generateStaticParams`)
- Hero section with type badge, breadcrumb, stats
- Enrollment card (sticky on desktop, inline on mobile) with price, discount %, CTA buttons
- About section with prerequisites warning
- Learning outcomes grid
- Program features list
- Curriculum phases timeline
- Instructor profiles with expertise tags
- Schedule table with seat progress bars and registration deadlines
- Alumni testimonials
- FAQ accordion
- Bottom CTA section

---

## Data Model

Types are aligned with the production database schema (see `src/types/index.ts`):

| Enum | Values |
|---|---|
| `ProgramType` | `bootcamp`, `reguler`, `intensive`, `certification` |
| `ProgramLevel` | `beginner`, `intermediate`, `advanced` |
| `AudienceType` | `kids`, `professional`, `corporate` |
| `ScheduleFormat` | `full_day`, `night`, `weekend`, `self_paced` |

Display label maps (`PROGRAM_TYPE_LABEL`, `PROGRAM_LEVEL_LABEL`, etc.) are exported from `types/index.ts` for consistent UI rendering.

---

## Static Data (Frontend Phase)

All data lives in `src/data/`. When the backend is ready, these will be replaced by Server Actions that query the PostgreSQL database via Prisma. The `lib/cache.ts` file already exports the `TAGS` constants for `unstable_cache` integration.

**Current static data:**
- 11 programs (5 bootcamp, 4 reguler, 2 intensive)
- 9 categories
- 6 instructors
- 11 schedules with real seat capacity data
- 7 testimonials
- 12 partner companies
- 8 FAQs

---

## Dark Mode

Supports light/dark mode with manual toggle. Preference stored in `localStorage`. Inline script in `layout.tsx` applies the `dark` class before first paint to prevent flash. `suppressHydrationWarning` on `<html>` and `<body>` prevents React hydration mismatch.

---

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Branch

This branch (`dev-frontend`) contains the public-facing frontend only. Admin panel and backend integration are separate phases per the project plan.
