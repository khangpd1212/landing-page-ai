import type { HTMLAttributes, ReactNode } from 'react'

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
}

const glassStyle = {
  background: 'rgb(var(--color-fg) / 0.05)',
  backdropFilter: 'blur(4px)',
  WebkitBackdropFilter: 'blur(4px)',
} as const

export function GlassCard({ className = '', children, ...props }: GlassCardProps) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-white/20 flex flex-col relative ${className}`.trim()}
      {...props}
    >
      <div className="absolute inset-0 rounded-2xl" style={glassStyle} aria-hidden />
      <div className="relative z-10 flex flex-col flex-1">
        {children}
      </div>
    </div>
  )
}
