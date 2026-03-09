/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontSize: {
        'fluid-xs': 'var(--text-xs)',
        'fluid-sm': 'var(--text-sm)',
        'fluid-base': 'var(--text-base)',
        'fluid-lg': 'var(--text-lg)',
        'fluid-xl': 'var(--text-xl)',
        'fluid-2xl': 'var(--text-2xl)',
        'fluid-3xl': 'var(--text-3xl)',
        'fluid-4xl': 'var(--text-4xl)',
        'fluid-5xl': 'var(--text-5xl)',
      },
      colors: {
        surface: 'rgb(var(--color-bg) / <alpha-value>)',
        fg: 'rgb(var(--color-fg) / <alpha-value>)',
        accent: {
          DEFAULT: 'rgb(var(--color-accent) / <alpha-value>)',
          strong: 'rgb(var(--color-accent-strong) / <alpha-value>)',
          light: 'rgb(var(--color-accent-light) / <alpha-value>)',
        },
        'bg-invert': 'rgb(var(--color-bg-invert) / <alpha-value>)',
        'bg-invert-alt': 'rgb(var(--color-bg-invert-alt) / <alpha-value>)',
        muted: 'rgb(var(--color-muted) / <alpha-value>)',
        'btn-primary-hover': 'rgb(var(--color-btn-primary-hover) / <alpha-value>)',
        'btn-dark-hover': 'rgb(var(--color-btn-dark-hover) / <alpha-value>)',
        /* Pricing highlighted card */
        'pricing-card-bg': 'rgb(var(--color-pricing-card-highlight-bg) / <alpha-value>)',
        'pricing-card-fg': 'rgb(var(--color-pricing-card-highlight-fg) / <alpha-value>)',
        'pricing-badge-bg': 'rgb(var(--color-pricing-badge-bg) / <alpha-value>)',
        'pricing-badge-fg': 'rgb(var(--color-pricing-badge-fg) / <alpha-value>)',
        'pricing-cta-bg': 'rgb(var(--color-pricing-cta-bg) / <alpha-value>)',
        'pricing-cta-fg': 'rgb(var(--color-pricing-cta-fg) / <alpha-value>)',
        'pricing-cta-hover': 'rgb(var(--color-pricing-cta-hover) / <alpha-value>)',
      },
      fontFamily: {
        sans: 'var(--font-sans)',
        mono: 'var(--font-mono)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.25s ease-out forwards',
      },
    },
  },
  plugins: [],
}
