# GLAdiator Esports Website

Official web application for **GLAdiator Esports**, the official esports club of GLA University. Built with Next.js 14+ App Router, Tailwind CSS, and Supabase.

---

## 🚀 Collaborator Quickstart Guide

### 1. Prerequisites
*   Node.js 18+ installed
*   Git installed
*   Access to the Supabase Project Dashboard (ask the project lead)

### 2. Initial Setup
```bash
# 1. Clone the repository
git clone <repo-url>
cd GLAdiatorESports

# 2. Install dependencies
npm install

# 3. Create your local environment file
cp .env.example .env.local
```

Fill in `.env.local` with the development keys provided by your team lead:
```env
NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-anon-key"
NEXT_PUBLIC_EMAILJS_SERVICE_ID="..."
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID="..."
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY="..."
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📐 Architecture & Contribution Guidelines

Before writing code, please read the mandatory project guidelines:

1. **[PROJECT_BASELINE.md](./PROJECT_BASELINE.md)** — Architectural source of truth (Server vs. Client components, design system, animation rules).
2. **[.agents/AGENTS.md](./.agents/AGENTS.md)** — Core engineering philosophy (*minimal architecture, delete before adding, avoid refactoring working code*).

### Git Workflow Rules
* **Never commit directly to `main`.**
* Create a feature branch for your task: `git checkout -b feature/your-feature-name` or `fix/issue-name`.
* Run `npm run build` locally before pushing to make sure there are no TypeScript or build errors.
* Open a Pull Request (PR) to `main` and request review from the team lead.

---

## 🛠️ Built With
* **Framework:** Next.js 14+ (App Router)
* **Database & Auth:** Supabase
* **Styling:** Tailwind CSS + Custom Dark Cyber-Athletic Tokens
* **Animations:** Framer Motion & OGL (WebGL)
* **Form Handling:** EmailJS
