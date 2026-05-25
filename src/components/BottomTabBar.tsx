import { NavLink, useLocation } from 'react-router-dom'
import { Wind } from 'lucide-react'
import { cn } from '@/utils'
import { breatheRoute, isNavActive, mainNavItems } from '@/config/navigation'

/** Mobile-only bottom tab bar — hidden on desktop (lg+) */
export function BottomTabBar() {
  const { pathname } = useLocation()
  const leftTabs = mainNavItems.slice(0, 2)
  const rightTabs = mainNavItems.slice(2)

  return (
    <nav
      className="fixed bottom-0 left-1/2 z-50 w-full max-w-[var(--width-mobile)] -translate-x-1/2 px-3 pb-[max(10px,env(safe-area-inset-bottom))] lg:hidden"
      aria-label="Mobile navigation"
    >
      {/* Scrim agar menu terpisah dari background */}
      <div
        className="pointer-events-none absolute inset-x-0 -top-10 h-10 bg-gradient-to-t from-bone-warm/95 to-transparent"
        aria-hidden
      />
      <div className="nav-bar-dark relative flex items-end gap-0.5 rounded-2xl px-1.5 py-2 backdrop-blur-xl">
        {leftTabs.map(({ to, shortLabel, icon: Icon, end }) => {
          const active = isNavActive(pathname, to, end)

          return (
            <NavLink
              key={to}
              to={to}
              end={end}
              className="flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-0.5 py-1.5 transition-all duration-300"
            >
              <span
                className={cn(
                  'flex size-9 items-center justify-center rounded-xl transition-all',
                  active ? 'bg-sky-accent/25 text-sky-accent' : 'text-neutral-subtle',
                )}
              >
                <Icon className="size-[18px]" strokeWidth={active ? 2.25 : 1.75} />
              </span>
              <span
                className={cn(
                  'w-full truncate text-center text-[8px] font-semibold uppercase tracking-[0.1em]',
                  active ? 'text-neutral-warm' : 'text-neutral-subtle',
                )}
              >
                {shortLabel}
              </span>
              <span
                className={cn('size-1 rounded-full', active ? 'bg-sky-accent' : 'bg-transparent')}
                aria-hidden
              />
            </NavLink>
          )
        })}

        <NavLink
          to={breatheRoute}
          className="-mt-4 flex w-[4.25rem] shrink-0 flex-col items-center gap-0.5"
          aria-label="Breathing exercise"
        >
          {({ isActive }) => (
            <>
              <span
                className={cn(
                  'flex size-[3.25rem] items-center justify-center rounded-full bg-gradient-to-br from-sky-accent to-sky-light shadow-lg shadow-black/30 transition-transform active:scale-95',
                  isActive && 'ring-2 ring-sky-accent/40 ring-offset-2 ring-offset-bone-warm',
                )}
              >
                <Wind className="size-5 text-white" strokeWidth={2} />
              </span>
              <span
                className={cn(
                  'text-[8px] font-semibold uppercase tracking-[0.1em]',
                  isActive ? 'text-sky-accent' : 'text-neutral-muted',
                )}
              >
                Breathe
              </span>
            </>
          )}
        </NavLink>

        {rightTabs.map(({ to, shortLabel, icon: Icon, end }) => {
          const active = isNavActive(pathname, to, end)

          return (
            <NavLink
              key={to}
              to={to}
              end={end}
              className="flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-0.5 py-1.5 transition-all duration-300"
            >
              <span
                className={cn(
                  'flex size-9 items-center justify-center rounded-xl transition-all',
                  active ? 'bg-sky-accent/25 text-sky-accent' : 'text-neutral-subtle',
                )}
              >
                <Icon className="size-[18px]" strokeWidth={active ? 2.25 : 1.75} />
              </span>
              <span
                className={cn(
                  'w-full truncate text-center text-[8px] font-semibold uppercase tracking-[0.1em]',
                  active ? 'text-neutral-warm' : 'text-neutral-subtle',
                )}
              >
                {shortLabel}
              </span>
              <span
                className={cn('size-1 rounded-full', active ? 'bg-sky-accent' : 'bg-transparent')}
                aria-hidden
              />
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}
