import { type HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/utils'

const variants = {
  default: 'glass rounded-2xl',
  elevated: 'glass rounded-2xl shadow-lg shadow-sky-accent/8',
  flat: 'bg-white/70 rounded-2xl border border-glass-border shadow-sm',
  interactive:
    'glass rounded-2xl transition-all duration-300 hover:bg-surface-hover hover:shadow-md hover:shadow-sky-accent/10 cursor-pointer',
} as const

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: keyof typeof variants
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

const paddings = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
} as const

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', padding = 'md', children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(variants[variant], paddings[padding], className)}
      {...props}
    >
      {children}
    </div>
  ),
)

Card.displayName = 'Card'
