interface TealGlowProps {
  /** Top position (e.g. '400px', '150px') */
  top: string
  /** Width - use Tailwind class like 'w-[300px]' or 'w-[300px] sm:w-[400px] lg:w-[547px]' */
  width?: string
  /** Height - use Tailwind class like 'h-[500px]' or 'h-[600px] lg:h-[938px]' */
  height?: string
  /** Opacity 0–1 (e.g. 0.06, 0.07) */
  opacity?: number
  /** Blur radius (e.g. '60px', '100px') */
  blur?: string
  className?: string
}

export function TealGlow({
  top,
  width = 'w-[300px]',
  height = 'h-[500px]',
  opacity = 0.06,
  blur = '60px',
  className = '',
}: TealGlowProps) {
  return (
    <div
      className={`absolute hidden sm:block ${width} ${height} left-1/2 pointer-events-none -z-10 ${className}`.trim()}
      style={{
        top,
        background: `rgb(var(--color-accent) / ${opacity})`,
        filter: `blur(${blur})`,
        transform: 'translateX(-50%) rotate(-33.39deg)',
        transformOrigin: 'top left',
      }}
      aria-hidden
    />
  )
}
