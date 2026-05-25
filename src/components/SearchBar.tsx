import { type InputHTMLAttributes, forwardRef } from 'react'
import { Search, X } from 'lucide-react'
import { cn } from '@/utils'

export interface SearchBarProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  onClear?: () => void
}

export const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(
  ({ className, value, onClear, ...props }, ref) => (
    <div className="relative">
      <Search
        className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-subtle"
        aria-hidden
      />
      <input
        ref={ref}
        type="search"
        value={value}
        className={cn(
          'h-12 w-full rounded-2xl border border-glass-border bg-white/80 pl-12 pr-10',
          'text-neutral-warm placeholder:text-neutral-subtle',
          'transition-colors duration-200 focus:border-teal/50 focus:bg-surface-hover focus:outline-none',
          className,
        )}
        {...props}
      />
      {value && onClear && (
        <button
          type="button"
          onClick={onClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-neutral-subtle hover:text-neutral-warm"
          aria-label="Clear search"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  ),
)

SearchBar.displayName = 'SearchBar'
