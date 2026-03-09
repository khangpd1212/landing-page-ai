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

Single-page marketing site for **Synapse AI** ("Intelligence That Scales With You"). All sections live in `src/components/`, composed in `src/App.tsx`. **Content** is centralized in `src/config/site.ts` — edit that file to rebrand and change copy.

- **Lazy loading:** `Pricing`, `Testimonials`, `FAQ`, and `CTA` are `React.lazy`-loaded with a shared `<Suspense>` fallback. `Navbar`, `Hero`, and `Features` are eagerly imported.
- **Path alias:** `@` maps to `src/` (configured in `vite.config.ts`).
- **Shared UI** (`src/components/ui/`):
  - **AnimatedSection** — scroll/load animations (fade-up, fade-in, scale-in, etc.) via Intersection Observer or delay.
  - **Button** — CTA with `variant`: `primary` | `dark` | `ghost`, `size`: `md` | `lg`; supports `href` (renders as `<a>`).
  - **GlassCard** — glassmorphism card (rgba background + blur, `rounded-2xl border border-white/20`).
  - **SectionHeader** — section title + description with fluid typography; props: `title`, `description`, `titleMaxWidth`, `descriptionMaxWidth`, `size` (sm | md | lg | xl).
  - **SectionWrapper** — section container: `max-w-[1320px] mx-auto px-4 sm:px-5 mt-6 sm:mt-8 md:mt-16`; optional `id`.
  - **TealGlow** — decorative teal blur background; props: `top`, `width`, `height`, `opacity`, `blur`.

## Design System

- **Theme:** Dark, clean, minimal (Pointer AI–inspired). No gradients; solid colors only. **Themeable:** colors and fonts are driven by CSS variables — change them in `src/index.css` (`:root`) and `tailwind.config.js` to rebrand (e.g. “Change colors/fonts in `src/index.css` and `tailwind.config.js`”).
- **Colors:** All semantic colors use CSS vars (`--color-bg`, `--color-fg`, `--color-accent`, etc.) and Tailwind theme tokens (`surface`, `fg`, `accent`, `muted`, `bg-invert`, `bg-invert-alt`, `btn-primary-hover`, `btn-dark-hover`). Defaults: background `#0f1211`, text `#e7eceb`, accent `#78fcd6`.
- **Cards:** `GlassCard` or `rounded-2xl border border-white/20`; optional outline. Glass uses `rgb(var(--color-fg) / 0.05)`.
- **Primary CTA:** `bg-fg text-bg-invert` (solid), hover `bg-btn-primary-hover`. **Font:** `--font-sans`, `--font-mono` in `:root` (default Inter, JetBrains Mono); load fonts in `index.html`. Fluid typography: `--text-xs`…`--text-5xl` and Tailwind `text-fluid-*`.

## Custom CSS (`src/index.css`)

- **Theme variables:** `:root` defines `--color-*` (space-separated RGB for alpha), `--font-sans`, `--font-mono`. Use these to re-theme without touching components.
- **Fluid tokens:** `--text-xs`…`--text-5xl` and `--space-*` (clamp-based).
- **Animations:** `.anim-fade-up`, `.anim-fade-in`, `.anim-fade-left`, `.anim-fade-right`, `.anim-scale-in` + `.anim-visible`; `.stagger-children` for staggered reveal. All respect `prefers-reduced-motion`.
