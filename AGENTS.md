# AGENTS.md

Project architecture guide for AI agents and developers.

## Project Overview

**INSIGHTS** — A single-page marketing website for a sports analytics and player management consultancy. Built with TanStack Start (React SSR) and deployed on Netlify.

## Directory Structure

```
├── public/
│   ├── favicon.ico
│   ├── logo.png          # INSIGHTS brand logo (1254x1254 square)
│   ├── hero-bg.png       # Hero section background (1280x668 landscape analytics dashboard)
│   ├── placeholder.png
│   └── __forms.html      # Static skeleton for Netlify Forms build-time detection
├── src/
│   ├── routes/
│   │   ├── __root.tsx    # Root layout: HTML shell, head metadata, Google Fonts (Inter)
│   │   └── index.tsx     # Single-page app: all sections in one file
│   ├── router.tsx        # TanStack Router setup
│   └── styles.css        # Global styles: Tailwind + custom CSS (grid-bg, service-card hover, form-input)
├── netlify.toml          # Build config: vite build, dist/client publish
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Architecture

This is a **single-page site** — all content lives in `src/routes/index.tsx` as self-contained React components:

- `Navbar` — sticky, blur backdrop, smooth-scroll navigation
- `HeroSection` — full-width hero with hero-bg.png image
- `AboutSection` — dark background, company description + stats
- `PerformanceSection` — radial gauge SVGs for pass accuracy / duel success / match rating
- `TalentSection` — talent scouting services with tag chips
- `MediaSection` — media production services
- `TeamSection` — dark background, team member cards
- `ContactSection` — Netlify Forms contact form with AJAX submission
- `Footer` — logo, nav links, social links

## Key Conventions

### Routing
File-based routing via TanStack Router. `src/routes/index.tsx` = `/`. Adding pages = new files in `src/routes/`.

### Styling
- Tailwind CSS v4 (imported via `@import "tailwindcss"` in styles.css)
- Custom utility classes: `.grid-bg` (dot grid pattern), `.service-card` (hover animation), `.section-line` (decorative line), `.form-input` (focus styles)
- Color palette: white (#ffffff) background, near-black (#0a0a0a) text, gray-50/gray-100 for card surfaces, pure black sections for About/Team

### Netlify Forms
- Static skeleton at `public/__forms.html` (required for SSR apps — Netlify build bot can't detect client-rendered forms)
- AJAX submission posts to `/__forms.html` (not `/` — SSR catch-all would intercept)
- Form name: `contact`

### TypeScript
- Strict mode, `@/` alias maps to `src/`
- No external state management — React `useState`/`useEffect` only

## Non-Obvious Decisions

- Hero image uses `object-top` to show the top of the analytics dashboard image
- Radial gauges are inline SVG (no library) for zero bundle overhead
- `new Date().getFullYear()` in Footer — acceptable since Footer renders client-side
- The `netlify-honeypot="bot-field"` attribute on the form provides spam protection
