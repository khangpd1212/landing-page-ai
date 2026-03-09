import { useState } from 'react'
import { Check } from 'lucide-react'
import { AnimatedSection } from './ui/AnimatedSection'

interface Plan {
  name: string
  monthly: number
  yearly: number
  description: string
  features: string[]
  cta: string
  highlighted: boolean
  badge?: string
}

const PLANS: Plan[] = [
  {
    name: 'Free',
    monthly: 0,
    yearly: 0,
    description: 'Perfect for individuals starting their journey.',
    features: [
      '5,000 API calls / month',
      '2 AI pipeline workflows',
      'GPT-4o-mini access',
      '1 GB vector storage',
      'Community support',
    ],
    cta: 'Get Started',
    highlighted: false,
  },
  {
    name: 'Pro',
    monthly: 20,
    yearly: 16,
    description: 'Ideal for professionals.',
    features: [
      '500,000 API calls / month',
      'Unlimited workflows',
      'All frontier models',
      '50 GB vector storage',
      'Priority support — 4 hr SLA',
      'Advanced analytics + RAG pipelines',
      'Custom model fine-tuning',
    ],
    cta: 'Join now',
    highlighted: true,
    badge: 'Popular',
  },
  {
    name: 'Ultra',
    monthly: 200,
    yearly: 160,
    description: 'Tailored solutions for teams.',
    features: [
      'Unlimited API calls',
      'Dedicated GPU infrastructure',
      'On-premise deployment option',
      'Unlimited vector storage',
      '24/7 dedicated support',
    ],
    cta: 'Talk to Sales',
    highlighted: false,
  },
]

export default function Pricing() {
  const [yearly, setYearly] = useState(true)

  return (
    <section id="pricing" className="w-full px-4 sm:px-5 max-w-[1320px] mx-auto mt-6 sm:mt-8 md:mt-16">
      <AnimatedSection className="flex flex-col items-center gap-2 py-6 sm:py-8 md:py-14">
        <h2 className="text-center text-[#e7eceb] font-semibold leading-tight" style={{ fontSize: 'clamp(1.75rem, 1.25rem + 2.5vw, 3rem)' }}>
          Pricing built for every developer
        </h2>
        <p className="text-center text-[#e7eceb]/50 text-sm font-medium mt-2 max-w-lg px-2">
          Choose a plan that fits your coding workflow, from individuals starting out to
          growing professionals and large organizations.
        </p>

        <div className="mt-4 p-0.5 bg-white/10 rounded-lg flex items-center gap-1">
          <button
            onClick={() => setYearly(true)}
            className={`pl-3 pr-2 py-2 flex items-center gap-2 rounded-md text-sm font-medium transition-all min-h-[44px] ${
              yearly ? 'bg-white/20 text-[#e7eceb] shadow-sm' : 'text-[#888888]'
            }`}
          >
            Annually
          </button>
          <button
            onClick={() => setYearly(false)}
            className={`px-3 py-2 flex items-center rounded-md text-sm font-medium transition-all min-h-[44px] ${
              !yearly ? 'bg-white/20 text-[#e7eceb] shadow-sm' : 'text-[#888888]'
            }`}
          >
            Monthly
          </button>
        </div>
      </AnimatedSection>

      <AnimatedSection animation="fade-up" className="stagger-children flex flex-col md:flex-row gap-4 sm:gap-5 md:gap-6 max-w-[420px] sm:max-w-[480px] md:max-w-[1100px] mx-auto pb-6 sm:pb-8 md:pb-14">
        {PLANS.map((plan) => (
          <div
            key={plan.name}
            className={`md:flex-1 p-4 sm:p-5 overflow-hidden rounded-xl flex flex-col gap-5 sm:gap-6 ${
              plan.highlighted
                ? 'bg-[#78fcd6]'
                : 'bg-gradient-to-b from-white/5 to-transparent'
            }`}
            style={
              plan.highlighted
                ? {}
                : { outline: '1px solid rgba(255,255,255,0.12)', outlineOffset: '-1px' }
            }
          >
            {/* Plan name + price */}
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-8">
                <div className={`text-sm font-medium flex items-center gap-2 ${plan.highlighted ? 'text-[#0d0f0e]' : 'text-[#e7eceb]'}`}>
                  {plan.name}
                  {plan.badge && (
                    <span className="px-2 py-0.5 rounded-full bg-black/10 text-xs">
                      {plan.badge}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1">
                  <div className="flex items-end gap-1.5">
                    <div className={`relative h-10 flex items-center text-3xl font-medium ${plan.highlighted ? 'text-[#0d0f0e]' : 'text-[#e7eceb]'}`}>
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
                    <span className={`text-sm mb-1 ${plan.highlighted ? 'text-[#0d0f0e]/70' : 'text-[#e7eceb]/40'}`}>/month</span>
                  </div>
                  <p className={`text-sm font-medium ${plan.highlighted ? 'text-[#0d0f0e]/70' : 'text-[#e7eceb]/40'}`}>
                    {plan.description}
                  </p>
                </div>
              </div>

              <button
                className={`w-full px-5 py-3 rounded-full text-sm font-medium transition-all min-h-[48px] ${
                  plan.highlighted
                    ? 'bg-[#0d0f0e] text-[#78fcd6] hover:bg-[#1a2620]'
                    : plan.name === 'Free'
                    ? 'bg-[#e7eceb]/20 text-[#e7eceb] hover:bg-[#e7eceb]/30'
                    : 'bg-[#e7eceb] text-[#0d0f0e] hover:bg-[#d0d8d5]'
                }`}
              >
                {plan.cta}
              </button>
            </div>

            {/* Features list */}
            <div className="flex flex-col gap-4">
              <p className={`text-sm font-medium ${plan.highlighted ? 'text-[#0d0f0e]/70' : 'text-[#e7eceb]/50'}`}>
                {plan.name === 'Free' ? 'Get Started today:' : 'Everything in Free +'}
              </p>
              <ul className="flex flex-col gap-3">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2">
                    <Check
                      className={`w-4 h-4 shrink-0 ${plan.highlighted ? 'text-[#0d0f0e]' : 'text-[#e7eceb]/50'}`}
                      strokeWidth={2}
                    />
                    <span className={`text-sm ${plan.highlighted ? 'text-[#0d0f0e]' : 'text-[#e7eceb]/60'}`}>
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </AnimatedSection>
    </section>
  )
}
