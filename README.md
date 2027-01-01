<div align="center">
  <a href="https://tufailakram-portfolio.netlify.app/">
    <img src="public/og.png" alt="Tufail Akram — Senior Backend & AI Engineer portfolio preview" width="100%" />
  </a>

  <h1>Tufail Akram — Portfolio</h1>

  <p>
    <strong>Prerendered single-page portfolio for a Senior Backend &amp; AI Engineer.</strong><br />
    React 18 · TypeScript · Vite 5 · Tailwind CSS 3 — compiled to static HTML with zero third-party runtime requests.
  </p>

  <p>
    <a href="https://github.com/akram1089/Tufail_Akam-portfolio/actions/workflows/ci-cd.yml">
      <img src="https://github.com/akram1089/Tufail_Akam-portfolio/actions/workflows/ci-cd.yml/badge.svg" alt="CI / CD status" />
    </a>
    <a href="https://github.com/akram1089/Tufail_Akam-portfolio/releases/latest">
      <img src="https://img.shields.io/github/v/release/akram1089/Tufail_Akam-portfolio?color=E0A03C&labelColor=121110" alt="Latest release" />
    </a>
    <a href="https://tufailakram-portfolio.netlify.app/">
      <img src="https://img.shields.io/badge/Live-tufailakram--portfolio.netlify.app-E0A03C?style=flat&labelColor=121110" alt="Live site" />
    </a>
    <img src="https://img.shields.io/badge/Node-22%20LTS-339933?style=flat&labelColor=121110" alt="Node 22" />
    <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat&labelColor=121110" alt="React 18" />
    <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat&labelColor=121110" alt="TypeScript 5" />
    <img src="https://img.shields.io/badge/Deployed%20on-Netlify-00C7B7?style=flat&labelColor=121110" alt="Deployed on Netlify" />
  </p>

  <p>
    <a href="https://tufailakram-portfolio.netlify.app/"><strong>Live Site</strong></a>
    &nbsp;·&nbsp;
    <a href="https://tufailakram-portfolio.netlify.app/resume"><strong>Résumé PDF</strong></a>
    &nbsp;·&nbsp;
    <a href="https://www.linkedin.com/in/tufail-akram"><strong>LinkedIn</strong></a>
    &nbsp;·&nbsp;
    <a href="https://github.com/akram1089"><strong>GitHub</strong></a>
  </p>
</div>

---

## Overview

Most React portfolios ship an empty `<div id="root"></div>` and rely on client-side JavaScript to render every word. This site compiles the exact React component tree through Vite's SSR bundler at build time, injects the rendered markup into `dist/index.html`, inlines the compiled CSS, generates SEO artifacts from a single source of truth, and gates every deploy with automated checks.

### Highlights

- **Full static HTML prerendering** — hero `<h1>`, all section `<h2>` headings, experience, projects, open-source repositories, merged PRs, and contact links exist in raw `dist/index.html` with JavaScript disabled.
- **Zero third-party runtime requests** — self-hosted `Inter` variable font (`48 kB`, preloaded) and bundled Lucide SVG icons; no external font CDNs, trackers, or hot-linked stock images.
- **Single-source-of-truth SEO & Schema.org** — changing `SITE.url` in `src/data/site.ts` updates canonical URL, Open Graph, Twitter cards, JSON-LD (`Person`, `WebSite`, `ProfilePage`, `CreativeWork`, `SoftwareSourceCode`), `robots.txt`, `sitemap.xml`, and `site.webmanifest`.
- **Deploy-proof headers** — `vite.config.ts` emits `dist/_headers` directly into the published folder so security and cache headers apply on both automated and manual Netlify deploys.
- **Accessible & responsive** — warm charcoal dark default + opt-in paper light theme (no-flash boot script), skip link, labeled landmarks, `tabular-nums` indices, `prefers-reduced-motion`, mobile-safe `overflow-x: clip`, and print styling.
- **Automated CI/CD & verification** — GitHub Actions runs `npm ci`, `lint`, `tsc --noEmit`, `build`, and `npm run verify` (70+ checks covering raw HTML, head tags, JSON-LD, assets, bundle weight, banned filler words, and accessibility basics) before deploying to Netlify production.

---

## Build & Deployment Pipeline

```mermaid
flowchart LR
  A["src/data/site.ts\nsrc/data/content.ts"] --> B["vite build\n(Client + SEO Plugin)"]
  B --> C["vite build --ssr\n(entry-server.tsx)"]
  C --> D["scripts/prerender.mjs\n(Inject HTML + Inline CSS)"]
  D --> E["scripts/verify.mjs\n(HTML, SEO, Assets, Copy)"]
  E --> F["GitHub Actions\nNetlify Production Deploy"]
```

