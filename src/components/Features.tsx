import type { LucideIcon } from 'lucide-react'
import { Cpu, Zap, Shield, BarChart3, Network, Waves } from 'lucide-react'
import { siteConfig } from '@/config/site'
import { AnimatedSection } from './ui/AnimatedSection'
import { SectionWrapper } from './ui/SectionWrapper'
import { SectionHeader } from './ui/SectionHeader'
import { GlassCard } from './ui/GlassCard'
import { TealGlow } from './ui/TealGlow'

const ICON_MAP: Record<string, LucideIcon> = {
  Network,
  Zap,
  Cpu,
  BarChart3,
  Shield,
  Waves,
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: string
  title: string
  description: string
}) {
  const Icon = ICON_MAP[icon] ?? Cpu
  return (
    <GlassCard className="h-full">
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl z-0" aria-hidden />
      <div className="p-4 sm:p-6 flex flex-col gap-2 flex-1 relative z-10">
        <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/10 mb-2">
          <Icon className="w-4 h-4 text-accent" />
        </div>
        <p className="text-fg text-base font-normal leading-7">
          {title}
          <br />
          <span className="text-fg/50 text-sm">{description}</span>
        </p>
      </div>

      <div className="h-32 sm:h-40 flex items-end justify-center overflow-hidden px-4 sm:px-6 pb-4 sm:pb-6">
        <div className="w-full h-16 rounded-xl bg-white/[0.04] border border-white/10 flex items-center px-4 gap-3">
          <div className="w-2 h-2 rounded-full bg-accent opacity-70" />
          <div className="flex-1 h-1.5 rounded-full bg-white/10" />
          <div className="w-8 h-1.5 rounded-full bg-accent/40" />
        </div>
      </div>
    </GlassCard>
  )
}

export default function Features() {
  const { features } = siteConfig
  return (
    <SectionWrapper id="features" className="relative overflow-hidden">
      <TealGlow
        top="400px"
        width="w-[300px] sm:w-[400px] lg:w-[547px]"
        height="h-[600px] lg:h-[938px]"
        opacity={0.06}
        className="lg:left-[80px]"
      />

      <div className="py-6 sm:py-8 md:py-16 flex flex-col gap-4 sm:gap-6">
        <SectionHeader
          title={features.sectionTitle}
          description={features.sectionDescription}
          titleMaxWidth="655px"
          descriptionMaxWidth="600px"
        />

        <AnimatedSection animation="fade-up" className="stagger-children grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-[480px] sm:max-w-none mx-auto">
          {features.items.map((f) => (
            <FeatureCard key={f.title} icon={f.icon} title={f.title} description={f.description} />
          ))}
        </AnimatedSection>
      </div>
    </SectionWrapper>
  )
}
