import { type ButtonHTMLAttributes } from 'react'
import { cn } from '@/utils'

interface CategoryPillProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean
}

export function CategoryPill({ active, className, children, ...props }: CategoryPillProps) {
  return (
    <button
      type="button"
      className={cn(
        'shrink-0 rounded-full px-5 py-2 text-sm font-medium transition-all duration-300',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-accent',
        active
          ? 'bg-sky-accent text-white shadow-md shadow-sky-accent/20'
          : 'bg-white/70 border border-glass-border text-neutral-muted hover:text-neutral-warm hover:bg-surface-hover',
        className,
      )}
      aria-pressed={active}
      {...props}
    >
      {children}
    </button>
  )
}
