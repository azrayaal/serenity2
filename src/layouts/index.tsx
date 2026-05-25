import { Outlet } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Navbar, BottomPlayer, BottomTabBar, WebFooter } from '@/components'
import { useAudioPlayer, useKeyboardShortcuts } from '@/hooks'
import { usePlayerStore } from '@/store'
import { cn } from '@/utils'

export function AppLayout() {
  useAudioPlayer()
  useKeyboardShortcuts()
  const track = usePlayerStore((s) => s.track)

  return (
    <div className="min-h-dvh w-full gradient-cinematic">
      {/* Mobile: phone-frame shell · Desktop: full-width web */}
      <div
        className={cn(
          'relative mx-auto min-h-dvh w-full',
          'max-w-[var(--width-mobile)] shadow-xl shadow-sky-accent/10',
          'lg:max-w-none lg:shadow-none',
        )}
      >
        <Navbar />
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className={cn(
            'mx-auto px-4 py-5',
            'lg:max-w-[var(--width-desktop)] lg:px-8 lg:py-8',
            /* Mobile: space for tab bar (+ player if active) */
            track
              ? 'pb-[calc(var(--height-tab-bar)+6rem+env(safe-area-inset-bottom,0px))] lg:pb-28'
              : 'pb-[calc(var(--height-tab-bar)+1.5rem+env(safe-area-inset-bottom,0px))] lg:pb-8',
          )}
        >
          <Outlet />
        </motion.main>
        <BottomPlayer />
        <BottomTabBar />
        <WebFooter />
      </div>
    </div>
  )
}

export function AuthLayout() {
  return (
    <div className="min-h-dvh w-full gradient-hero">
      <div
        className={cn(
          'relative mx-auto min-h-dvh w-full',
          'max-w-[var(--width-mobile)] shadow-xl shadow-sky-accent/10',
          'lg:max-w-none lg:shadow-none',
        )}
      >
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-sky-accent/10 blur-3xl"
            animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute -right-32 bottom-1/4 h-80 w-80 rounded-full bg-cloud-lavender/10 blur-3xl"
            animate={{ x: [0, -30, 0], y: [0, 40, 0] }}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
        <Navbar />
        <div className="relative flex min-h-dvh items-center justify-center px-4 py-12 safe-top lg:pt-28">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export function LandingLayout() {
  return (
    <div className="min-h-dvh w-full gradient-hero">
      <div
        className={cn(
          'relative mx-auto min-h-dvh w-full',
          'max-w-[var(--width-mobile)] shadow-xl shadow-sky-accent/10',
          'lg:max-w-none lg:shadow-none',
        )}
      >
        <Navbar />
        <Outlet />
        <WebFooter />
      </div>
    </div>
  )
}
