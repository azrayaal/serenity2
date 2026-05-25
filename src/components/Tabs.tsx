import { type ReactNode } from 'react'
import { cn } from '@/utils'

interface TabsProps {
  tabs: { id: string; label: string }[]
  activeTab: string
  onChange: (id: string) => void
  className?: string
}

export function Tabs({ tabs, activeTab, onChange, className }: TabsProps) {
  return (
    <div
      role="tablist"
      className={cn('flex gap-1 rounded-2xl border border-glass-border bg-sky-mist/60 p-1', className)}
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          role="tab"
          aria-selected={activeTab === tab.id}
          onClick={() => onChange(tab.id)}
          className={cn(
            'flex-1 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200',
            activeTab === tab.id
              ? 'bg-sky-mist text-sky-night shadow-sm'
              : 'text-neutral-subtle hover:text-neutral-muted',
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}

interface TabPanelProps {
  id: string
  activeTab: string
  children: ReactNode
}

export function TabPanel({ id, activeTab, children }: TabPanelProps) {
  if (id !== activeTab) return null
  return (
    <div role="tabpanel" className="mt-6">
      {children}
    </div>
  )
}
