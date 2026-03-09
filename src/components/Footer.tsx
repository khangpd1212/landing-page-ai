import { Twitter, Github, Linkedin } from 'lucide-react'
import { AnimatedSection } from './ui/AnimatedSection'
import { SectionWrapper } from './ui/SectionWrapper'

const LINKS: Record<string, string[]> = {
  Product: ['Features', 'Pricing', 'Integrations', 'Real-time Inference', 'Multi-Agent'],
  Company: ['About us', 'Our team', 'Careers', 'Brand', 'Contact'],
  Resources: ['Terms of use', 'API Reference', 'Documentation', 'Community', 'Support'],
}

export default function Footer() {
  return (
    <SectionWrapper className="mt-0">
      <AnimatedSection animation="fade-up" className="flex flex-col items-center sm:items-center md:flex-row md:items-start md:justify-between gap-8 md:gap-0 py-8 sm:py-10 md:py-[70px]">
      {/* Left: logo, tagline, socials */}
      <div className="flex flex-col items-center sm:items-center md:items-start gap-6 sm:gap-8 p-2 sm:p-4 md:p-8 text-center md:text-left">
        <span className="text-[#e7eceb] text-lg sm:text-xl font-semibold">Synapse</span>
        <p className="text-[#e7eceb]/70 text-sm font-medium leading-[18px]">
          Intelligence that scales with you
        </p>
        <div className="flex items-center gap-1">
          <a href="/" aria-label="Twitter" className="w-10 h-10 flex items-center justify-center text-[#e7eceb]/40 hover:text-[#e7eceb] transition-colors rounded-lg hover:bg-white/5">
            <Twitter className="w-4 h-4" />
          </a>
          <a href="/" aria-label="GitHub" className="w-10 h-10 flex items-center justify-center text-[#e7eceb]/40 hover:text-[#e7eceb] transition-colors rounded-lg hover:bg-white/5">
            <Github className="w-4 h-4" />
          </a>
          <a href="/" aria-label="LinkedIn" className="w-10 h-10 flex items-center justify-center text-[#e7eceb]/40 hover:text-[#e7eceb] transition-colors rounded-lg hover:bg-white/5">
            <Linkedin className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Right: link columns */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8 md:gap-12 p-2 sm:p-4 md:p-8 w-full sm:w-auto sm:mx-auto md:mx-0">
        {Object.entries(LINKS).map(([category, items]) => (
          <div key={category} className="flex flex-col gap-3">
            <h3 className="text-[#e7eceb]/50 text-sm font-medium">{category}</h3>
            <ul className="flex flex-col gap-1.5 sm:gap-2">
              {items.map((item) => (
                <li key={item}>
                  <a
                    href="/"
                    className="text-[#e7eceb] text-sm font-normal leading-5 hover:underline py-1.5 min-h-[36px] inline-flex items-center"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      </AnimatedSection>
    </SectionWrapper>
  )
}
