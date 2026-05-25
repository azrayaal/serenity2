import {
  Home,
  Library,
  Moon,
  Wind,
  User,
  type LucideIcon,
} from 'lucide-react'

export type TabIconComponent = LucideIcon

export const mainNavItems = [
  { to: '/dashboard', label: 'Home', shortLabel: 'Home', icon: Home, end: true },
  { to: '/library', label: 'Library', shortLabel: 'Library', icon: Library, end: false },
  { to: '/sleep', label: 'Sleep', shortLabel: 'Sleep', icon: Moon, end: false },
  { to: '/profile', label: 'Profile', shortLabel: 'Profile', icon: User, end: false },
] as const satisfies ReadonlyArray<{
  to: string
  label: string
  shortLabel: string
  icon: TabIconComponent
  end?: boolean
}>

export const desktopNavItems = [
  mainNavItems[0]!,
  mainNavItems[1]!,
  { to: '/breathing', label: 'Breathing', shortLabel: 'Breathe', icon: Wind, end: false },
  mainNavItems[2]!,
  mainNavItems[3]!,
] as const satisfies ReadonlyArray<{
  to: string
  label: string
  shortLabel: string
  icon: TabIconComponent
  end?: boolean
}>

export const publicNavItems = [
  { to: '/#features', label: 'Features' },
  { to: '/#sleep', label: 'Sleep' },
  { to: '/#premium', label: 'Premium' },
] as const

export const breatheRoute = '/breathing'

/** lg breakpoint — mobile app shell below, desktop web above */
export const DESKTOP_BREAKPOINT = 1024

export function isNavActive(pathname: string, to: string, end?: boolean) {
  if (end) return pathname === to || pathname === `${to}/`
  if (to === '/library') {
    return pathname.startsWith('/library') || pathname.startsWith('/meditation')
  }
  if (to === '/sleep') {
    return pathname.startsWith('/sleep')
  }
  if (to === '/breathing') {
    return pathname.startsWith('/breathing')
  }
  return pathname.startsWith(to)
}

/** Akun demo untuk login cepat */
export const DEMO_CREDENTIALS = {
  email: 'demo@serenity.app',
  password: 'demo1234',
} as const
