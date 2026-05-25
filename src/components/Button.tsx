import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { cn } from '@/utils'

const variants = {
  primary:
    'bg-sky-accent text-white hover:bg-sky-light shadow-lg shadow-sky-accent/20',
  secondary:
    'glass text-neutral-warm hover:bg-surface-hover',
  ghost:
    'text-neutral-muted hover:bg-surface-hover hover:text-neutral-warm',
  outline:
    'border border-glass-border bg-white/60 text-neutral-warm hover:bg-surface-hover',
  premium:
    'bg-gradient-to-r from-sky-light to-sky-accent text-white hover:opacity-90 shadow-lg shadow-sky-accent/20',
} as const

const sizes = {
  sm: 'h-9 px-4 text-sm rounded-xl',
  md: 'h-11 px-6 text-sm rounded-2xl',
  lg: 'h-13 px-8 text-base rounded-2xl',
  icon: 'h-11 w-11 rounded-full',
} as const

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  isLoading?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, disabled, children, ...props }, ref) => (
    <button
      ref={ref}
      disabled={disabled || isLoading}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-medium transition-all duration-300',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bone-warm',
        'disabled:opacity-50 disabled:pointer-events-none',
        'active:scale-[0.98]',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {isLoading ? (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : (
        children
      )}
    </button>
  ),
)

Button.displayName = 'Button'
