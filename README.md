# Deepak Sahu — Portfolio

Personal portfolio of **Deepak Sahu** — Software Engineer at Blue Yonder (Java & Spring Boot
microservices, Docker/Kubernetes, full-stack web). Dark-mode-first single-page site with an
"ops console" identity: terminal-prompt hero, API-route section headers, particle constellation,
glassmorphism cards and scroll-driven motion.

**Futuristic interaction layer:** an animated aurora + blueprint-grid backdrop, a scroll-progress
beam, scrollspy nav with a downloadable résumé, pointer-reactive **3D tilt + spotlight** cards,
magnetic call-to-action buttons, a hero HUD impact strip and an RGB-split glitch on the name —
all gated behind `prefers-reduced-motion` and fine-pointer media queries.

**Stack:** React 18 · Vite · Tailwind CSS v4 · vanilla CSS design tokens — no UI kit, no tracker, no backend.

## Run it

```bash
npm install
npm run dev       # local dev server
npm run build     # production build → dist/
npm run preview   # serve the production build locally
```

## Deploy

The Vite config uses `base: './'`, so the same build works on both targets:

- **Vercel** — import the repo, framework preset *Vite*, build `npm run build`, output `dist`. Done.
- **GitHub Pages** — build, then publish `dist/` to the `gh-pages` branch
  (e.g. `npx gh-pages -d dist`), or use a Pages workflow. The canonical URL in
  `index.html` already points at `https://itsdee19.github.io/portfolio_site/`.

## How it was built — branch model

Developed phase-by-phase like a team project. Every feature branch was cut from `dev`,
developed independently, and merged back with a `--no-ff` merge commit; `dev` merged into
`main` once, as the production release.

| Branch | Scope |
| --- | --- |
| `feature/setup` | Vite + React + Tailwind scaffolding, design tokens, layout shell |
| `feature/hero` | Console hero, typewriter, particle field, splash, custom cursor |
| `feature/about` | Bio, avatar illustration, fun facts, highlight stats, reveal hook |
| `feature/skills` | Categorized skill tag cloud with hover micro-interactions |
| `feature/experience` | Animated vertical timeline of roles |
| `feature/projects` | Filterable project grid with hover-reveal details |
| `feature/education` | Degree card (NIT Rourkela) |
| `feature/contact` | POST /contact form (mailto-powered) + social links |
| `feature/animations` | Parallax, smooth scroll, glass polish, load cascade |
| `feature/responsive` | Mobile nav, breakpoints, touch behaviour |
| `feature/seo-performance` | Meta/OG/Twitter tags, favicon, robots.txt, a11y skip link |

## Structure

```
src/
  components/   Nav, Footer, Cursor, Splash, ParticleField, ScrollProgress, SectionHeading
  sections/     Hero, About, Skills, Experience, Projects, Education, Contact
  hooks/        useTypewriter, useReveal, useParallax, useTilt, useMagnetic, useScrollSpy
  data/         resume.js — single source of truth for all site content
  styles/       index.css — tokens + every section's styles, in build order
public/         Deepak-Sahu-Resume.pdf (linked from the nav + hero), favicon, robots.txt
```

All copy lives in `src/data/resume.js`; update the resume there and every section follows.
The interaction hooks are mounted once from `App.jsx` and operate on `[data-tilt]`,
`[data-magnetic]` and `[data-reveal]` attributes, so sections stay declarative.
Motion respects `prefers-reduced-motion` throughout.
