# Ari Jothiesh R — Cinematic 3D Interactive Portfolio

A production-ready, WebGL-powered interactive 3D portfolio built for **Ari Jothiesh R (AJ.R)**, a B.E. Computer Science and Engineering student focused on Artificial Intelligence, Data Science, Machine Learning, and Software Engineering.

## Key Features

- **Cinematic 3D Introduction**: Procedural Three.js metallic & glass identity badge with animated light sweep, depth particles, camera fly-in, Skip Intro button, session-once playback, and Replay Intro option.
- **Global 3D Neural Atmosphere**: Custom GLSL shader particles across three depth layers paired with connected neural-network nodes, adaptive DPR, and automatic pausing when tab-hidden.
- **Signature Dual-Theme Switch**: Interactive hanging pull-cord switch with spring-drag physics and radial illumination / dimming transitions, plus accessible sun/moon navigation toggle and `localStorage` persistence.
- **Hero with 3D Orbital Portrait, Spiral Flip Calendar & Flippable Badge**:
  - Real Three.js rotating orbital rings & floating tech labels surrounding Ari's portrait.
  - Physical 3D top-hinged spiral flip calendar cycling target roles every 4 seconds (pauses on hover/focus).
  - Clickable & keyboard-accessible 3D-tilting identity badge that flips to reveal core stack & links.
- **3D Certificate Exhibition**: Interactive Three.js circular gallery displaying all 9 privacy-safe certificates with drag/swipe inertia, category filtering, auto-rotate toggle, high-resolution zoom modal, and accessible grid fallback.
- **Technical Skills & Constellation**: Interactive skill constellation and 3D tilt cards clearly separating Core Skills, Project Technologies, and Completed Course Credentials.
- **My Journey & Experience**: Scroll-synchronised Time Machine with rotating 3D dial, experience cards, and verified chronological milestones (2023–2026).
- **Featured Projects, Dimensional Doors & Case Studies**:
  - 4 interactive hinged project category doors (`AI Engineering`, `Data Science`, `Software Development`, `Data Analytics`).
  - Mouse-responsive 3D floating device cards with multi-layer depth parallax.
  - Cursor-following project preview index with preloaded thumbnails.
  - Dedicated Case Study modal & deep-link routes (`/projects/:id`) featuring an animated workflow diagram and verified repository architecture notes.
  - Local browser JSON project editor & export workflow (`src/data/projects.ts`).
- **Dynamic GitHub Dashboard & Recruiter Quick View**: Live GitHub REST API integration with caching, fallback data, and a fast-loading printable Recruiter Quick View + downloadable privacy-safe PDF resume.

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, React Router
- **3D & Shaders**: Three.js, React Three Fiber, React Three Drei, custom GLSL shaders
- **Motion**: GSAP, Framer Motion, Lenis smooth scroll, CSS 3D transforms
- **Styling & Icons**: Tailwind CSS, centralised CSS design tokens (`src/styles/tokens.css`), Lucide React

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Centralised Content Editing

All portfolio content lives in `src/data/`:

- `src/data/profile.ts` — Personal info, tagline, bio, portrait paths, target roles
- `src/data/certificates.ts` — 9 certificate images + 3 text-based credentials
- `src/data/skills.ts` — Skill groups and constellation nodes
- `src/data/experience.ts` — Internships and chronological timeline milestones
- `src/data/projects.ts` — Doors, featured projects, workflows, and GitHub links
- `src/data/education.ts` — Academic degrees and scores
- `src/data/achievements.ts` — Research publication and innovation records

> **Note on browser-local edits**: Using "Edit local content" in the site saves changes only to browser `localStorage`. Export the JSON and update `src/data/projects.ts` for permanent repository updates.

## Deployment (Netlify / Vercel)

- **Netlify**: Connect the repository or drag the built `dist/` folder into Netlify Drop. `netlify.toml` and `public/_redirects` are preconfigured for SPA routing.
- **Vercel**: Import the repository in Vercel with framework preset **Vite**, build command `npm run build`, and output directory `dist`.
