import { useState } from 'react'
import { Check } from 'lucide-react'
import { siteConfig } from '@/config/site'
import { AnimatedSection } from './ui/AnimatedSection'
import { SectionWrapper } from './ui/SectionWrapper'
import { SectionHeader } from './ui/SectionHeader'
import { Button } from './ui/Button'

export default function Pricing() {
  const [yearly, setYearly] = useState(true)
  const { pricing } = siteConfig
  const toggleLabels = pricing.toggleLabels ?? { annual: 'Annually', monthly: 'Monthly' }

  return (
    <SectionWrapper id="pricing">
      <SectionHeader
        title={pricing.sectionTitle}
        description={pricing.sectionDescription}
        descriptionMaxWidth="512px"
        className="[&_p]:text-fg/50 [&_p]:text-sm [&_p]:mt-2"
      />

      <div className="mb-4 flex justify-center">
        <div className="p-0.5 bg-white/10 rounded-lg flex items-center gap-1">
          <button
            onClick={() => setYearly(true)}
            className={`pl-3 pr-2 py-2 flex items-center gap-2 rounded-md text-sm font-medium transition-all min-h-[44px] ${
              yearly ? 'bg-white/20 text-fg shadow-sm' : 'text-muted'
            }`}
          >
            {toggleLabels.annual}
          </button>
          <button
            onClick={() => setYearly(false)}
            className={`px-3 py-2 flex items-center rounded-md text-sm font-medium transition-all min-h-[44px] ${
              !yearly ? 'bg-white/20 text-fg shadow-sm' : 'text-muted'
            }`}
          >
            {toggleLabels.monthly}
          </button>
        </div>
      </div>

      <AnimatedSection animation="fade-up" className="stagger-children flex flex-col md:flex-row gap-4 sm:gap-5 md:gap-6 max-w-[420px] sm:max-w-[480px] md:max-w-[1100px] mx-auto pb-6 sm:pb-8 md:pb-14">
        {pricing.plans.map((plan) => {
          const cs = pricing.cardStyle
          const hl = plan.highlighted

          const hlBg = cs?.highlightBg ?? `rgb(var(--color-pricing-card-highlight-bg))`
          const hlFg = cs?.highlightFg ?? `rgb(var(--color-pricing-card-highlight-fg))`
          const hlBadgeBg = cs?.badgeBg ?? `rgb(var(--color-pricing-badge-bg) / 0.12)`
          const hlBadgeFg = cs?.badgeFg ?? `rgb(var(--color-pricing-badge-fg))`
          const hlCtaBg = cs?.ctaBg ?? `rgb(var(--color-pricing-cta-bg))`
          const hlCtaFg = cs?.ctaFg ?? `rgb(var(--color-pricing-cta-fg))`
          const hlCtaHover = `rgb(var(--color-pricing-cta-hover))`
          const hlRadius = cs?.cardRadius ?? undefined

          return (
            <div
              key={plan.name}
              className={`md:flex-1 p-5 sm:p-6 overflow-hidden rounded-2xl flex flex-col gap-5 sm:gap-6 transition-all duration-300 ${
                hl ? 'md:scale-[1.02]' : 'bg-gradient-to-b from-white/5 to-transparent'
              }`}
              style={
                hl
                  ? {
                      backgroundColor: hlBg,
                      color: hlFg,
                      boxShadow: '0 4px 32px rgba(0,0,0,0.15)',
                      ...(hlRadius ? { borderRadius: hlRadius } : {}),
                    }
                  : { outline: '1px solid rgb(var(--color-fg) / 0.12)', outlineOffset: '-1px' }
              }
            >
              {/* Plan name + badge */}
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-8">
                  <div className="text-sm font-medium flex items-center gap-2" style={hl ? { color: hlFg } : undefined}>
                    {plan.name}
                    {plan.badge && (
                      <span
                        className="px-2.5 py-1 rounded-full text-xs font-medium"
                        style={
                          hl
                            ? { backgroundColor: hlBadgeBg, color: hlBadgeFg }
                            : { backgroundColor: 'rgba(0,0,0,0.1)' }
                        }
                      >
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  {/* Price */}
                  <div className="flex flex-col gap-1">
                    <div className="flex items-end gap-1.5">
                      <div
                        className="relative h-10 flex items-center text-3xl font-medium"
                        style={hl ? { color: hlFg } : undefined}
                      >
                        <span className="invisible">${yearly ? plan.yearly : plan.monthly}</span>
                        <span
                          className="absolute inset-0 flex items-center transition-all duration-500"
                          style={{
                            opacity: yearly ? 1 : 0,
                            transform: `scale(${yearly ? 1 : 0.8})`,
                            filter: `blur(${yearly ? 0 : 4}px)`,
                          }}
                        >
                          ${plan.yearly}
                        </span>
                        <span
                          className="absolute inset-0 flex items-center transition-all duration-500"
                          style={{
                            opacity: !yearly ? 1 : 0,
                            transform: `scale(${!yearly ? 1 : 0.8})`,
                            filter: `blur(${!yearly ? 0 : 4}px)`,
                          }}
                        >
                          ${plan.monthly}
                        </span>
                      </div>
                      <span
                        className={`text-sm mb-1 ${hl ? '' : 'text-fg/40'}`}
                        style={hl ? { color: hlFg, opacity: 0.7 } : undefined}
                      >
                        /month
                      </span>
                    </div>
                    <p
                      className={`text-sm font-medium ${hl ? '' : 'text-fg/40'}`}
                      style={hl ? { color: hlFg, opacity: 0.7 } : undefined}
                    >
                      {plan.description}
                    </p>
                  </div>
                </div>

                {/* CTA button — highlighted card gets inline-styled dark button */}
                {hl ? (
                  <button
                    type="button"
                    className="w-full rounded-full inline-flex items-center justify-center font-medium px-6 sm:px-8 py-3 text-sm sm:text-base min-h-[48px] transition-colors"
                    style={{ backgroundColor: hlCtaBg, color: hlCtaFg }}
                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = hlCtaHover }}
                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = hlCtaBg }}
                  >
                    {plan.cta}
                  </button>
                ) : (
                  <Button
                    variant={plan.name === 'Free' ? 'ghost' : 'primary'}
                    size="lg"
                    className="w-full"
                  >
                    {plan.cta}
                  </Button>
                )}
              </div>

              {/* Features list */}
              <div className="flex flex-col gap-4">
                <p
                  className={`text-sm font-medium ${hl ? '' : 'text-fg/50'}`}
                  style={hl ? { color: hlFg, opacity: 0.7 } : undefined}
                >
                  {plan.name === 'Free' ? 'Get Started today:' : 'Everything in Free +'}
                </p>
                <ul className="flex flex-col gap-3">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2">
                      <Check
                        className="w-4 h-4 shrink-0"
                        strokeWidth={2}
                        style={hl ? { color: hlFg } : { color: 'rgb(var(--color-fg) / 0.5)' }}
                      />
                      <span
                        className={`text-sm ${hl ? '' : 'text-fg/60'}`}
                        style={hl ? { color: hlFg } : undefined}
                      >
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )
        })}
      </AnimatedSection>
    </SectionWrapper>
  )
}
