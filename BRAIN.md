# BRAIN.md — GLAdiator Esports Site
> **Single Source of Truth** — Written for any AI agent or developer taking over this codebase. Read this before touching any file.

---

## Table of Contents

1. [Project Identity & Purpose](#1-project-identity--purpose)
2. [Tech Stack](#2-tech-stack)
3. [Environment Variables](#3-environment-variables)
4. [Architecture Overview](#4-architecture-overview)
5. [Directory Map](#5-directory-map)
6. [Routing & Page Inventory](#6-routing--page-inventory)
7. [Database Schema (Supabase)](#7-database-schema-supabase)
8. [Data Flow & Fetching Patterns](#8-data-flow--fetching-patterns)
9. [Authentication & Authorization](#9-authentication--authorization)
10. [Design System](#10-design-system)
11. [Component Library](#11-component-library)
12. [Admin Dashboard Architecture](#12-admin-dashboard-architecture)
13. [External Integrations](#13-external-integrations)
14. [Critical Business Logic](#14-critical-business-logic)
15. [File & Module Dependency Map](#15-file--module-dependency-map)
16. [Known Issues, Technical Debt & Gotchas](#16-known-issues-technical-debt--gotchas)
17. [Conventions & Coding Rules](#17-conventions--coding-rules)
18. [Deployment](#18-deployment)
19. [Operational Runbook](#19-operational-runbook)

---

## 1. Project Identity & Purpose

**GLAdiator Esports** is the official competitive gaming club website of **GLA University, Mathura, India**.

The site serves two completely separate audiences:

| Audience | Path | Purpose |
|---|---|---|
| **General Public / Students** | `/` through `/contact` | Learn about the club, browse rosters, events, news, gallery, sponsors; apply for trials |
| **Club Admins** | `/admin/*` | Authenticated CRUD dashboard to manage all club content |

**Design philosophy:** Cyberpunk, dark-mode-first, ultra-premium aesthetic. Black base (`#050507`), neon Cyan (`#00e5ff`) as primary accent, neon Purple (`#a855f7`) as secondary accent. The site must feel _alive_ — interactive WebGL backgrounds, particle systems, glassmorphism, hover glow effects, and micro-animations are core to the identity, not decorative.

**Production URL:** `https://gladiatoresports.gla.ac.in`

---

## 2. Tech Stack

| Layer | Technology | Version | Why |
|---|---|---|---|
| Framework | Next.js (App Router) | `16.2.6` | SSR/SSG for public pages, file-system routing |
| UI Library | React | `19.2.4` | — |
| Language | TypeScript | `^5` | Type safety across DB entities |
| Styling | Tailwind CSS | `^4` | Utility-first; v4 uses `@import "tailwindcss"` |
| Database & Auth | Supabase (PostgreSQL) | `^2.106.1` | Managed BaaS — handles both the DB and email/password auth |
| Animations | Framer Motion | `^12.40.0` | Page transitions, card entries, mobile menus |
| WebGL | OGL | `^1.0.11` | Lightweight WebGL for the SoftAurora hero background |
| Email | EmailJS | `^4.4.1` | Client-side email delivery from the Contact form (no backend required) |
| Analytics | Vercel Analytics | `^2.0.1` | Page view tracking |

**Important version warnings:**
- This is Next.js **16**, not 14 or 15. APIs, conventions, and async params behavior differ. Always check `node_modules/next/dist/docs/` before assuming behavior.
- Tailwind v4 does NOT use `tailwind.config.js` for most configuration — tokens are defined in `@theme {}` blocks inside `globals.css`.
- React 19 has concurrent features and stricter `useEffect` rules.

---

## 3. Environment Variables

All env vars are stored in `.env.local` (never committed). The `.env.example` file is currently empty — this is a documentation gap.

| Variable | Used In | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | `lib/supabase.ts`, `lib/supabase-server.ts`, several page-level `createClient()` calls | Supabase project endpoint URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `lib/supabase.ts`, page-level `createClient()` calls | Public anon key for client-side queries (respects RLS) |
| `SUPABASE_SERVICE_ROLE_KEY` | `lib/supabase-server.ts` | Service role key — **BYPASSES Row Level Security**. Never expose to client |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID` | `app/contact/page.tsx` | EmailJS service ID |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | `app/contact/page.tsx` | EmailJS template ID |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | `app/contact/page.tsx` | EmailJS public key |
| `NEXT_PUBLIC_SITE_URL` | `app/api/auth/signout/route.ts` | Used for redirect after sign out. Defaults to `http://localhost:3000` if not set |

> **RISK:** If `NEXT_PUBLIC_SITE_URL` is not set in production, the signout redirect will go to `localhost`. Always set this in Vercel env vars.

---

## 4. Architecture Overview

```
BROWSER
  |
  |-- EDGE PROXY (proxy.ts)
  |     Intercepts /admin/* requests. Redirects to /login if no valid Supabase session cookie.
  |
  |-- PUBLIC SITE (/ to /contact)
  |     Route Group: app/(public)
  |     Layout: Navbar, Footer, ParticleBackground
  |     Server Components: fetch from Supabase via lib/supabase/server.ts
  |     Client Components: fetch via lib/supabase/client.ts
  |
  |-- ADMIN DASHBOARD (/admin/*)
  |     Route Group: app/(admin)
  |     Layout: Auth whitelist check (DB) + Sidebar navigation
  |     CRUD pages (Client Components using lib/supabase/client.ts)
  |
  v
  SUPABASE (PostgreSQL DB + Auth)
  EMAILJS (Contact form email only)
```

### Rendering Strategy

| Page Type | Strategy | Why |
|---|---|---|
| Homepage (`/`) | Client Component (`"use client"`) | Fetches events/news client-side after hydration |
| About, Gallery, Sponsors | Server Component (async) | Static-ish content, good for SSR/caching |
| Teams, Events, News (list) | Server Component (async) | Fetches data at request time |
| Teams/[id], Events/[id], News/[id] | Server Component (async) | Dynamic data, uses `notFound()` for 404 |
| Contact, Login | Client Component | Form state management |
| Admin (all) | Client Component | Requires auth state, real-time mutations |

---

## 5. Directory Map

```
GLAdiatorESports/
|
|-- app/
|   |-- globals.css               ENTIRE design system (tokens, utilities, keyframes)
|   |-- layout.tsx                Root layout: <html>, <body>, <Analytics>
|   |-- error.tsx                 Global error boundary
|   |-- not-found.tsx             Global 404 page
|   |
|   |-- (public)/                 Public Route Group
|   |   |-- layout.tsx            Public layout: Navbar, Footer, ParticleBackground
|   |   |-- page.tsx              Homepage (Client Component)
|   |   |-- about/page.tsx        Server Component - static content
|   |   |-- contact/page.tsx      Client Component - form
|   |   |-- events/...            Server Component - list & details
|   |   |-- gallery/page.tsx      Server Component - photo grid
|   |   |-- login/page.tsx        Client Component - Supabase auth
|   |   |-- news/...              Server Component - list & details
|   |   |-- sponsors/page.tsx     Server Component - tiered sponsors
|   |   |-- teams/...             Server Component - team cards & roster
|   |
|   |-- (admin)/                  Admin Route Group
|   |   |-- admin/
|   |       |-- layout.tsx        Client - auth guard + sidebar layout
|   |       |-- page.tsx          Client - dashboard overview cards
|   |       |-- events/           CRUD: list / new / [id]/edit
|   |       |-- gallery/          CRUD: list / new / [id]/edit
|   |       |-- members/          CRUD: list / new / [id]/edit
|   |       |-- news/             CRUD: list / new / [id]/edit
|   |       |-- sponsors/         CRUD: list / new / [id]/edit
|   |       |-- teams/            CRUD: list / new / [id]/edit
|   |
|   |-- api/auth/signout/route.ts GET route: signs out, redirects to /login
|
|-- components/
|   |-- admin/                    Admin UI (Nav, Header, Forms, EmptyState)
|   |-- layout/                   Navbar, Footer, SectionHeader
|   |-- animations/               SoftAurora, ParticleBackground, SplitText, etc.
|   |-- ui/                       Generic UI (GlowCard, MagneticButton, Icons)
|   |-- events/                   Event-specific UI
|   |-- news/                     News-specific UI
|   |-- teams/                    Team-specific UI
|
|-- lib/
|   |-- supabase/
|   |   |-- client.ts             Browser client (anon key)
|   |   |-- server.ts             Server client (for Server Components/Routes)
|   |   |-- middleware.ts         Session refresh logic for proxy
|   |-- constants.ts
|
|-- proxy.ts                      Next.js 16 Edge Middleware (protects /admin)
|-- types/index.ts                All TypeScript interfaces for DB tables
|-- supabase/migrations/001_init.sql
|-- public/images/GLAU-Esports-Ai-WHITE.jpg
|-- GLAdiatorEsports.md           Original project blueprint doc
|-- BRAIN.md                      THIS FILE
|-- AGENTS.md                     Workspace-level agent rules
```

---

## 6. Routing & Page Inventory

### Public Routes

| Route | Component Type | Data Source | Key Features |
|---|---|---|---|
| `/` | Client | Supabase (events, news) | WebGL aurora, SplitText headline, stats counter, event/news cards, CTA sections |
| `/about` | Server | Static | GlowCard pillars, values section, mission/vision |
| `/teams` | Server | Supabase `teams` | Team cards grid |
| `/teams/[id]` | Server | Supabase `teams` + `members` | Role-sorted roster: Supreme Leaders, Heads, Members. GlowCard + 3D tilt |
| `/events` | Server | Supabase `events` | Past/Upcoming badge logic based on date |
| `/events/[id]` | Server | Supabase `events` | Event detail, bracket link, results |
| `/news` | Server | Supabase `news` | Blog post list |
| `/news/[id]` | Server | Supabase `news` | Full article |
| `/gallery` | Server | Supabase `gallery_items` | Photo/video grid |
| `/sponsors` | Server | Supabase `sponsors` | Tiered: Gold > Silver > Bronze |
| `/contact` | Client | EmailJS + Supabase `contact` | Dual-write: logs to DB + sends email |
| `/login` | Client | Supabase Auth | Two-step: sign in + admin whitelist check |

### Protected Admin Routes (requires session + `admins` table record)

All at `/admin/*` — Teams, Members, Events, News, Sponsors, Gallery each have: list page, `/new` page, `/[id]/edit` page.

### API Routes

| Route | Method | Purpose |
|---|---|---|
| `/api/auth/signout` | GET | Signs out via Supabase server client, redirects to `/login` |

---

## 7. Database Schema (Supabase)

> Schema is managed in the **Supabase dashboard only**. The `supabase/migrations/001_init.sql` file is **empty**. No local schema backup exists.

### `teams`
| Column | Type | Notes |
|---|---|---|
| `id` | int PK | Auto-increment |
| `name` | text | Team display name |
| `game` | text | e.g., "Valorant", "BGMI", "FreeFire" |
| `description` | text | Shown on team detail page |
| `active` | boolean | Whether team is shown publicly |
| `created_at` | timestamp | Auto-managed |

### `members`
| Column | Type | Notes |
|---|---|---|
| `id` | int PK | — |
| `name` | text | Player name |
| `role` | text | **CRITICAL**: drives display hierarchy (see §14) |
| `team_id` | int FK teams.id | Which team |
| `join_year` | int | Year joined |
| `grad_year` | int nullable | Expected graduation |
| `bio` | text | Short bio on card |
| `photo_url` | text nullable | Not rendered — avatar is initials-based |
| `social_twitter` | text nullable | Not rendered in current UI |
| `social_twitch` | text nullable | Not rendered in current UI |

### `events`
| Column | Type | Notes |
|---|---|---|
| `id` | int PK | — |
| `title` | text | Event name |
| `date` | text/date | ISO date string — used for past/upcoming logic |
| `time` | text nullable | Optional time |
| `location` | text | Venue or "Online" |
| `description` | text | Event summary |
| `link` | text nullable | Registration/stream URL |
| `results_summary` | text nullable | Post-event results |
| `bracket_link` | text nullable | Link to bracket |
| `created_at` | timestamp | — |

### `news` (table name is `news`, TypeScript type is `NewsPost`)
| Column | Type | Notes |
|---|---|---|
| `id` | int PK | — |
| `title` | text | Article headline |
| `date` | text | Publication date |
| `content` | text | Full article body |
| `author` | text | Author name |
| `image_url` | text nullable | Hero image URL |
| `category_tags` | text[] nullable | Array of tag strings |

### `gallery_items`
| Column | Type | Notes |
|---|---|---|
| `id` | int PK | — |
| `title` | text | Media title |
| `type` | `'photo' or 'video'` | Drives rendering |
| `url` | text | URL to media asset |
| `description` | text nullable | Caption |
| `event_id` | int nullable FK events.id | Optional event link |

### `sponsors`
| Column | Type | Notes |
|---|---|---|
| `id` | int PK | — |
| `name` | text | Sponsor company name |
| `logo_url` | text | URL to logo image |
| `website` | text | Sponsor website URL |
| `tier` | `'Gold' or 'Silver' or 'Bronze'` | Determines display order and styling |

### `admins` (auth whitelist)
| Column | Type | Notes |
|---|---|---|
| `id` | int PK | — |
| `email` | text | Must exactly match Supabase Auth user email |

### `contact` (form submissions log)
| Column | Type | Notes |
|---|---|---|
| `id` | int PK | — |
| `name` | text | — |
| `email` | text | — |
| `subject` | text | — |
| `message` | text | — |

---

## 8. Data Flow & Fetching Patterns

### Pattern A: Server Component Direct Fetch (public pages)

Used in: `teams/page.tsx`, `events/page.tsx`, `news/[id]/page.tsx`, `teams/[id]/page.tsx`, etc.

```typescript
import { createClient } from "@/lib/supabase/server";

export default async function TeamsPage() {
    const supabase = await createClient();
    const { data } = await supabase.from("teams").select("*");
```

**Why not use `@/lib/supabase/client`?** The shared browser client is NOT safe for server components across different requests in Next.js App Router. A fresh instance per request is the correct pattern, and `@supabase/ssr` handles this inside `lib/supabase/server.ts`.

### Pattern B: Shared Client (admin Client Components)

Used in: all `/admin/*` pages, `contact/page.tsx`, `login/page.tsx`

```typescript
import { createClient } from "@/lib/supabase/client";
const supabase = createClient();
```

### Pattern C: Homepage Client-Side Fetch

The homepage is a Client Component and creates `createClient()` inline inside `useEffect`. This avoids the singleton issue for server rendering while still being client-rendered.

### Async Params (Next.js 16 Breaking Change)

In Next.js 16, dynamic route params are **async Promises**. All dynamic pages must `await params`:

```typescript
export default async function TeamPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
```

> If you see `params.id is undefined` — you forgot to `await params`.

---

## 9. Authentication & Authorization

### Login Flow

```
User visits /login
  -> supabase.auth.signInWithPassword(email, password)
  -> Error? Show "Invalid credentials"
  -> Success?
       -> Query admins table WHERE email = user.email
       -> Not found? signOut() + Show "Access denied"
       -> Found? router.push("/admin")
```

### Admin Route Guard

`proxy.ts` (Next 16 edge middleware) runs on every request to `/admin/*`. It intercepts the request, checks the Supabase session cookie, and if invalid, redirects the user to `/login` *before* hitting the Next.js server. This guarantees no flash of unauthorized content.

In addition, `app/(admin)/admin/layout.tsx` checks the `admins` table to verify the user is whitelisted.

### Sign Out

1. Sidebar button in AdminLayout calls `supabase.auth.signOut()` then `router.push("/login")`
2. API route `/api/auth/signout` also exists for server-side signout + redirect

### Security Notes

- **Service Role Key:** Do not expose `SUPABASE_SERVICE_ROLE_KEY` to the client. It bypasses RLS.
- Admin access = Supabase Auth JWT session (checked at edge in `proxy.ts`) AND record in `admins` table (checked in `admin/layout.tsx`). Both must be valid.

---

## 10. Design System

The entire design system lives in **`app/globals.css`**. This is the single source for all styling tokens and utilities.

### Color Tokens (`@theme {}` block)

```css
--color-bg-base:      #050507;         /* Page background */
--color-bg-elevated:  #0d0d14;         /* Card backgrounds */
--color-bg-glass:     rgba(255,255,255,0.03);

--color-cyan:         #00e5ff;          /* PRIMARY accent */
--color-purple:       #a855f7;         /* SECONDARY accent */

--color-text-primary:   #ffffff;
--color-text-secondary: rgba(255,255,255,0.65);
--color-text-muted:     rgba(255,255,255,0.35);
--color-text-faint:     rgba(255,255,255,0.18);
```

### Key Utility Classes

| Class | Purpose |
|---|---|
| `.gradient-text` | Cyan to Purple diagonal gradient text |
| `.gradient-text-cyan` | Cyan to Sky blue gradient text |
| `.chip` | Cyan-bordered eyebrow pill badge |
| `.chip-purple` | Purple variant of chip |
| `.glass-card` | Glassmorphism card with hover border glow |
| `.btn-primary` | Solid cyan button with glow on hover |
| `.btn-ghost` | Transparent bordered button |
| `.btn-ghost-cyan` | Ghost button with cyan accent |
| `.input-field` | Dark styled form input (used everywhere) |
| `.badge-upcoming / .badge-past / .badge-live` | Event status badges |
| `.fade-in-up` | CSS animation (no JS) |
| `.divider-glow` | Cyan gradient horizontal rule |

### Typography

| Role | Font | Weight |
|---|---|---|
| Display / Headings | Syne | 600, 700, 800 |
| Body / UI | Inter | 300, 400, 500, 600 |

Loaded from Google Fonts via `@import` in `globals.css`.

### Spacing Convention

- **Public pages:** `pt-28 pb-20` on the main `<section>` (112px top to clear floating navbar)
- **Admin content:** `pt-24` inside `p-6 md:p-8 lg:p-10`

---

## 11. Component Library

### GlowCard — The Signature Component

**File:** `components/ui/GlowCard.tsx`

The most important UI component. Used for ALL content cards.

**How it works:**
1. Three layered div refs: outer (tilt), inner border tracker, glow layer
2. `onMouseMove` calculates cursor position relative to card bounds
3. Updates glow layer's `radial-gradient` center to follow cursor
4. Applies `perspective(800px) rotateX() rotateY()` on outer element for 3D tilt (max 4 degrees)
5. `onMouseLeave` resets all transforms and opacity

**Props:** `glowColor?: "cyan" | "purple"`, `as?: "div" | "article" | "section"`, `className?`, `style?`, `onClick?`

**Important:** Mouse tracking is on the inner content div, not the outer element (outer has overflow:hidden). Tilt on outerRef, glow on glowRef, border on cardRef.

---

### SoftAurora — WebGL Hero Background

**File:** `components/ui/SoftAurora.tsx`

Uses `ogl` WebGL library. Renders multi-layered Perlin noise aurora shader. **Only used in the homepage hero.** Uses `IntersectionObserver` to pause the RAF loop when not visible.

---

### ParticleBackground — Global Canvas Effect

**File:** `components/ui/ParticleBackground.tsx`

HTML5 Canvas rendered globally in `app/layout.tsx` at z-index 0. 28 particles forming a constellation. Interactive with mouse. Runs at 60fps on all pages.

---

### CustomSelect — Themed Dropdown

**File:** `components/ui/CustomSelect.tsx`

Replaces native `<select>` because native dropdown menus cannot be styled on Windows/Chrome. Uses Framer Motion `AnimatePresence` for animated dropdown. Has a hidden `<input type="text" className="sr-only" required />` for native form validation.

**Used in:** `/admin/members/new`, `/admin/members/[id]/edit`, `/admin/sponsors/new`, `/admin/sponsors/[id]/edit`

---

### Navbar — Floating Navigation

**File:** `components/ui/Navbar.tsx`

Self-hides via: `if (pathname.startsWith("/admin") || pathname === "/login") return null;`

Features: scroll-reactive opacity, active route spring animation (Framer Motion `layoutId`), mobile hamburger, keyboard accessible (Escape closes).

---

### Footer — Site Footer

**File:** `components/ui/Footer.tsx`

Self-hides via same pathname check as Navbar. Contains brand column, Platform/Community link groups, Discord/Instagram social links, copyright.

---

### StaggeredGrid — Entrance Animation Grid

**File:** `components/ui/StaggeredGrid.tsx`

Wraps grid children with staggered Framer Motion entrance animations, firing once when scrolled into view.

---

### SectionHeader — Eyebrow + Heading Composite

**File:** `components/ui/SectionHeader.tsx`

Standard section heading pattern: eyebrow chip + BlurText h2 + BlurText description (with 150ms delay).

---

### AnimatedCounter — Spring Number Animation

**File:** `components/ui/AnimatedCounter.tsx`

Parses numeric values from strings like "3+", "20+". Uses Framer Motion `useSpring` to animate when scrolled into view.

---

## 12. Admin Dashboard Architecture

### Layout & Auth Guard

`app/admin/layout.tsx` wraps ALL admin pages. Checks session, renders 64-unit glassmorphic sidebar with 7 nav items, and a main content area.

Mobile: overlay + slide-out sidebar triggered by hamburger button.

### CRUD Pattern (identical across all admin sections)

**List page:** `useEffect` fetches list → renders rows with Edit + Delete buttons. Delete uses `window.confirm()` then `supabase.delete()`.

**New page:** `useState` for formData → `handleSubmit` calls `supabase.insert()` → `router.push` back to list.

**Edit page:** `useEffect` fetches record → populates formData → `handleSubmit` calls `supabase.update()` → `router.push` back.

### Admin Behavioral Rules
- Delete: `window.confirm()` dialog (no custom UI)
- Errors: `alert()` (no toast system)
- Loading: spinning cyan border circle
- All forms use `.input-field` CSS class + `CustomSelect` for dropdowns

---

## 13. External Integrations

### Supabase

- Auth: Email + password. Session in localStorage (default)
- No Realtime subscriptions
- No Storage — image fields expect external URLs

### EmailJS

Used ONLY in `app/contact/page.tsx`. Client-side, no backend needed.

Flow: `supabase.insert()` (log to DB) then `emailjs.send()` (email notification). If DB insert fails, email is NOT sent.

**EmailJS Template variables:** `from_name`, `from_email`, `subject`, `message`

### Vercel Analytics

Injected via `<Analytics />` in `app/layout.tsx`. Auto-tracks page views.

### Discord

Invite link `https://discord.gg/KjbKE6xpm` is hardcoded in 3 places: `app/page.tsx`, `Footer.tsx`, `contact/page.tsx`.

---

## 14. Critical Business Logic

### Member Role Classification (Team Detail Page)

Members are sorted into three visual tiers based on their `role` string:

```typescript
const isSupremeLeader = (role: string) => {
    const r = role.toLowerCase().trim();
    return r === "president" || r === "vice president" || r === "management head";
};

const isDomainHead = (role: string) => {
    const r = role.toLowerCase().trim();
    return r.includes("head") && !isSupremeLeader(role);
};
// regularMembers = everyone else
```

Supreme Leaders display order: president (1), vice president (2), management head (3).

> **CRITICAL GOTCHA:** Role matching is spelling-sensitive (but case-insensitive). "Vice-President" or "vicepresident" will NOT be a Supreme Leader. Admin must enter roles exactly.

### Event Past/Upcoming Logic

`event.date` is compared to `new Date().toISOString()`. Homepage only fetches: `.gte("date", new Date().toISOString())`.

> **GOTCHA:** Dates stored without time components may have timezone offset issues. Store full ISO datetime strings.

### Contact Form — Dual Write

Contact form writes to both Supabase AND EmailJS in the same `try` block. If DB insert fails, email is NOT sent. If email fails, DB row exists but admin gets no notification.

---

## 15. File & Module Dependency Map

```
app/(public)/layout.tsx
+-- components/ui/ParticleBackground.tsx
+-- components/layout/Navbar.tsx
+-- components/layout/Footer.tsx

app/(public)/page.tsx (Client)
+-- lib/supabase/client.ts
+-- components/animations/SoftAurora.tsx
+-- components/animations/SplitText.tsx
+-- components/ui/GlowCard.tsx
+-- components/layout/SectionHeader.tsx
+-- components/ui/StaggeredGrid.tsx
+-- components/ui/MagneticButton.tsx
+-- components/animations/ClickSpark.tsx
+-- components/animations/AnimatedCounter.tsx

app/(public)/teams/[id]/page.tsx (Server)
+-- lib/supabase/server.ts
+-- types/index.ts
+-- components/ui/GlowCard.tsx

app/(public)/contact/page.tsx (Client)
+-- lib/supabase/client.ts
+-- @emailjs/browser
+-- components/ui/GlowCard.tsx
+-- components/layout/SectionHeader.tsx

app/(admin)/admin/layout.tsx (Client)
+-- lib/supabase/client.ts

app/(admin)/admin/members/new/page.tsx (Client)
+-- lib/supabase/client.ts
+-- components/ui/CustomSelect.tsx

lib/supabase/client.ts
+-- @supabase/ssr (createBrowserClient)

lib/supabase/server.ts
+-- @supabase/ssr (createServerClient)
```

---

## 16. Known Issues, Technical Debt & Gotchas

### Critical

- **No DB migration files:** Schema exists only in the Supabase dashboard — no local backup or version control.

### Medium Risk

- Role string matching is spelling-sensitive — admins must enter exact role strings
- `window.confirm()` for deletes — no undo, jarring browser UI
- `alert()` for errors — no toast/notification system
- Hardcoded Discord invite URL in 3 files — must update all 3 if invite changes
- Homepage stats (`"3+"`, `"20+"`) are hardcoded strings — must update in code
- `photo_url`, `social_twitter`, `social_twitch` in Member type are stored but never rendered
- `lib/utils.ts` is empty

### Low Risk / Technical Debt

- `Badge.tsx` and `Button.tsx` are empty placeholder files — not used anywhere
- `.env.example` is empty — no reference for developers
- `supabase/migrations/001_init.sql` is an empty file

---

## 17. Conventions & Coding Rules

### Styling Rules

1. **No inline Tailwind for design tokens.** Use utility classes from `globals.css` or `style={{}}` with exact hex values.

2. **No `text-brand-*` or `bg-brand-*` classes.** These were legacy classes, fully removed. They produce no visible styling.

3. **Public page top spacing:** Use `pt-28 pb-20`. Do not reduce below `pt-24`.

4. **Font rendering on headings:** Always use `fontFamily: "'Syne', sans-serif"` inline because Tailwind's `font-display` class may not always resolve via CSS variables in inline contexts.

### Component Rules

1. Use `GlowCard` for any interactive content card. Use `className="h-full"` for equal-height grid cards.

2. No new native `<select>` elements. Always use `CustomSelect`.

3. **Server Components + Supabase:** Create a new `createClient()` inline. Do NOT import from `lib/supabase.ts`.

4. **Client Components + Supabase:** Import from `lib/supabase.ts`.

### TypeScript

All Supabase query results are manually cast with `as TypeName[]`. There is no generated Supabase schema. If DB columns change, `types/index.ts` must be manually updated.

---

## 18. Deployment

### Target: Vercel

1. Push to GitHub
2. Vercel auto-detects Next.js — no build config needed
3. Set all environment variables in Vercel dashboard (see §3)
4. Click Deploy

### Local Development

```bash
npm run dev     # Next.js dev server on localhost:3000 (Turbopack)
npm run build   # Production build — validates TypeScript + compilation
npm run lint    # ESLint
```

Always run `npm run build` before deploying to verify 0 errors.

---

## 19. Operational Runbook

### Adding a New Admin User

1. Create Supabase Auth user: Supabase Dashboard > Authentication > Users > Invite
2. Insert into `admins` table:
   ```sql
   INSERT INTO admins (email) VALUES ('newadmin@gla.ac.in');
   ```

### Adding a New Team

1. Go to `/admin/teams/new`
2. Fill Team Name, Game, Description

### Adding a Member

1. Ensure team exists first
2. Go to `/admin/members/new`
3. Enter Role exactly:
   - Supreme Leader: `"President"`, `"Vice President"`, or `"Management Head"` (case-insensitive)
   - Domain Head: any string containing `"head"` but not the above three
   - Member: anything else

### Changing the Discord Invite Link

Update in 3 files (search for `discord.gg`):
- `app/page.tsx`
- `components/ui/Footer.tsx`
- `app/contact/page.tsx`

### Updating Homepage Stats

Edit `app/page.tsx` lines 16-21:
```typescript
const stats = [
    { value: "3+", label: "Active Teams" },
    { value: "20+", label: "Club Members" },
    { value: "6+", label: "Tournaments" },
    { value: "2024", label: "Est. Year" },
];
```

### Adding a New Public Page to Navigation

1. Add route to `navLinks` array in `components/layout/Navbar.tsx`
2. Add to `footerLinks` in `components/layout/Footer.tsx`
3. Create `app/(public)/[route]/page.tsx`
4. Start page section with: `<section className="max-w-7xl mx-auto px-4 pt-28 pb-20">`

### Adding a New Admin Section

1. Create `app/(admin)/admin/[resource]/page.tsx` (list + delete)
2. Create `app/(admin)/admin/[resource]/new/page.tsx` (create form)
3. Create `app/(admin)/admin/[resource]/[id]/edit/page.tsx` (edit form)
4. Add navItem to `navItems` array in `app/(admin)/admin/layout.tsx`
5. Add section card to `sections` array in `app/(admin)/admin/page.tsx`
6. Add TypeScript interface to `types/index.ts`

---

*Last updated: June 2026. Maintained by GLAdiator Esports Dev Team.*
