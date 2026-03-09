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

- **Theme:** Dark, clean, minimal (Pointer AI–inspired). No gradients; solid colors only.
- **Background:** `#0f1211` (body), glass cards `rgba(231,236,235,0.05)` + `backdrop-filter: blur(4px)`.
- **Text:** `#e7eceb` headings/primary, `#e7eceb`/60 or /50 for descriptions/muted.
- **Accent:** Teal `#78fcd6` (focus ring, icons, highlights).
- **Cards:** `GlassCard` or `rounded-2xl border border-white/20`; optional outline for non-glass cards.
- **Primary CTA:** `bg-[#e7eceb] text-[#141a18]` (solid), hover `#d0d8d5`.
- **Font:** Inter (sans), JetBrains Mono (mono) — in `index.html`. Fluid typography via CSS vars `--text-xs`…`--text-5xl` and Tailwind `text-fluid-*` in `tailwind.config.js`.

## Custom CSS (`src/index.css`)

- **Fluid tokens:** `:root` defines `--text-xs`…`--text-5xl` and `--space-*` (clamp-based).
- **Animations:** `.anim-fade-up`, `.anim-fade-in`, `.anim-fade-left`, `.anim-fade-right`, `.anim-scale-in` + `.anim-visible`; `.stagger-children` for staggered reveal. All respect `prefers-reduced-motion`.
