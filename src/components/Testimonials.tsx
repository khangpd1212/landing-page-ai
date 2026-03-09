import { AnimatedSection } from './ui/AnimatedSection'
import { SectionWrapper } from './ui/SectionWrapper'
import { SectionHeader } from './ui/SectionHeader'
import { GlassCard } from './ui/GlassCard'

interface Testimonial {
  name: string
  role: string
  company: string
  quote: string
  initials: string
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Sarah Chen',
    role: 'Head of Data Science',
    company: 'Meridian Analytics',
    quote:
      'Synapse cut our model deployment time from 3 weeks to 4 hours. The pipeline builder alone is worth the entire subscription.',
    initials: 'SC',
  },
  {
    name: 'Marcus Webb',
    role: 'CTO',
    company: 'Fluxion Labs',
    quote:
      "We evaluated six AI platforms before choosing Synapse. Nothing comes close to the multi-model orchestration or the latency guarantees.",
    initials: 'MW',
  },
  {
    name: 'Priya Nair',
    role: 'ML Platform Lead',
    company: 'Apex Capital',
    quote:
      "The semantic memory layer completely transformed our customer support AI. Response quality improved 40% in the first week alone.",
    initials: 'PN',
  },
  {
    name: 'Jordan Reyes',
    role: 'Founder & CEO',
    company: 'NeuralStack',
    quote:
      "We went from proof-of-concept to production in 5 days. Synapse's RAG pipelines made what would've taken months completely trivial.",
    initials: 'JR',
  },
  {
    name: 'Aiko Tanaka',
    role: 'VP Engineering',
    company: 'Coherent Systems',
    quote:
      "Security compliance was our biggest blocker. Synapse's SOC 2 certification and VPC isolation gave our legal team confidence on day one.",
    initials: 'AT',
  },
  {
    name: 'Devon Blake',
    role: 'Senior Product Manager',
    company: 'Luminary SaaS',
    quote:
      "I'm not technical, but Synapse's natural language analytics lets me pull insights directly from our data warehouse. Genuinely magical.",
    initials: 'DB',
  },
]

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <GlassCard className="p-4 sm:p-6">
      <div className="flex flex-col justify-between min-h-full">
        <p className="text-[#e7eceb]/80 text-sm leading-relaxed mb-5">&ldquo;{t.quote}&rdquo;</p>

        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#78fcd6]/20 border border-[#78fcd6]/30 flex items-center justify-center text-[#78fcd6] text-xs font-bold shrink-0">
            {t.initials}
          </div>
          <div>
            <p className="text-[#e7eceb] text-sm font-semibold leading-tight">{t.name}</p>
            <p className="text-[#e7eceb]/40 text-xs mt-0.5">{t.company}</p>
          </div>
        </div>
      </div>
    </GlassCard>
  )
}

export default function Testimonials() {
  return (
    <SectionWrapper id="testimonials">
      <SectionHeader
        title="Loved by developers"
        description="Hear how developers ship products faster, collaborate seamlessly, and build with confidence using Synapse's powerful AI tools."
        descriptionMaxWidth="576px"
      />

      <AnimatedSection animation="fade-up" className="stagger-children grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-6 sm:pb-8 md:pb-14 max-w-[480px] sm:max-w-none mx-auto">
        {TESTIMONIALS.map((t) => (
          <TestimonialCard key={t.name} t={t} />
        ))}
      </AnimatedSection>
    </SectionWrapper>
  )
}
