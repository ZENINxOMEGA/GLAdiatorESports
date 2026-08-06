# GLAdiator Esports: Project Baseline

**Date:** July 13, 2026
**Status:** Architecture Frozen (Post-Ponytail Refactor)

This document serves as the absolute source of truth for the GLAdiator Esports Next.js application. All future feature development, AI generation, and code modifications **MUST** align with these architectural constraints.

---

## 1. Current Architecture
*   **Framework:** Next.js 14+ (App Router).
*   **Styling:** Tailwind CSS + Global CSS Variables (`globals.css`).
*   **Database & Auth:** Supabase.
*   **State Management:** React hooks (`useState`, `useRef`) for isolated client components; Server Components for data fetching.

## 2. Approved Folder Structure
```
app/
 ├── (admin)/          # Protected admin dashboard routes
 ├── (public)/         # Public-facing marketing routes
 ├── api/              # Serverless API routes (e.g., auth signout)
 ├── layout.tsx        # Global layout & fonts
 ├── error.tsx         # Global error boundary
 └── globals.css       # Design system tokens
components/
 ├── admin/            # Admin-specific UI (Forms, Headers)
 ├── animations/       # Framer Motion & OGL WebGL components
 ├── layout/           # Shared layout (Nav, Footer, SectionHeaders)
 ├── ui/               # Reusable UI primitives (Buttons, Cards, Modals)
 └── [feature]/        # Feature-specific client components (e.g., news/NewsClient)
lib/
 ├── supabase/         # Supabase client, server, and middleware configurations
 └── constants.ts      # Site-wide constants
types/
 └── index.ts          # Global TypeScript interfaces
```

## 3. Rendering Strategy
*   **Public Routes:** **Strictly React Server Components (RSC).** All data is fetched on the server using `supabase/server` with `revalidate: 60` (ISR) for high-performance static delivery.
*   **Admin Routes:** **Client Components.** The admin dashboard fetches data client-side and relies on local React state for instant optimistic UI updates during CRUD operations.
*   **Interactive UI:** Complex UI (modals, grids, animations) on public pages must be extracted into leaf Client Components (e.g., `NewsClient.tsx`) to maintain a pure Server Component page root.

## 4. Design System
*   **Aesthetics:** "Premium Cyber-Athletic." Dark mode only (`#050505` background), glassmorphism, glowing accents (cyan/purple/gold), and high-contrast typography.
*   **Typography:** Syne (Headings) + Inter (Body).
*   **CSS Constraints:** No generic Tailwind colors. Rely strictly on the predefined hex codes and `rgba` alpha layers for borders and backgrounds.

## 5. Animation System
*   **2D Interactions:** `framer-motion` (used in modals, staggered grids, and text splitters).
*   **3D / Backgrounds:** `ogl` WebGL (used in `SoftAurora`).
*   **Rule:** Animations must be hardware-accelerated. WebGL components must implement `useEffect` cleanup (e.g., `cancelAnimationFrame`, `loseContext()`) to prevent memory leaks.

## 6. Authentication & Database
*   **Provider:** Supabase Auth (Email/Password).
*   **Protection:** `middleware.ts` intercepts all requests to `/admin/*` and redirects unauthenticated users to `/login`.
*   **Database:** Supabase PostgreSQL. 
*   **Type Safety:** `types/index.ts` is the single source of truth for table schemas (Teams, Members, News, Events, Sponsors).

## 7. AI Rules & Coding Conventions
*   **Delete Before Adding:** Always remove dead code.
*   **Reuse Before Creating:** Do not create a new UI component if a `GlowCard`, `MagneticButton`, or `StaggeredGrid` can be reused.
*   **Platform over Abstraction:** Use standard Next.js App Router patterns over custom wrapper libraries.
*   **No Unnecessary State:** If data can be fetched via RSC, do not use `useEffect`.

## 8. Strictly Forbidden Changes (Without Explicit Approval)
1.  Migrating the Admin Dashboard to Server Components/Server Actions.
2.  Adding a global state management library (Redux, Zustand) — it is not needed.
3.  Changing the core database provider (Supabase) or email provider (EmailJS).
4.  Introducing a new styling framework (e.g., Styled Components, Emotion).
5.  Refactoring `middleware.ts` without deep verification of auth flow.

## 9. Known Technical Debt & Accepted Trade-offs
*   **Admin Dashboard Client Fetching:** The admin dashboard uses `useEffect` for data fetching. While not standard for modern App Router apps, this trade-off was explicitly accepted to preserve rapid optimistic UI updates without the boilerplate of Server Actions.
*   **Public Page Images:** The site uses native HTML `<img>` tags. This hurts LCP, but the transition to `next/image` is deferred until remote patterns are fully configured.
*   **EmailJS Client Keys:** The Contact form exposes the EmailJS public key. This is accepted for the current scale but should eventually be moved to a Server Action.

## 10. Future Roadmap
1.  **SEO Finalization:** Add `sitemap.ts`, `robots.txt`, and Open Graph images.
2.  **Core Web Vitals:** Refactor native `<img>` tags to `next/image` with Supabase storage remote patterns.
3.  **Observability:** Implement a production error tracking service (e.g., Sentry).
