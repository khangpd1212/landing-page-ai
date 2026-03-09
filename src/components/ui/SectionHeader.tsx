import { AnimatedSection } from './AnimatedSection'

type TitleSize = 'sm' | 'md' | 'lg' | 'xl'

const TITLE_SIZE_CLASS: Record<TitleSize, string> = {
  sm: 'text-fluid-3xl',
  md: 'text-fluid-4xl',
  lg: 'text-fluid-4xl',
  xl: 'text-fluid-5xl',
}

interface SectionHeaderProps {
  title: string
  description: string
  titleMaxWidth?: string
  descriptionMaxWidth?: string
  size?: TitleSize
  className?: string
}

export function SectionHeader({
  title,
  description,
  titleMaxWidth,
  descriptionMaxWidth = '600px',
  size = 'lg',
  className = '',
}: SectionHeaderProps) {
  const titleClass = TITLE_SIZE_CLASS[size]
  return (
    <AnimatedSection
      className={`py-6 sm:py-8 md:py-14 flex flex-col items-center gap-3 sm:gap-4 text-center ${className}`.trim()}
    >
      <h2
        className={`w-full text-[#e7eceb] font-semibold leading-tight ${titleClass}`}
        style={titleMaxWidth ? { maxWidth: titleMaxWidth } : undefined}
      >
        {title}
      </h2>
      <p
        className="w-full text-[#e7eceb]/60 font-medium leading-relaxed text-fluid-sm"
        style={{ maxWidth: descriptionMaxWidth }}
      >
        {description}
      </p>
    </AnimatedSection>
  )
}
