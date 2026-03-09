import { useEffect, useRef, useState, type ReactNode, type HTMLAttributes } from 'react'

interface AnimatedSectionProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  delay?: number
  /** 'fade-up' (default), 'fade-in', 'fade-left', 'fade-right', 'scale-in' */
  animation?: 'fade-up' | 'fade-in' | 'fade-left' | 'fade-right' | 'scale-in'
  /** Use 'load' for initial page load animation (no scroll trigger) */
  trigger?: 'scroll' | 'load'
  threshold?: number
}

export function AnimatedSection({
  children,
  className = '',
  delay = 0,
  animation = 'fade-up',
  trigger = 'scroll',
  threshold = 0.15,
  style,
  ...props
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (trigger === 'load') {
      const t = setTimeout(() => setVisible(true), delay || 10)
      return () => clearTimeout(t)
    }

    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [trigger, delay, threshold])

  return (
    <div
      ref={ref}
      className={`anim-${animation} ${visible ? 'anim-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms`, ...style }}
      {...props}
    >
      {children}
    </div>
  )
}
