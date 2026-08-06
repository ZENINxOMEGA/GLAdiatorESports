# [DEPRECATED] GLAdiator Esports: The Complete Project Blueprint

> **NOTE:** This document is deprecated. Please refer to `BRAIN.md` for the current, complete architectural source of truth for this project.

This document serves as the absolute source of truth for the **GLAdiator Esports Site** project. It contains the motivation, architectural decisions, complete folder structure, and a step-by-step guide. Any developer reading this document from top to bottom should be able to recreate the entire project from scratch.

---

## 1. Idea & Motivation

**The Idea**
GLAdiator Esports is the official collegiate esports club of GLA University. The platform serves two distinct purposes:
1.  **Public Portal**: A highly engaging, visually stunning landing page for students to learn about the club, view active rosters (teams), check upcoming tournament schedules, read news, view media galleries, and apply for trials.
2.  **Admin Dashboard**: A secure, authenticated portal for club leaders to manage rosters, post news, update event schedules, and manage sponsors.

**The Motivation & Design Philosophy**
Collegiate esports sites are often generic. The motivation here was to build something that feels genuinely *premium* and *gamer-centric*. 
-   **Aesthetic**: Cyberpunk, dark-mode-first. The background is a deep black (`#050505`), accented by neon Cyan (`#00e5ff`) and Purple (`#a855f7`).
-   **Interactivity**: Inspired by component libraries like `reactbits.dev` and `aceternity.com`, the site relies heavily on WebGL backgrounds (`SoftAurora`), HTML5 Canvas (`ParticleBackground`), and complex glassmorphism (`GlowCard`) to create a site that feels alive.

---

## 2. Tech Stack & Dependencies

To recreate this project, you need the following stack:

*   **Core**: Next.js 16.2.6 (App Router), React 19, TypeScript
*   **Styling**: Tailwind CSS v4
*   **Database & Auth**: Supabase (PostgreSQL)
*   **Emails**: EmailJS (`@emailjs/browser`)
*   **Animations**: 
    *   `framer-motion` (for standard React entry animations)
    *   `gsap` & `@gsap/react` (for complex timeline sequencing)
    *   `ogl` (A lightweight WebGL framework used for the Aurora background)

---

## 3. Comprehensive Folder Structure

Here is the exact blueprint of the repository:

```text
gladiator-esports/
├── .env.local                  # Supabase URLs, Anon Keys, and EmailJS keys
├── package.json                # Project dependencies and scripts
├── tailwind.config.ts          # Tailwind v4 configuration
├── postcss.config.mjs          # PostCSS config for Tailwind
├── tsconfig.json               # TypeScript strict configuration
│
├── app/                        # Next.js App Router (File-system routing)
│   ├── globals.css             # Global styles, CSS variables, body background gradients
│   ├── layout.tsx              # Root layout (Injects ParticleBackground, Navbar, Footer globally)
│   ├── page.tsx                # Homepage (Hero with SoftAurora, Club Stats, CTAs)
│   ├── about/page.tsx          # Club history and mission
│   ├── teams/page.tsx          # Active rosters mapped from Supabase
│   ├── events/page.tsx         # Tournament and scrim schedules
│   ├── news/page.tsx           # Blog and announcements
│   ├── gallery/page.tsx        # Photo and video grid
│   ├── sponsors/page.tsx       # Partner logos and links
│   ├── contact/page.tsx        # EmailJS-powered contact form
│   ├── login/page.tsx          # Supabase authentication login portal
│   └── admin/                  # Protected Dashboard
│       ├── layout.tsx          # Dashboard sidebar and auth-guard
│       ├── page.tsx            # Admin overview metrics
│       ├── teams/page.tsx      # CRUD interface for teams
│       ├── members/page.tsx    # CRUD interface for players
│       └── events/page.tsx     # CRUD interface for schedules
│
├── components/                 
│   └── ui/                     # All React components (To be separated into Layout/Effects/UI)
│       ├── Navbar.tsx          # Top navigation with glassmorphism blur
│       ├── Footer.tsx          # Site footer with social links
│       ├── SoftAurora.tsx      # WebGL 3D Perlin Noise shader background
│       ├── ParticleBackground.tsx # HTML5 Canvas interactive constellation effect
│       ├── ChromaGrid.tsx      # Glowing animated grid background
│       ├── GlowCard.tsx        # Card with mouse-tracking radial gradient border
│       ├── SplitText.tsx       # IntersectionObserver-based kinetic typography
│       ├── AnimatedCounter.tsx # Number counting animation
│       ├── Badge.tsx           # Reusable status pill
│       ├── Button.tsx          # Reusable styled buttons
│       ├── SectionHeader.tsx   # Reusable "Eyebrow + Heading" structure
│       └── FadeIn.tsx          # Framer Motion visibility wrapper
│
├── lib/                        
│   ├── supabase.ts             # Standard Supabase client
│   ├── supabase-server.ts      # Server-side Supabase client (for Next.js server components)
│   └── utils.ts                # Helper functions (e.g., tailwind class merging)
│
└── types/                      
    └── index.ts                # TypeScript interfaces for DB tables (Team, Member, Event, etc.)
```