1. **`vite build`** compiles the client bundle, injects `<head>` metadata via the `portfolio-seo` plugin in `vite.config.ts`, and emits `_headers`, `robots.txt`, `sitemap.xml`, and `site.webmanifest` into `dist/`.
2. **`vite build --ssr src/entry-server.tsx`** compiles the same React components for Node into `dist/server/`.
3. **`scripts/prerender.mjs`** calls `render()`, injects markup into `<!--app-html-->`, inlines the compiled stylesheet (eliminating render-blocking CSS), verifies an `<h1>` exists, and removes `dist/server/`.
4. **`src/main.tsx`** hydrates with `hydrateRoot` when `#root` already has prerendered nodes and falls back to `createRoot` during local `npm run dev`.
5. **`.github/workflows/ci-cd.yml`** verifies every PR and push to `main`, validates Netlify API access, and deploys `dist/` to production via `netlify-cli@27`.

---

## Portfolio Sections

| Section | Contents |
| --- | --- |
| **Hero** | Dual-ring portrait, live role badge (`Senior SWE · HSBC via TEKsystems`), headline, 8 stack chips (6 on narrow phones), CTAs, social links, and résumé download |
| **About** | Engineering summary, 5-stop career arc strip, location/experience facts, and 4 languages |
| **Skills** | Balanced 2×2 matrix (`Core backend`, `AI & agentic systems`, `Data & cloud`, `Delivery & full-stack`) — no invented percentage bars |
| **Experience** | 5-role timeline (`TEKsystems / HSBC`, `Assured Consulting Group`, `BayRock Labs / Cisco`, `FinInfocom`, `Kozy Kreative`), Education, and Certifications including the verified Credly link for **Certified ClickHouse Developer** |
| **Projects & Open Source** | Discipline filter (`All`, `AI`, `Backend`, `Data`, `Full-stack`), 6 enterprise/client case studies with a responsive System Flow diagram, 2 original public repositories (**FreeUp**, **StreamLine**), and 9 verified merged upstream PRs across 5 repositories |
| **Contact** | Direct `mailto:` link with one-click clipboard copy, phone, WhatsApp, location, social profiles, and résumé CTA |
| **Navigation** | Floating bottom dock with scroll-spy active label expansion (desktop), hover/focus tooltips, dark/light toggle, and CV link |

---

## Design System

**Warm charcoal and one amber.** Solid surfaces, hairline borders, and subtle specular top rims — no purple/blue gradients, glassmorphism, or neon glow.

| Token | Charcoal (default `:root`) | Paper (opt-in `.light`) |
| --- | --- | --- |
| `--page` | `#121110` | `#FAF8F4` |
| `--card` | `#1C1A18` | `#FFFFFF` |
| `--card-elev` | `#24211E` | `#F4F0E8` |
| `--line` | `#34302C` | `#E2DCD1` |
| `--ink` | `#EDEAE4` | `#1A1815` |
| `--muted` | `#A39E94` | `#665F54` |
| `--accent` | `#E0A03C` | `#9A6212` |

Light mode uses a darker amber (`#9A6212`) because `#E0A03C` lacks sufficient contrast on warm paper. Theme preference persists in `localStorage` and applies before first paint via an inline `<head>` script to avoid flashing.

---

## Project Structure

```text
.
├── .github/workflows/
│   ├── ci-cd.yml                 # Lint, type-check, build, verify, and Netlify deploy
│   └── release.yml               # Tagged GitHub Releases + GHCR Docker image publishing
├── deploy/
│   ├── nginx.conf                # Container web server (headers, cache rules, /resume)
│   └── security-headers.inc      # Shared security headers snippet (no inheritance drop)
├── CHANGELOG.md                  # Semantic version history
├── Dockerfile                    # Multi-stage Node 22 → Nginx 1.27 static container
├── netlify.toml                  # Build command (build + verify), publish dir, Node 22
├── public/                       # Fonts, avatar variants, og.png, icons, _redirects, PDF CV
├── scripts/
│   ├── make-images.py            # Generates avatar sizes, og.png, and apple-touch-icon.png
│   ├── prerender.mjs             # SSR HTML injection + stylesheet inlining
│   └── verify.mjs                # Automated raw HTML, SEO, JSON-LD, asset & copy gate
├── src/
│   ├── components/
│   │   ├── Dock.tsx              # Floating navigation + scroll-spy + theme toggle
│   │   ├── Footer.tsx            # Sitemap links, last-updated stamp, back-to-top
│   │   ├── ParticleBackground.tsx# Idle-scheduled, reduced-motion-safe subtle canvas
│   │   ├── Section.tsx           # Shared section container and indexed heading block
│   │   └── sections/             # Hero, About, Skills, Experience, Projects, Contact
│   ├── contexts/ThemeContext.tsx # Dark/light state synced with localStorage
│   ├── data/
│   │   ├── site.ts               # Identity, URLs, contact info, nav order, freshness dates
│   │   └── content.ts            # Bio, skills, roles, projects, open source, merged PRs
│   ├── seo.ts                    # <head>, JSON-LD graph, _headers, robots, sitemap, manifest
│   ├── entry-server.tsx          # SSR render entry point
│   ├── main.tsx                  # hydrateRoot / createRoot entry point
│   └── index.css                 # Self-hosted @font-face, theme tokens, motion rules
└── vite.config.ts                # portfolio-seo plugin + client/SSR build config
```

