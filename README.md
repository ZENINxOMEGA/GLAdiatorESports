# GLAdiator Esports Website

Official web application for **GLAdiator Esports**, the official esports club of GLA University. Built with Next.js 14+ App Router, Tailwind CSS, and Supabase.

---

## 🚀 Collaborator Quickstart Guide

### 1. Prerequisites

Before you begin, make sure you have the following installed on your machine:

| Tool | Minimum Version | How to Check | Download |
|---|---|---|---|
| **Node.js** | 18+ | `node -v` | [nodejs.org](https://nodejs.org/) |
| **npm** | 9+ (comes with Node) | `npm -v` | Included with Node.js |
| **Git** | Any recent version | `git --version` | [git-scm.com](https://git-scm.com/) |

You will also need:
- **Environment variables** — Ask the project lead (Aniket) for the `.env.local` values. You cannot run the project without them.
- **Admin panel access** — If you need admin access, ask the project lead to create your account in Supabase.

### 2. Clone & Install

```bash
# Clone the repository
git clone https://github.com/ZENINxOMEGA/GLAdiatorESports.git
cd GLAdiatorESports

# Install dependencies
npm install
```

### 3. Environment Setup

Copy the example environment file:

```bash
# On Mac/Linux
cp .env.example .env.local

# On Windows (Command Prompt)
copy .env.example .env.local

# On Windows (PowerShell)
Copy-Item .env.example .env.local
```

Then open `.env.local` and paste the actual keys provided by the project lead:

```env
NEXT_PUBLIC_SUPABASE_URL="https://xxxxx.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
NEXT_PUBLIC_EMAILJS_SERVICE_ID="service_xxxxx"
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID="template_xxxxx"
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY="your-public-key"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

> ⚠️ **NEVER commit `.env.local` to Git.** It is already in `.gitignore` and will be ignored automatically.

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The site should load with live data from Supabase.

### 5. Verify Everything Works

| Page | URL | What to check |
|---|---|---|
| Home | `localhost:3000` | Hero section loads, stats appear, events/news cards render |
| Teams | `localhost:3000/teams` | Team cards with game badges |
| Events | `localhost:3000/events` | Upcoming/past events split |
| News | `localhost:3000/news` | News grid with click-to-expand modal |
| Admin | `localhost:3000/admin` | Requires login (use your admin credentials) |

### 6. Before You Push Code

Always run a build check before pushing:

```bash
npm run build
```

If this passes with **0 errors**, your code is safe to push. If it fails, fix the errors before committing.

---

## 📐 Architecture & Contribution Guidelines

Before writing any code, **read these two files**:

1. **[PROJECT_BASELINE.md](./PROJECT_BASELINE.md)** — Architectural source of truth. Explains the rendering strategy (Server vs. Client Components), design system, animation rules, and things that must not be changed.
2. **[.agents/AGENTS.md](./.agents/AGENTS.md)** — Engineering philosophy. Every change must provide measurable value.

### Git Workflow

```
main (protected) ← Pull Requests only
  └── feature/your-feature-name (your working branch)
```

1. **Never commit directly to `main`.**
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Make your changes and test locally (`npm run dev` + `npm run build`).
4. Push your branch: `git push origin feature/your-feature-name`
5. Open a **Pull Request** to `main` and request review from the project lead.

---

## 🛠️ Built With

| Category | Technology |
|---|---|
| Framework | Next.js 14+ (App Router) |
| Database & Auth | Supabase (PostgreSQL + Auth) |
| Styling | Tailwind CSS + Custom CSS Tokens |
| Animations | Framer Motion & OGL (WebGL) |
| Contact Form | EmailJS |
| Analytics | Vercel Analytics |
| Deployment | Vercel |
