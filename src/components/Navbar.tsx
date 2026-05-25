import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sparkles, Crown } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/utils'
import { Button } from '@/components/Button'
import { useAuthStore } from '@/store'
import {
  desktopNavItems,
  isNavActive,
  publicNavItems,
} from '@/config/navigation'

function Logo({ compact }: { compact?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2">
      <div
        className={cn(
          'flex items-center justify-center rounded-xl bg-sky-accent/15',
          compact ? 'h-8 w-8 rounded-lg' : 'h-9 w-9',
        )}
      >
        <Sparkles className={cn('text-sky-accent', compact ? 'h-4 w-4' : 'h-5 w-5')} />
      </div>
      <span
        className={cn(
          'font-semibold tracking-tight text-neutral-warm',
          compact ? 'text-lg' : 'text-xl',
        )}
      >
        Serenity
      </span>
    </Link>
  )
}

function DesktopNavLinks({
  items,
  pathname,
}: {
  items: typeof desktopNavItems
  pathname: string
}) {
  return (
    <div className="hidden items-center gap-1 lg:flex">
      {items.map(({ to, label, icon: Icon, end }) => {
        const active = isNavActive(pathname, to, end)
        return (
          <Link
            key={to}
            to={to}
            className={cn(
              'flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-colors',
              active
                ? 'bg-surface text-sky-accent'
                : 'text-neutral-muted hover:bg-surface-hover hover:text-neutral-warm',
            )}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        )
      })}
    </div>
  )
}

export function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const { isAuthenticated } = useAuthStore()
  const [mobileOpen, setMobileOpen] = useState(false)

  const isLanding = location.pathname === '/'
  const isAuthPage = ['/login', '/register', '/forgot-password'].includes(location.pathname)

  /* ── Landing & auth: public header ── */
  if (isLanding || isAuthPage) {
    return (
      <header className="header-dark fixed top-0 z-40 w-full backdrop-blur-xl">
        <nav className="mx-auto flex h-[var(--height-header)] max-w-[var(--width-mobile)] items-center justify-between px-4 lg:max-w-[var(--width-desktop)] lg:px-8">
          <Logo compact={isLanding} />

          {/* Desktop public nav */}
          {!isAuthPage && (
            <div className="hidden items-center gap-8 lg:flex">
              {publicNavItems.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  className="text-sm font-medium text-neutral-muted transition-colors hover:text-neutral-warm"
                >
                  {label}
                </Link>
              ))}
            </div>
          )}

          {!isAuthPage && (
            <>
              <div className="hidden items-center gap-3 lg:flex">
                {isAuthenticated ? (
                  <Button onClick={() => navigate('/dashboard')}>Dashboard</Button>
                ) : (
                  <>
                    <Button variant="ghost" onClick={() => navigate('/login')}>
                      Sign in
                    </Button>
                    <Button onClick={() => navigate('/register')}>Get started</Button>
                  </>
                )}
              </div>
              <button
                className="shrink-0 rounded-xl p-2 text-neutral-warm lg:hidden"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </>
          )}
        </nav>

        <AnimatePresence>
          {mobileOpen && !isAuthPage && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="nav-bar-dark mx-3 mb-3 rounded-2xl p-4 backdrop-blur-xl lg:hidden"
            >
              <div className="flex flex-col gap-2">
                {publicNavItems.map(({ to, label }) => (
                  <Link
                    key={to}
                    to={to}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-4 py-3 text-sm text-neutral-muted hover:bg-surface-hover"
                  >
                    {label}
                  </Link>
                ))}
                <hr className="border-glass-border" />
                {isAuthenticated ? (
                  <Button onClick={() => { navigate('/dashboard'); setMobileOpen(false) }}>
                    Dashboard
                  </Button>
                ) : (
                  <>
                    <Button variant="ghost" onClick={() => { navigate('/login'); setMobileOpen(false) }}>
                      Sign in
                    </Button>
                    <Button onClick={() => { navigate('/register'); setMobileOpen(false) }}>
                      Get started
                    </Button>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    )
  }

  /* ── App: mobile header + desktop web nav ── */
  return (
    <header className="header-dark sticky top-0 z-40 backdrop-blur-xl">
      <nav className="mx-auto flex h-[var(--height-header)] max-w-[var(--width-mobile)] items-center justify-between gap-3 px-4 lg:max-w-[var(--width-desktop)] lg:px-8">
        <Link to="/dashboard" className="flex min-w-0 shrink items-center gap-2 lg:hidden">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-accent/15">
            <Sparkles className="h-4 w-4 text-sky-accent" />
          </div>
          <span className="truncate text-lg font-semibold text-neutral-warm">Serenity</span>
        </Link>

        <div className="hidden lg:block">
          <Logo compact />
        </div>

        <DesktopNavLinks items={desktopNavItems} pathname={location.pathname} />

        <Link to="/subscription" className="shrink-0">
          <Button variant="premium" size="sm" className="lg:px-5">
            <Crown className="h-4 w-4" />
            <span className="hidden sm:inline">Premium</span>
          </Button>
        </Link>
      </nav>
    </header>
  )
}
