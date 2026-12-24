# NEURAL//IDENTITY — Vedant Hanwate | VSH Digital Lab

A unified full-stack web application combining:
1. **`NEURAL//IDENTITY` (`/`)** — Experimental 2035 personal portfolio for **Vedant Hanwate** with interactive Three.js 3D Neural Core, skippable boot sequence, Technology Matrix, Project Laboratory, Development Log, Currently Exploring modules, Contact Terminal, `Ctrl+K` Command Palette, Live System HUD, optional Web Audio SFX, and hidden Easter eggs.
2. **`VSH` E-Commerce Store (`/store`)** — Futuristic hardware/lab storefront defaulting to **Light mode** (with Light/Dark toggle), custom **VSH** logo, customer registration (Name, Email, 10-digit Contact No., Address, SHA-1 password per spec), discount codes, shopping cart, and **Admin Control Panel** backed by **Node.js + Express + SQLite (`sql.js`)**.
3. **Technical Blogs (`/blogs`)** — 3 SEO-structured technical articles with bespoke SVG artwork and code snippets.

---

## Quick Start

> **Important:** Do **not** open `index.html` directly via `file://`. Vite/React apps with API routes must be served over HTTP.

### Option 1 — Run Production Build + SQLite API (Single Server)
```bash
npm install
npm run build
npm start
```
Then open:
- Portfolio: `http://localhost:3001`
- VSH Store: `http://localhost:3001/store`
- Technical Blogs: `http://localhost:3001/blogs`
- Health Check: `http://localhost:3001/api/health`

### Option 2 — Development Mode (Hot Reload + API)
```bash
npm run dev:full
```
Opens Vite dev server on `http://localhost:5173` (proxying `/api/*` to `http://localhost:3001`).

---

## Default Accounts & Demo Codes

| Role | Email | Password | Capabilities |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@gmail.com` | `Admin@123` | Add/delete categories, items & prices, item discounts, coupon codes, view orders & contact messages |
| **Customer** | Register in `/store` | Your choice | Browse, search, apply discounts, cart checkout (10-digit numeric contact enforced) |

> Override admin credentials in production with `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `TOKEN_SECRET` environment variables. For real production use, upgrade password hashing from SHA-1 to `scrypt`, `bcrypt`, or `Argon2id`.

**Seeded Coupon Codes:** `NEURAL10` (10% off above ₹2,000), `VSH20` (20% off above ₹10,000).

---

## Editing Your Portfolio Content

Update data directly without editing layout components:
- `src/data/profile.ts` — Name, academic details, social links, bio panels
- `src/data/skills.ts` — Technology Matrix nodes & connections (no arbitrary percentages)
- `src/data/projects.ts` — Project Lab entries, links, and status tags
- `src/data/experience.ts` — Timeline milestones & Currently Exploring modules
- `src/data/blogs.ts` — Technical blog articles

---

## Deployment

- **Render (Single Full-Stack Service):** Connect repository and use `render.yaml` (`npm install && npm run build`, start `npm start`).
- **Vercel (Frontend):** `vercel.json` is preconfigured for SPA routing; set `VITE_API_URL` to your deployed Node.js backend URL.
