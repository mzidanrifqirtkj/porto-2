# Portfolio Landing Page — Design Spec

Date: 2026-08-02
Status: Approved

## Purpose

Personal portfolio landing page for a fullstack/software developer. Single-page,
scroll-based site inspired by a minimal "tweet card" hero layout (dark, text-first,
low visual noise). Content available in Indonesian and English, sourced from the
owner's CV (to be supplied later).

## Tech Stack

- **Next.js 14 (App Router)** + **TypeScript**
- **Tailwind CSS** for styling
- **Framer Motion** for animation/transitions
- **next-intl** for i18n
- Deploy target: **Vercel**

## Routing & i18n

- Locale-prefixed routes: `/id` and `/en`
- Initial locale: detected from browser `Accept-Language`, falls back to `id`
- User can override via the language switcher; choice persists in a cookie
- All page copy (hero, about, skills, projects) lives in per-locale message
  files: `messages/en.json`, `messages/id.json` — no separate CMS/data layer,
  next-intl message files are the single source of content for this scope.

## Page Structure (single page per locale)

Sections in order, connected by smooth-scroll anchor navigation:

1. **Header** (fixed, blurs background on scroll)
   - Left: name/logo, minimal
   - Right: nav links (About, Skills, Projects) — smooth scroll to section
   - Right: social icons (LinkedIn, Github, Dribbble)
   - Right: language switcher

2. **Hero**
   - Circular avatar (placeholder until image supplied)
   - "Hi, I'm [Name]."
   - Role + short description
   - "Currently working on **[Project]**"
   - "Top Skills" — single line, dot-separated
   - Primary CTA: **"Say Hello"** → `mailto:` link, opens default email client directly
   - Secondary CTA: **Download CV** → serves `cv-en.pdf` or `cv-id.pdf` matching
     active locale

3. **About** — bio paragraph. Placeholder copy until CV content is supplied.

4. **Skills** — grouped by category (Frontend, Backend, Database, Tools/DevOps),
   rendered as minimal grid cards (no progress bars/meters).

5. **Projects** — minimal, text-first cards (no images for now): title, short
   description, tech tags, small icon links to live demo / Github repo when
   available.

6. **Footer** — copyright line + repeated social icons (LinkedIn, Github,
   Dribbble). No separate "Contact" section — replaced by the direct `mailto`
   CTA in the hero.

## Language Switcher

Small pill control in the header, e.g. `EN | ID`, with an animated sliding
indicator on toggle (not a popup/modal — stays consistent with the minimal
tweet-card aesthetic). Switching:
- Changes the active locale route (`/en` ↔ `/id`)
- Re-renders all page copy in the new language
- Changes which CV PDF the download button serves

## Content & Assets

- Hero avatar image: placeholder, to be supplied later
- Project images: none in this scope (text-first cards)
- CV PDFs: `public/cv/cv-en.pdf`, `public/cv/cv-id.pdf` — placeholders until
  supplied
- All bio/skills/projects copy: placeholder/dummy content until CV is supplied,
  structured so it's a drop-in text replacement later

## Visual Theme

Dark mode only. Dark background, gray/white text, minimal accent color. Focus
on typography and spacing, not color variety — matches the reference hero
image.

## Testing

- `next build` for typecheck/lint correctness
- Manual browser QA: smooth-scroll nav, language toggle (route + content +
  CV file switch), responsive layout on mobile, Framer Motion transitions
