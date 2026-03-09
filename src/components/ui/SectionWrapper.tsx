import type { HTMLAttributes, ReactNode } from 'react'

interface SectionWrapperProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode
  id?: string
}

export function SectionWrapper({ id, className = '', children, ...props }: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`w-full px-4 sm:px-5 max-w-[1320px] mx-auto mt-6 sm:mt-8 md:mt-16 ${className}`.trim()}
      {...props}
    >
      {children}
    </section>
  )
}
