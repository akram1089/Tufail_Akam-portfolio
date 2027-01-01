# Changelog

All notable changes to this portfolio are documented here. Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0] — 2027-01-01

### Added
- Synced profile to January 2027 bio: **Senior Backend & AI Engineer**, **TEKsystems (HSBC)**, **Assured Consulting Group**, closed **BayRock Labs (Cisco)** at Oct 2026, updated **FinInfocom** location to Hyderabad, and added **Pydantic**, **Agentic AI**, **Google Cloud**, **BigQuery**, **AI test automation**, and **automated root-cause analysis**.
- **Certified ClickHouse Developer** credential linked directly to the public Credly badge, plus `ClickHouse` under **Data & cloud** skills.
- **Open source** showcase featuring verified original repositories (**FreeUp**, **StreamLine**) with `SoftwareSourceCode` JSON-LD nodes.
- **Upstream contributions** ledger listing 9 verified merged PRs across `BerriAI/litellm`, `neuml/txtai`, `morluto/rea`, `cathrynlavery/diagram-design`, and `DuarteSantos8/openGym`.
- Discipline filter (`All`, `AI`, `Backend`, `Data`, `Full-stack`) and responsive HTML/flex **System flow** diagram in Projects.
- One-click **Copy** email button in Contact and **Back to top** link in Footer.
- Automated **GitHub Actions CI/CD** (`.github/workflows/ci-cd.yml`) running `lint`, `tsc --noEmit`, `build`, `verify`, Netlify API pre-flight check, and Netlify production deploy on Node 22.
- Automated **Release & GHCR Package** pipeline (`.github/workflows/release.yml`) with multi-stage `Dockerfile`, Nginx security/cache config, zipped `dist/` artifact, and SHA-256 checksums.

### Changed
- Polished the warm charcoal + amber design system with `--card-elev` elevation, subtle inner rim shadows, indexed monospace section eyebrows, balanced 2×2 Skills matrix, centered timeline spine & dots, expanded active dock label on desktop, and hover/focus dock tooltips.
- Updated `public/og.png` copy and moved constellation lines clear of text and URL.
- Rewrote `README.md` with architecture diagram, exact color tokens, CI/CD docs, and Docker self-hosting instructions; populated GitHub repository About metadata and topics.

### Fixed
- Eliminated mobile horizontal overflow caused by the fixed-width SVG diagram blowing out CSS grid tracks; added `min-w-0` / `break-words`, `overflow-x: clip`, and responsive Hero/Dock sizing for `<380px` phones.
- Replaced curved `border-l-2` corner tapers on rounded cards with crisp inner vertical accent bars.
- Fixed certification bullet dot alignment and `prefers-reduced-motion` theme-toggle redraw in `ParticleBackground`.

## [1.1.0] — 2026-11-09

### Added
- Generated `dist/_headers` directly from `vite.config.ts` (`src/seo.ts`) so security and cache headers apply on manual Netlify Drop deploys as well as Git builds.

## [1.0.0] — 2026-08-17

### Added
- Replaced client-side CRA portfolio with a prerendered React 18 + Vite 5 + Tailwind CSS 3 static site.
- Added self-hosted `Inter` variable font, JSON-LD graph, `robots.txt`, `sitemap.xml`, `site.webmanifest`, and `scripts/verify.mjs` quality gate.
