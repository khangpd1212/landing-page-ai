import type { LucideIcon } from 'lucide-react'
import { Cpu, Zap, Shield, BarChart3, Network, Waves } from 'lucide-react'
import { AnimatedSection } from './ui/AnimatedSection'

interface Feature {
  Icon: LucideIcon
  title: string
  description: string
}

const FEATURES: Feature[] = [
  {
    Icon: Network,
    title: 'Neural Pipeline Builder',
    description:
      'Compose AI workflows with drag-and-drop precision. Chain models, transformations, and data sources into production-grade pipelines.',
  },
  {
    Icon: Zap,
    title: 'Real-Time Inference',
    description:
      'Sub-100ms latency on every prediction. Intelligent load balancing and auto-scaling infrastructure.',
  },
  {
    Icon: Cpu,
    title: 'Multi-Model Orchestration',
    description:
      'Route requests across GPT-4o, Claude 3.5, Gemini Pro. Optimize for cost, speed, or accuracy.',
  },
  {
    Icon: BarChart3,
    title: 'Automated Analytics',
    description:
      'Turn raw data into executive-ready reports in seconds. Natural language queries, anomaly detection, and trend forecasting.',
  },
  {
    Icon: Shield,
    title: 'Enterprise Security',
    description:
      'SOC 2 Type II certified with end-to-end encryption. Role-based access, audit logs, and HIPAA/GDPR compliance built in.',
  },
  {
    Icon: Waves,
    title: 'Semantic Memory',
    description:
      'Context-aware AI that remembers. Vector storage, knowledge graphs, and RAG pipelines that make every interaction smarter.',
  },
]

function FeatureCard({ Icon, title, description }: Feature) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/20 flex flex-col relative h-full">
      <div
        className="absolute inset-0 rounded-2xl"
        style={{
          background: 'rgba(231, 236, 235, 0.05)',
          backdropFilter: 'blur(4px)',
          WebkitBackdropFilter: 'blur(4px)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl" />

      <div className="p-4 sm:p-6 flex flex-col gap-2 relative z-10 flex-1">
        <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/10 mb-2">
          <Icon className="w-4 h-4 text-[#78fcd6]" />
        </div>
        <p className="text-[#e7eceb] text-base font-normal leading-7">
          {title}
          <br />
          <span className="text-[#e7eceb]/50 text-sm">{description}</span>
        </p>
      </div>

      <div className="h-32 sm:h-40 relative z-10 flex items-end justify-center overflow-hidden px-4 sm:px-6 pb-4 sm:pb-6">
        <div className="w-full h-16 rounded-xl bg-white/[0.04] border border-white/10 flex items-center px-4 gap-3">
          <div className="w-2 h-2 rounded-full bg-[#78fcd6] opacity-70" />
          <div className="flex-1 h-1.5 rounded-full bg-white/10" />
          <div className="w-8 h-1.5 rounded-full bg-[#78fcd6]/40" />
        </div>
      </div>
    </div>
  )
}

export default function Features() {
  return (
    <section id="features" className="relative overflow-hidden px-4 sm:px-5 max-w-[1320px] mx-auto mt-6 sm:mt-8 md:mt-16">
      {/* Teal glow blur behind section — hidden on small screens for perf */}
      <div
        className="absolute hidden sm:block w-[300px] sm:w-[400px] lg:w-[547px] h-[600px] lg:h-[938px] top-[400px] left-1/2 lg:left-[80px] pointer-events-none -z-10"
        style={{
          background: 'rgba(120,252,214,0.06)',
          filter: 'blur(130px)',
          transform: 'translateX(-50%) rotate(-33.39deg)',
          transformOrigin: 'top left',
        }}
      />

      <div className="py-6 sm:py-8 md:py-16 flex flex-col gap-4 sm:gap-6">
        <AnimatedSection className="py-6 sm:py-8 md:py-14 flex flex-col items-center gap-3 sm:gap-4 text-center">
          <h2 className="w-full max-w-[655px] text-[#e7eceb] font-semibold leading-tight" style={{ fontSize: 'clamp(1.75rem, 1.25rem + 2.5vw, 3rem)' }}>
            Empower Your Workflow with AI
          </h2>
          <p className="w-full max-w-[600px] text-[#e7eceb]/60 font-medium leading-relaxed" style={{ fontSize: 'clamp(0.875rem, 0.8rem + 0.375vw, 1.125rem)' }}>
            Ask your AI Agent for real-time collaboration, seamless integrations,
            and actionable insights to streamline your operations.
          </p>
        </AnimatedSection>

        <AnimatedSection animation="fade-up" className="stagger-children grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-[480px] sm:max-w-none mx-auto">
          {FEATURES.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </AnimatedSection>
      </div>
    </section>
  )
}
