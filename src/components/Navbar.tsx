import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { siteConfig } from '@/config/site'
import { AnimatedSection } from './ui/AnimatedSection'
import { Button } from './ui/Button'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { meta, nav } = siteConfig

  return (
    <AnimatedSection trigger="load" animation="fade-in" delay={0} className="w-full py-3 sm:py-4 px-4 sm:px-6" style={{ transitionDuration: '0.9s' }}>
      <div className="max-w-[1320px] mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4 sm:gap-6">
          <span className="text-fg text-lg sm:text-xl font-semibold">{meta.siteName}</span>
          <nav className="hidden md:flex items-center gap-1">
            {nav.links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-muted hover:text-fg px-4 py-2 rounded-full font-medium transition-colors text-sm min-h-[44px] flex items-center"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="hidden md:block">
          <Button href={nav.ctaHref ?? '/'} variant="primary" size="md" className="shadow-sm">
            {nav.ctaText}
          </Button>
        </div>

        <button
          className="md:hidden text-muted hover:text-fg p-2.5 -mr-2.5 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="border-t border-white/10 py-4 flex flex-col gap-1 px-2 sm:px-6 mt-2">
          {nav.links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-muted hover:text-fg hover:bg-white/5 text-sm font-medium py-3 px-4 rounded-xl transition-colors min-h-[44px] flex items-center"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <Button href={nav.ctaHref ?? '/'} variant="primary" size="lg" className="mt-3 w-full justify-center">
            {nav.ctaText}
          </Button>
        </div>
      </div>
    </AnimatedSection>
  )
}
