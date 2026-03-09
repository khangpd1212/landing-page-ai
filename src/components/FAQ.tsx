import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import type { FAQItem as FAQItemType } from '@/config/site'
import { siteConfig } from '@/config/site'
import { AnimatedSection } from './ui/AnimatedSection'
import { SectionWrapper } from './ui/SectionWrapper'
import { SectionHeader } from './ui/SectionHeader'
import { TealGlow } from './ui/TealGlow'

interface FAQItemProps {
  faq: FAQItemType
  open: boolean
  onToggle: () => void
}

function FAQItem({ faq, open, onToggle }: FAQItemProps) {
  return (
    <div
      role="button"
      tabIndex={0}
      className="w-full overflow-hidden rounded-[10px] cursor-pointer transition-all duration-300"
      style={{
        background: 'rgb(var(--color-fg) / 0.06)',
        boxShadow: '0px 2px 4px rgba(0,0,0,0.16)',
        outline: '1px solid rgba(255,255,255,0.1)',
        outlineOffset: '-1px',
      }}
      onClick={onToggle}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onToggle()}
    >
      <div className="w-full px-4 sm:px-5 py-4 pr-3 sm:pr-4 flex justify-between items-center gap-3 sm:gap-5 text-left min-h-[52px]">
        <span className="flex-1 text-fg text-sm sm:text-base font-medium leading-6">{faq.q}</span>
        <ChevronDown
          className={`w-5 h-5 sm:w-6 sm:h-6 text-fg/50 transition-all duration-500 ease-out shrink-0 ${
            open ? 'rotate-180 scale-110' : 'rotate-0 scale-100'
          }`}
        />
      </div>
      <div
        className={`overflow-hidden transition-all duration-500 ease-out ${
          open ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className={`px-4 sm:px-5 transition-all duration-500 ${open ? 'pb-4 pt-1 sm:pb-[18px] sm:pt-2' : 'pb-0 pt-0'}`}>
          <p className="text-fg/60 text-xs sm:text-sm font-normal leading-relaxed sm:leading-6">{faq.a}</p>
        </div>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openItems, setOpenItems] = useState<Set<number>>(new Set([0]))
  const { faq } = siteConfig

  const toggle = (i: number) => {
    setOpenItems((prev) => {
      const next = new Set(prev)
      next.has(i) ? next.delete(i) : next.add(i)
      return next
    })
  }

  return (
    <SectionWrapper id="faq" className="relative z-10 overflow-hidden">
      <TealGlow top="150px" height="h-[500px]" opacity={0.07} />

      <SectionHeader
        title={faq.sectionTitle}
        description={faq.sectionDescription}
        titleMaxWidth="435px"
        descriptionMaxWidth="448px"
        size="sm"
      />

      <AnimatedSection animation="fade-up" className="stagger-children w-full max-w-[600px] mx-auto flex flex-col gap-3 sm:gap-4 pb-8 sm:pb-10 md:pb-14">
        {faq.items.map((item, i) => (
          <FAQItem key={item.q} faq={item} open={openItems.has(i)} onToggle={() => toggle(i)} />
        ))}
      </AnimatedSection>
    </SectionWrapper>
  )
}
