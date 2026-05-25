import { type ReactNode, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { cn } from '@/utils'

interface SheetProps {
  open: boolean
  onClose: () => void
  title?: string
  children: ReactNode
  side?: 'bottom' | 'right'
  className?: string
}

export function Sheet({ open, onClose, title, children, side = 'bottom', className }: SheetProps) {
  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const slideVariants = {
    bottom: {
      initial: { y: '100%' },
      animate: { y: 0 },
      exit: { y: '100%' },
    },
    right: {
      initial: { x: '100%' },
      animate: { x: 0 },
      exit: { x: '100%' },
    },
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            {...slideVariants[side]}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className={cn(
              'absolute glass shadow-2xl',
              side === 'bottom' && 'bottom-0 left-0 right-0 rounded-t-3xl p-6 pb-8',
              side === 'right' && 'right-0 top-0 h-full w-full max-w-md rounded-l-3xl p-6',
              className,
            )}
          >
            <div className="mb-4 flex items-center justify-between">
              {side === 'bottom' && (
                <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-white/20" />
              )}
              {title && <h2 className="text-lg font-semibold text-neutral-warm">{title}</h2>}
              <button
                onClick={onClose}
                className="ml-auto rounded-full p-2 text-neutral-subtle hover:bg-surface-hover"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