---

## 4. Step-by-Step Guide to Recreate the Project

### Step 1: Initialization
1.  Initialize the project: `npx create-next-app@latest gladiator-esports`
    - Select TypeScript, ESLint, Tailwind CSS, App Router.
2.  Install dependencies:
    ```bash
    npm install @supabase/supabase-js framer-motion gsap @gsap/react ogl @emailjs/browser @vercel/analytics
    ```

### Step 2: Database Setup (Supabase)
Create a new Supabase project and execute SQL to create the following tables:
1.  `teams` (id, name, game, description, active)
2.  `members` (id, name, role, team_id, join_year, bio, photo_url)
3.  `events` (id, title, date, location, description, link)
4.  `news_posts` (id, title, date, content, author)
5.  `gallery_items` (id, title, type, url)
6.  `sponsors` (id, name, logo_url, tier)

Set your `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

### Step 3: Global Styling (`app/globals.css`)
Configure the dark mode aesthetic.
1.  Set the `body` background to `#050505`.
2.  Add a `body::before` pseudo-element with a `radial-gradient` to create ambient, static purple/cyan glows at the top edges of the screen. Ensure you use `will-change: transform` to hardware-accelerate this layer.
3.  Create global utility classes like `.glass-card` using `background: rgba(255,255,255,0.03)` and `backdrop-filter: blur(8px)`.

### Step 4: The ReactBits Visual Components
Create the highly interactive background components in `components/ui`:
1.  **ParticleBackground**: Create a `<canvas>` element in a `useEffect`. Spawn 28 objects with `x, y, vx, vy` velocities. On every requestAnimationFrame, draw lines between them if their squared distance is below a threshold. Render this at z-index 0.
2.  **SoftAurora**: Import `Renderer, Program, Mesh, Triangle` from `ogl`. Write a custom WebGL fragment shader using 3D Perlin Noise to generate aurora waves. Map the waves to your brand colors (`#00e5ff` and `#a855f7`). Use `IntersectionObserver` to pause the WebGL render loop when scrolled off-screen to save GPU power.
3.  **GlowCard**: A wrapper div that listens to `onMouseMove`. It calculates the mouse `X` and `Y` relative to the card bounds and updates an inner `div`'s background to a `radial-gradient` centered exactly on the cursor, creating a hovering spotlight effect on the card border.

### Step 5: Building the Layout
Update `app/layout.tsx`:
```tsx
export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#050505] text-white">
        <ParticleBackground /> {/* Persistent across all pages */}
        <div className="relative z-10">
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
```

### Step 6: Building the Homepage (`app/page.tsx`)
1.  **Hero Section**: Use `min-h-[95vh]`. Place `<SoftAurora />` as `absolute inset-0 z-0`.
2.  **Typography**: Use `<SplitText />` for the headline ("The esports arena for fiercer competitors") to animate each letter sequentially.
3.  **Stats Card**: Place a glassmorphism card (using the `backdrop-filter` utility) below the CTAs showcasing "Club At A Glance" (e.g., 3+ Active Teams, 6+ Tournaments).
4.  **Sections**: Below the hero, map out data fetched from Supabase for "Upcoming Events" and "Recent News".

### Step 7: The Admin Dashboard
1.  Protect the `/admin` route. In `app/admin/layout.tsx`, check for an active Supabase session. If none exists, redirect to `/login`.
2.  Build a sidebar navigation linking to `/admin/teams`, `/admin/events`, etc.
3.  In each admin page, create a standard CRUD interface:
    - A `fetch` call inside `useEffect` to populate a table.
    - A "Create" button opening a modal with a form.
    - Supabase `.insert()`, `.update()`, and `.delete()` calls attached to the form submissions.

### Step 8: Contact Form Integration
In `app/contact/page.tsx`, build a standard HTML form. Attach `emailjs.sendForm('SERVICE_ID', 'TEMPLATE_ID', formRef.current, 'PUBLIC_KEY')` to the `onSubmit` handler to route inquiries to the club's official email address without requiring a dedicated Node.js backend.

---

## 5. Deployment

1. Push the repository to GitHub.
2. Import the project into Vercel.
3. Add the Supabase and EmailJS Environment Variables in the Vercel dashboard.
4. Click Deploy. Next.js will automatically build the application, optimize the fonts/images, and deploy the serverless functions required for any server-side rendering.