---

## Local Development

**Prerequisites:** Node.js `22+` (Python 3 + Pillow only if regenerating images with `npm run images`).

```bash
npm ci               # install locked dependencies
npm run dev          # start dev server at http://localhost:5173
npm run build        # client build → SSR build → prerender → dist/
npm run verify       # run automated checks against dist/ (non-zero on failure)
npm run preview      # serve built dist/ locally at http://localhost:4173
npm run lint         # ESLint across repository
npx tsc --noEmit     # TypeScript type-check
npm run images       # regenerate avatars, og.png, and apple-touch-icon.png
```

### Current Build Output

| Metric | Value |
| --- | --- |
| Prerendered HTML (`dist/index.html`) | `133.8 kB` |
| Inlined CSS | `28.4 kB` uncompressed (`~6.5 kB` gzip) |
| JavaScript bundle | `205.1 kB` uncompressed (`~63.3 kB` gzip) |
| Open Graph card (`public/og.png`) | `150 kB` (`1200×630`) |
| JSON-LD graph | 11 nodes (`Person`, `WebSite`, `ProfilePage`, `CreativeWork`, `SoftwareSourceCode`) |
| Automated checks (`npm run verify`) | `71 passed · 1 warning · 0 failures` *(JS > 200 kB uncompressed advisory)* |
| Third-party runtime requests | `0` |

> **Historical Lighthouse baseline (local mobile audit prior to the Jan 2027 update):** Performance `96–100` · Accessibility `100` · Best Practices `100` · SEO `100` (vs. `68 / 94 / 77 / 100` before prerendering).

---

## CI/CD & Deployment

Every pull request and push to `main` triggers **`.github/workflows/ci-cd.yml`**:

1. **`verify` job:** runs `npm ci`, `npm run lint`, `npx tsc --noEmit`, `npm run build`, and `npm run verify`, then uploads `dist/`.
2. **`deploy` job** (`main` pushes / manual dispatch only): validates access via the Netlify API (`401` / `403` / `404` diagnostics) and publishes `dist/` to production using `netlify-cli@27`.

### Required Repository Secrets

Under **GitHub → Settings → Secrets and variables → Actions**:

| Secret | Where to find it in Netlify |
| --- | --- |
| `NETLIFY_SITE_ID` | **Project configuration → General → Project details → Project ID** (36-char UUID) |
| `NETLIFY_AUTH_TOKEN` | **User settings → Applications → Personal access tokens** |

> Use **either** GitHub Actions deployment **or** Netlify's native Git repository linking — not both — to avoid duplicate production deploys.

### Releases & Container Image (GHCR)

Pushing a version tag (`v*`) triggers **`.github/workflows/release.yml`**, which:

1. Runs `lint`, `tsc --noEmit`, `build`, and `verify` on the tagged commit.
2. Attaches `tufailakram-portfolio-<tag>-dist.zip` and `SHA256SUMS.txt` to a **GitHub Release**.
3. Builds the multi-stage `Dockerfile` (`node:22-alpine` → `nginx:1.27-alpine` with matching security headers, cache rules, `/resume` & `/cv` redirects, and `/healthz`) and publishes it to **GitHub Container Registry (GHCR)**:

```bash
docker run --rm -p 8080:80 ghcr.io/akram1089/tufail_akam-portfolio:latest
```

Then open **http://localhost:8080**. See [`CHANGELOG.md`](CHANGELOG.md) for release notes.

### Switching to a Custom Domain

1. Update `SITE.url` in `src/data/site.ts`.
2. Set the custom domain as primary in Netlify with HTTPS enabled.
3. Uncomment the `301!` redirect in `public/_redirects` so the `.netlify.app` subdomain consolidates into the primary domain.
4. Push to `main` — canonical URLs, OG tags, JSON-LD, `robots.txt`, and `sitemap.xml` regenerate automatically.

---

## Author

**Tufail Akram** — Senior Backend & AI Engineer · Hyderabad, India  
[Portfolio](https://tufailakram-portfolio.netlify.app/) · [LinkedIn](https://www.linkedin.com/in/tufail-akram) · [GitHub](https://github.com/akram1089) · [X](https://x.com/tufailakram1089) · [tufailakram81@gmail.com](mailto:tufailakram81@gmail.com)

---

<sub>No open-source license file is included in this repository. Feel free to reference the build and architecture patterns; please do not reuse personal biography, images, or résumé content verbatim.</sub>
