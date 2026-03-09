import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { AnimatedSection } from './ui/AnimatedSection'

interface FAQEntry {
  q: string
  a: string
}

const FAQS: FAQEntry[] = [
  {
    q: 'What is Synapse and who is it for?',
    a: 'Synapse is an AI-powered automation platform designed for developers, teams, and organizations who want to accelerate their AI workflows. From individual developers to enterprise data teams, Synapse powers the AI layer across every industry.',
  },
  {
    q: 'How does multi-model orchestration work?',
    a: 'Synapse supports OpenAI (GPT-4o, GPT-4o-mini), Anthropic (Claude 3.5 Sonnet, Haiku), Google (Gemini 1.5 Pro, Flash), Mistral Large, Llama 3.1, and any model via custom REST endpoints. Requests are routed intelligently to optimize for cost, speed, or accuracy.',
  },
  {
    q: 'Can I deploy Synapse on my own infrastructure?',
    a: 'Yes. Enterprise plans include a fully self-hosted deployment option. Run Synapse entirely within your own VPC on AWS, GCP, or Azure using our Kubernetes manifests and Terraform modules.',
  },
  {
    q: "What's included in the free plan?",
    a: 'The free plan includes 5,000 API calls/month, 2 AI pipeline workflows, GPT-4o-mini access, 1 GB vector storage, and community support. Perfect for individual developers getting started.',
  },
  {
    q: 'How does the semantic memory and RAG system work?',
    a: "Connect any data source — PDFs, databases, APIs, websites — and Synapse automatically chunks, embeds, and indexes it into a managed vector store. Your pipelines retrieve semantically relevant context at inference time.",
  },
  {
    q: 'Is my data secure with Synapse?',
    a: 'Your prompts and data are never used to train external models. All data is encrypted in transit (TLS 1.3) and at rest (AES-256). Enterprise customers receive full VPC isolation. We are SOC 2 Type II certified, GDPR-compliant, and HIPAA-eligible.',
  },
]

interface FAQItemProps {
  faq: FAQEntry
  open: boolean
  onToggle: () => void
}

function FAQItem({ faq, open, onToggle }: FAQItemProps) {
  return (
    <div
      className="w-full overflow-hidden rounded-[10px] cursor-pointer transition-all duration-300"
      style={{
        background: 'rgba(231, 236, 235, 0.06)',
        boxShadow: '0px 2px 4px rgba(0,0,0,0.16)',
        outline: '1px solid rgba(255,255,255,0.1)',
        outlineOffset: '-1px',
      }}
      onClick={onToggle}
    >
      <div className="w-full px-4 sm:px-5 py-4 pr-3 sm:pr-4 flex justify-between items-center gap-3 sm:gap-5 text-left min-h-[52px]">
        <span className="flex-1 text-[#e7eceb] text-sm sm:text-base font-medium leading-6">{faq.q}</span>
        <ChevronDown
          className={`w-5 h-5 sm:w-6 sm:h-6 text-[#e7eceb]/50 transition-all duration-500 ease-out shrink-0 ${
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
          <p className="text-[#e7eceb]/60 text-xs sm:text-sm font-normal leading-relaxed sm:leading-6">{faq.a}</p>
        </div>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openItems, setOpenItems] = useState<Set<number>>(new Set([0]))

  const toggle = (i: number) => {
    setOpenItems((prev) => {
      const next = new Set(prev)
      next.has(i) ? next.delete(i) : next.add(i)
      return next
    })
  }

  return (
    <section id="faq" className="w-full px-4 sm:px-5 max-w-[1320px] mx-auto mt-6 sm:mt-8 md:mt-16 relative z-10 overflow-hidden">
      {/* Teal glow — hidden on small screens for perf */}
      <div
        className="absolute hidden sm:block w-[300px] h-[500px] top-[150px] left-1/2 pointer-events-none -z-10"
        style={{
          background: 'rgba(120,252,214,0.07)',
          filter: 'blur(100px)',
          transform: 'translateX(-50%) rotate(-33.39deg)',
        }}
      />

      <AnimatedSection className="py-6 sm:py-8 md:py-14 flex flex-col items-center gap-3 sm:gap-4 text-center">
        <h2 className="w-full max-w-[435px] text-[#e7eceb] font-semibold leading-tight" style={{ fontSize: 'clamp(1.75rem, 1.25rem + 2.5vw, 2.5rem)' }}>
          Frequently Asked Questions
        </h2>
        <p className="text-[#e7eceb]/60 text-sm font-medium max-w-md px-2">
          Everything you need to know about Synapse and how it can transform your development workflow
        </p>
      </AnimatedSection>

      <AnimatedSection animation="fade-up" className="stagger-children w-full max-w-[600px] mx-auto flex flex-col gap-3 sm:gap-4 pb-8 sm:pb-10 md:pb-14">
        {FAQS.map((faq, i) => (
          <FAQItem key={faq.q} faq={faq} open={openItems.has(i)} onToggle={() => toggle(i)} />
        ))}
      </AnimatedSection>
    </section>
  )
}
