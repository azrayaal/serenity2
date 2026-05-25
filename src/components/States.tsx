import { type ReactNode } from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '@/utils'

export function LoadingState({ message = 'Loading...', className }: { message?: string; className?: string }) {
  return (
    <div className={cn('flex flex-col items-center justify-center gap-4 py-16', className)}>
      <Loader2 className="h-8 w-8 animate-spin text-sky-accent" aria-hidden />
      <p className="text-sm text-neutral-muted">{message}</p>
    </div>
  )
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon?: ReactNode
  title: string
  description?: string
  action?: ReactNode
  className?: string
}) {
  return (
    <div className={cn('flex flex-col items-center justify-center gap-4 py-16 text-center', className)}>
      {icon && <div className="text-neutral-subtle">{icon}</div>}
      <h3 className="text-lg font-medium text-neutral-warm">{title}</h3>
      {description && <p className="max-w-sm text-sm text-neutral-muted">{description}</p>}
      {action}
    </div>
  )
}

export function ErrorState({
  message = 'Something went wrong',
  onRetry,
  className,
}: {
  message?: string
  onRetry?: () => void
  className?: string
}) {
  return (
    <div className={cn('flex flex-col items-center justify-center gap-4 py-16 text-center', className)}>
      <p className="text-neutral-muted">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="text-sm font-medium text-sky-accent hover:text-sky-deep"
        >
          Try again
        </button>
      )}
    </div>
  )
}

export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <div className="animate-in fade-in duration-500">{children}</div>
  )
}
