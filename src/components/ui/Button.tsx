import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'dark' | 'ghost'
type ButtonSize = 'md' | 'lg'

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary:
    'bg-[#e7eceb] text-[#141a18] hover:bg-[#d0d8d5] transition-colors',
  dark: 'bg-[#0d0f0e] text-[#78fcd6] hover:bg-[#1a2620] transition-colors',
  ghost: 'bg-[#e7eceb]/20 text-[#e7eceb] hover:bg-[#e7eceb]/30 transition-colors',
}

const SIZE_CLASS: Record<ButtonSize, string> = {
  md: 'px-6 py-2.5 text-sm min-h-[44px]',
  lg: 'px-6 sm:px-8 py-3 text-sm sm:text-base font-medium min-h-[48px]',
}

const BASE_CLASS = 'rounded-full inline-flex items-center justify-center font-medium'

interface ButtonBaseProps {
  variant?: ButtonVariant
  size?: ButtonSize
  children: ReactNode
  className?: string
}

interface ButtonAsButton extends ButtonBaseProps, Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> {
  href?: never
}

interface ButtonAsLink extends ButtonBaseProps, Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'> {
  href: string
}

export type ButtonProps = ButtonAsButton | ButtonAsLink

export function Button({
  variant = 'primary',
  size = 'lg',
  children,
  className = '',
  href,
  ...rest
}: ButtonProps) {
  const classes = `${BASE_CLASS} ${VARIANT_CLASS[variant]} ${SIZE_CLASS[size]} ${className}`.trim()

  if (href != null) {
    return (
      <a href={href} className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  )
}
