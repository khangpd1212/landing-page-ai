import type { Testimonial } from '@/config/site'
import { siteConfig } from '@/config/site'
import { AnimatedSection } from './ui/AnimatedSection'
import { SectionWrapper } from './ui/SectionWrapper'
import { SectionHeader } from './ui/SectionHeader'
import { GlassCard } from './ui/GlassCard'

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <GlassCard className="p-4 sm:p-6">
      <div className="flex flex-col justify-between min-h-full">
        <p className="text-fg/80 text-sm leading-relaxed mb-5">&ldquo;{t.quote}&rdquo;</p>

        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center text-accent text-xs font-bold shrink-0">
            {t.initials}
          </div>
          <div>
            <p className="text-fg text-sm font-semibold leading-tight">{t.name}</p>
            <p className="text-fg/40 text-xs mt-0.5">{t.company}</p>
          </div>
        </div>
      </div>
    </GlassCard>
  )
}

export default function Testimonials() {
  const { testimonials } = siteConfig
  return (
    <SectionWrapper id="testimonials">
      <SectionHeader
        title={testimonials.sectionTitle}
        description={testimonials.sectionDescription}
        descriptionMaxWidth="576px"
      />

      <AnimatedSection animation="fade-up" className="stagger-children grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-6 sm:pb-8 md:pb-14 max-w-[480px] sm:max-w-none mx-auto">
        {testimonials.items.map((t) => (
          <TestimonialCard key={t.name} t={t} />
        ))}
      </AnimatedSection>
    </SectionWrapper>
  )
}
