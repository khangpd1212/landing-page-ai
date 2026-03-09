# Synapse AI — Landing Page Template

A dark, minimal landing page template built with **React 18**, **Vite**, **TypeScript**, and **Tailwind CSS**. Designed for AI / SaaS products but easy to rebrand for anything.

## Quick Start

```bash
npm install
npm run dev        # → http://localhost:5173
npm run build      # Production build → dist/
npm run preview    # Preview the production build locally
```

Requires Node 18+.

## Customization

### Brand & Content

All copy lives in a single file: **`src/config/site.ts`**.

Open it and change the site name, headlines, feature cards, pricing plans, testimonials, FAQ items, footer links — everything. No need to touch components.

### Colors & Fonts

Theme colors and fonts are CSS custom properties in **`src/index.css`** (`:root` block). They use space-separated RGB values so Tailwind opacity modifiers work out of the box.

```css
:root {
  --color-bg:      15 18 17;     /* body background */
  --color-fg:      231 236 235;  /* primary text */
  --color-accent:  120 252 214;  /* teal accent */
  --color-muted:   136 136 136;  /* secondary text */
  --font-sans: 'Inter', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, monospace;
  /* ... more variables — see the file for the full list */
}
```

To change fonts, update `--font-sans` / `--font-mono` above **and** swap the Google Fonts `<link>` in `index.html`.

The Tailwind color tokens in `tailwind.config.js` reference these variables automatically — no changes needed there unless you add new semantic colors.

### Sections

Sections are composed in `src/App.tsx`. To remove a section, delete or comment out the corresponding line. To reorder, move lines around.

```tsx
<Navbar />
<Hero />
<Features />
<Pricing />       {/* lazy-loaded */}
<Testimonials />  {/* lazy-loaded */}
<FAQ />           {/* lazy-loaded */}
<CTA />           {/* lazy-loaded */}
<Footer />
```

To add a new section, create a component in `src/components/` and import it in `App.tsx`.

## Project Structure

```
src/
├── config/
│   └── site.ts              # All text content & config
├── components/
│   ├── ui/                   # Shared UI primitives
│   │   ├── AnimatedSection   # Scroll/load animations
│   │   ├── Button            # CTA button (primary/dark/ghost)
│   │   ├── GlassCard         # Glassmorphism card
│   │   ├── SectionHeader     # Section title + description
│   │   ├── SectionWrapper    # Max-width container
│   │   └── TealGlow          # Decorative blur background
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── Features.tsx
│   ├── Pricing.tsx
│   ├── Testimonials.tsx
│   ├── FAQ.tsx
│   ├── CTA.tsx
│   └── Footer.tsx
├── index.css                 # Theme variables, animations
├── App.tsx                   # Section composition
└── main.tsx                  # Entry point
```

## Deploy

Works with any static hosting. The build output is in `dist/`.

**Vercel** — framework preset "Vite", build command `npm run build`, output directory `dist`.

**Netlify** — build command `npm run build`, publish directory `dist`.

## Tech Stack

- [React 18](https://react.dev) + TypeScript
- [Vite 6](https://vite.dev)
- [Tailwind CSS 3](https://tailwindcss.com)
- [Lucide React](https://lucide.dev) (icons)

## License

MIT
