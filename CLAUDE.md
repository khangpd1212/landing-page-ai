# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server at http://localhost:5173
npm run build    # Production build → dist/
npm run preview  # Preview production build locally
```

No linter or test suite is configured.

## Architecture

Single-page marketing site for **Synapse AI** ("Intelligence That Scales With You"). All sections live in `src/components/`, composed in `src/App.tsx`.

**Lazy loading:** `Pricing`, `Testimonials`, `FAQ`, and `CTA` are `React.lazy`-loaded with a shared `<Suspense>` fallback. `Navbar`, `Hero`, and `Features` are eagerly imported.

**Path alias:** `@` maps to `src/` (configured in `vite.config.ts`).

**UI primitives:** `src/components/ui/Button.tsx` is the only shared primitive — a `forwardRef` button with `primary | secondary | ghost` variants and `sm | md | lg` sizes.

## Design System

- **Background:** `#0a0a0f` (body/page), `#0d0d16` (card interiors)
- **Accents:** blue-400/600, violet-400/600 (`brand.500 = #8b5cf6`), cyan-400
- **Gradient text:** `bg-gradient-to-r from-blue-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent`
- **Cards:** `bg-white/[0.04] backdrop-blur-md border border-white/10 rounded-2xl`
- **Primary CTA button:** `bg-gradient-to-r from-blue-600 to-violet-600 shadow-[0_0_40px_rgba(139,92,246,0.4)]`
- **Font:** Inter (sans), JetBrains Mono (mono) — loaded via CDN in `index.html`

## Custom CSS (`src/index.css`)

Custom animations and utilities that cannot be expressed in Tailwind alone:

| Class / keyframe | Purpose |
|---|---|
| `.blob`, `.blob-1/2/3` + `blob-drift` | Floating gradient orbs in Hero/CTA backgrounds |
| `.ticker-track` + `ticker-scroll` | Auto-scrolling testimonials (pauses on hover) |
| `.gradient-border` | Transparent border with gradient via `padding-box`/`border-box` trick |

`animate-fade-in` is a Tailwind custom animation defined in `tailwind.config.js`; triggered via `key` prop changes (e.g., pricing toggle).

All animations respect `prefers-reduced-motion`.
