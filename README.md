# Encode Campus — website

Marketing website for **Encode Campus**, the Education Operating & Governance Platform.
A static React site hosted on **Cloudflare Pages**, with form handling in **Pages Functions**
and lead storage in **Cloudflare D1**. No Django, no MySQL, no servers to run.

| Layer | Tech |
|---|---|
| UI | React 18 · React Router 6 · Vite 5 · plain CSS (design tokens) · no UI/chart libraries |
| Rendering | Build-time prerender of every route to static HTML, then client hydration |
| Forms | Cloudflare Pages Functions (`functions/api/*`) · D1 (SQLite) · Resend email · Turnstile (optional) |
| Hosting | Cloudflare Pages — `https://encodecampus.encodestudio.in` |

## How it works

```
npm run build
  ├─ vite build               → dist/ (hashed JS/CSS/fonts + HTML template)
  ├─ vite build --ssr         → dist-server/entry-server.js
  └─ scripts/prerender.mjs    → dist/<route>.html for all 43 routes, 404.html, sitemap.xml, robots.txt
```

Visitors get real HTML for every URL (fast first paint, good SEO); React then hydrates it.
The Book-a-demo / Contact / Newsletter forms `POST` to `/api/*`, handled by the Functions in
`functions/api/`, which validate → store the lead in D1 → email you + send the customer an
acknowledgement.

## Project layout

```
src/
  routes.jsx            route table: path, <title>, description, JSON-LD (single source of truth)
  App.jsx               shell + routing
  entry-client.jsx      hydrates (or renders, in dev)
  entry-server.jsx      used at build time for prerendering
  data/                 site copy: modules, solutions, pricing, FAQs, articles, mock-up data
  components/           ui primitives, charts (SVG), product mock-ups, page sections, forms
  pages/                one file per page
  styles/               base (tokens) · chrome · mocks · sections · pages
  lib/                  pricing model (+tests), hooks, SEO helpers, form client
server/                 form pipeline shared by the Functions: validate · emails · db · handler (+tests)
functions/api/          Cloudflare Pages Functions: demo, contact, newsletter, health
migrations/             D1 schema
scripts/prerender.mjs   static site generation
public/                 favicon, brand images, _headers (security + caching), manifest, OG image
docs/DEPLOY.md          Cloudflare setup, step by step
```

## Develop

Requires Node 20+.

```bash
npm install
npm run dev            # UI with hot reload → http://localhost:5173
npm test               # 31 unit tests (validation, emails, form pipeline, pricing)
```

To exercise the forms locally, run the real Pages runtime (static files + Functions + a local D1):

```bash
cp .dev.vars.example .dev.vars     # local settings; EMAIL_DRY_RUN=true logs emails instead of sending
npm run db:migrate:local           # create the local D1 tables
npm run build
npm run cf:dev                     # → http://localhost:8788  (GET /api/health shows what is configured)
```

Inspect local leads with `npm run db:query:local -- "SELECT * FROM demo_requests"`.

> Want hot reload **and** a working API? Run `npm run dev` in one terminal and
> `npm run cf:dev:proxy` in another, then use http://localhost:8788.

## Deploy

See **[docs/DEPLOY.md](docs/DEPLOY.md)** — create the D1 database, connect the repo to Cloudflare
Pages, add the secrets, attach `encodecampus.encodestudio.in`, verify.

## Content & design notes

- **Brand**: logo lockup in `public/brand/` (colour + reversed white), favicon unchanged.
- **Palette / type**: Encode Navy `#0B1736`, Encode Blue `#2563EB`, a cyan accent taken from the
  logo mark, Inter (self-hosted). The halftone dot field in the hero and dark sections echoes the logo.
- **Product visuals** are built in HTML/CSS/SVG, not screenshots, and every one is labelled
  "Illustrative data".
- **Prices** live in `src/lib/pricing.js` (with tests) and `src/data/pricing.js`.
- Public contact addresses are intentionally not published on the site; leads go through the forms.
  Add a public address in `src/pages/Contact.jsx` if you want one.
- `src/pages/Legal.jsx` contains plain-language privacy and terms drafts describing what this
  site actually collects — have them reviewed before relying on them.
