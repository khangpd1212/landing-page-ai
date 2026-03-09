import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { AnimatedSection } from './ui/AnimatedSection'

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Testimonials', href: '#testimonials' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <AnimatedSection trigger="load" animation="fade-in" delay={0} className="w-full py-3 sm:py-4 px-4 sm:px-6" style={{ transitionDuration: '0.9s' }}>
      <div className="max-w-[1320px] mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4 sm:gap-6">
          <span className="text-[#e7eceb] text-lg sm:text-xl font-semibold">Synapse</span>
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-[#888888] hover:text-[#e7eceb] px-4 py-2 rounded-full font-medium transition-colors text-sm min-h-[44px] flex items-center"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="hidden md:block">
          <a
            href="#"
            className="bg-[#e7eceb] text-[#141a18] px-6 py-2.5 rounded-full font-medium text-sm shadow-sm hover:bg-[#d0d8d5] transition-colors inline-flex items-center min-h-[44px]"
          >
            Try for Free
          </a>
        </div>

        <button
          className="md:hidden text-[#888888] hover:text-[#e7eceb] p-2.5 -mr-2.5 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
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
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-[#888888] hover:text-[#e7eceb] hover:bg-white/5 text-sm font-medium py-3 px-4 rounded-xl transition-colors min-h-[44px] flex items-center"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#"
            className="mt-3 bg-[#e7eceb] text-[#141a18] px-6 py-3 rounded-full font-medium text-sm text-center min-h-[48px] flex items-center justify-center"
          >
            Try for Free
          </a>
        </div>
      </div>
    </AnimatedSection>
  )
}
