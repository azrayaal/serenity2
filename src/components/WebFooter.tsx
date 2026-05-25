import { Link } from 'react-router-dom'
import { Sparkles } from 'lucide-react'
import { publicNavItems } from '@/config/navigation'

export function WebFooter() {
  return (
    <footer className="hidden border-t border-glass-border bg-bone-soft/80 lg:block">
      <div className="mx-auto max-w-[var(--width-desktop)] px-8 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-accent/15">
                <Sparkles className="h-5 w-5 text-sky-accent" />
              </div>
              <span className="text-lg font-semibold text-neutral-warm">Serenity</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-muted">
              Premium mindfulness for meditation, sleep, and emotional wellbeing.
              Your sanctuary in the sky.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-warm">
              Explore
            </h3>
            <ul className="mt-4 space-y-2">
              {publicNavItems.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-sm text-neutral-muted hover:text-sky-accent">
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/register" className="text-sm text-neutral-muted hover:text-sky-accent">
                  Get started
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-warm">
              Account
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link to="/login" className="text-sm text-neutral-muted hover:text-sky-accent">
                  Sign in
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-sm text-neutral-muted hover:text-sky-accent">
                  Create account
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-10 border-t border-glass-border pt-6 text-center text-sm text-neutral-subtle">
          © 2026 Serenity. Crafted with care for your wellbeing.
        </p>
      </div>
    </footer>
  )
}
