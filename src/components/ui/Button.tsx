import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'teal'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
  variant?: ButtonVariant
  size?: ButtonSize
  children: ReactNode
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-[#e7eceb] text-[#141a18] hover:bg-[#d0d8d5] shadow-[0px_1px_1px_-0.5px_rgba(16,24,40,0.20)]',
  teal:
    'bg-[#78fcd6] text-[#0d0f0e] hover:bg-[#5ef5c8]',
  secondary:
    'border border-white/20 text-[#e7eceb] hover:border-white/40 bg-transparent backdrop-blur-sm',
  ghost: 'text-[#e7eceb]/60 hover:text-[#e7eceb]',
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'text-sm font-medium px-4 py-2 rounded-full',
  md: 'text-sm font-medium px-6 py-2 rounded-full',
  lg: 'px-8 py-3 rounded-full font-medium text-base',
}

const BASE =
  'inline-flex items-center justify-center gap-2 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78fcd6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f1211] disabled:opacity-50 disabled:pointer-events-none cursor-pointer'

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className = '', children, ...props }, ref) => {
    const classes = `${BASE} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`.trim()

    return (
      <button ref={ref} className={classes} {...props}>
        {children}
      </button>
    )
  },
)

Button.displayName = 'Button'
