import { motion, AnimatePresence } from 'framer-motion'
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  X,
  ChevronDown,
} from 'lucide-react'
import { usePlayerStore } from '@/store'
import { useAudioPlayer } from '@/hooks'
import { formatTime, cn } from '@/utils'
import { Button } from '@/components/Button'

function SeekBar({ onSeek }: { onSeek: (time: number) => void }) {
  const { currentTime, duration } = usePlayerStore()
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0

  return (
    <div className="flex items-center gap-3">
      <span className="w-10 text-right text-xs text-neutral-subtle tabular-nums">
        {formatTime(currentTime)}
      </span>
      <div className="relative flex-1">
        <div className="h-1 rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-sky-accent transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
        <input
          type="range"
          min={0}
          max={duration || 100}
          value={currentTime}
          onChange={(e) => onSeek(Number(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          aria-label="Seek"
        />
      </div>
      <span className="w-10 text-xs text-neutral-subtle tabular-nums">
        {formatTime(duration)}
      </span>
    </div>
  )
}

function VolumeControl() {
  const { volume, setVolume } = usePlayerStore()

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => setVolume(volume > 0 ? 0 : 0.8)}
        className="rounded-full p-2 text-neutral-muted hover:text-neutral-warm"
        aria-label={volume > 0 ? 'Mute' : 'Unmute'}
      >
        {volume > 0 ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
      </button>
      <input
        type="range"
        min={0}
        max={1}
        step={0.01}
        value={volume}
        onChange={(e) => setVolume(Number(e.target.value))}
        className="hidden w-24 accent-sky-accent sm:block"
        aria-label="Volume"
      />
    </div>
  )
}

export function BottomPlayer() {
  const {
    track,
    isPlaying,
    toggle,
    setExpanded,
    setFullscreen,
  } = usePlayerStore()
  const { seek } = useAudioPlayer()

  if (!track) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        exit={{ y: 100 }}
        className={cn(
          /* Mobile: constrained above tab bar */
          'fixed left-1/2 z-40 w-full max-w-[var(--width-mobile)] -translate-x-1/2',
          'nav-bar-dark border-t backdrop-blur-xl',
          'bottom-[calc(var(--height-tab-bar)+env(safe-area-inset-bottom,0px)-0.5rem)]',
          /* Desktop: full-width web player bar */
          'lg:bottom-0 lg:left-0 lg:max-w-none lg:translate-x-0',
        )}
      >
        <div className="mx-auto max-w-[var(--width-mobile)] px-4 py-3 lg:max-w-[var(--width-desktop)] lg:px-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setExpanded(true)}
              className="flex min-w-0 flex-1 items-center gap-3 text-left"
            >
              <img
                src={track.artwork}
                alt=""
                className="h-12 w-12 shrink-0 rounded-xl object-cover"
              />
              <div className="min-w-0">
                <p className="truncate font-medium text-neutral-warm">{track.title}</p>
                <p className="truncate text-sm text-neutral-subtle">{track.subtitle}</p>
              </div>
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={() => seek(Math.max(0, usePlayerStore.getState().currentTime - 15))}
                className="hidden rounded-full p-2 text-neutral-muted hover:text-neutral-warm sm:block"
                aria-label="Skip back 15 seconds"
              >
                <SkipBack className="h-5 w-5" />
              </button>
              <Button
                size="icon"
                variant="primary"
                onClick={toggle}
                aria-label={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 fill-current" />}
              </Button>
              <button
                onClick={() =>
                  seek(
                    Math.min(
                      usePlayerStore.getState().duration,
                      usePlayerStore.getState().currentTime + 15,
                    ),
                  )
                }
                className="hidden rounded-full p-2 text-neutral-muted hover:text-neutral-warm sm:block"
                aria-label="Skip forward 15 seconds"
              >
                <SkipForward className="h-5 w-5" />
              </button>
            </div>

            <div className="hidden flex-1 md:block">
              <SeekBar onSeek={seek} />
            </div>

            <div className="hidden items-center gap-2 md:flex">
              <VolumeControl />
              <button
                onClick={() => setFullscreen(true)}
                className="rounded-full p-2 text-neutral-muted hover:text-neutral-warm"
                aria-label="Fullscreen player"
              >
                <Maximize2 className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Expanded sheet player */}
      <SheetPlayer seek={seek} />

      {/* Fullscreen immersive player */}
      <FullscreenPlayer seek={seek} />
    </AnimatePresence>
  )
}

function SheetPlayer({ seek }: { seek: (t: number) => void }) {
  const {
    track,
    isPlaying,
    isExpanded,
    isFullscreen,
    toggle,
    setExpanded,
    setFullscreen,
  } = usePlayerStore()

  if (!track || !isExpanded || isFullscreen) return null

  return (
    <motion.div
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      className="fixed inset-0 z-[60] gradient-player"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between p-6">
          <button
            onClick={() => setExpanded(false)}
            className="rounded-full p-2 text-neutral-muted hover:text-neutral-warm"
            aria-label="Minimize player"
          >
            <ChevronDown className="h-6 w-6" />
          </button>
          <button
            onClick={() => setFullscreen(true)}
            className="rounded-full p-2 text-neutral-muted hover:text-neutral-warm"
            aria-label="Fullscreen"
          >
            <Maximize2 className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center px-8">
          <motion.img
            src={track.artwork}
            alt=""
            className="mb-8 h-64 w-64 rounded-3xl object-cover shadow-2xl shadow-black/40 md:h-80 md:w-80"
            animate={{ scale: isPlaying ? [1, 1.02, 1] : 1 }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <h2 className="text-2xl font-semibold text-neutral-warm">{track.title}</h2>
          <p className="mt-1 text-neutral-muted">{track.subtitle}</p>
        </div>

        <div className="space-y-6 p-8 pb-12">
          <SeekBar onSeek={seek} />
          <div className="flex items-center justify-center gap-6">
            <button
              onClick={() => seek(Math.max(0, usePlayerStore.getState().currentTime - 15))}
              className="rounded-full p-3 text-neutral-muted hover:text-neutral-warm"
            >
              <SkipBack className="h-6 w-6" />
            </button>
            <Button size="icon" className="h-16 w-16" onClick={toggle}>
              {isPlaying ? <Pause className="h-7 w-7" /> : <Play className="h-7 w-7 fill-current" />}
            </Button>
            <button
              onClick={() =>
                seek(
                  Math.min(
                    usePlayerStore.getState().duration,
                    usePlayerStore.getState().currentTime + 15,
                  ),
                )
              }
              className="rounded-full p-3 text-neutral-muted hover:text-neutral-warm"
            >
              <SkipForward className="h-6 w-6" />
            </button>
          </div>
          <div className="flex justify-center">
            <VolumeControl />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function FullscreenPlayer({ seek }: { seek: (t: number) => void }) {
  const {
    track,
    isPlaying,
    isFullscreen,
    toggle,
    setFullscreen,
    setExpanded,
    clear,
  } = usePlayerStore()

  if (!track || !isFullscreen) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[70] overflow-hidden"
    >
      <img
        src={track.artwork}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/60 to-midnight/30" />

      {/* Ambient floating orbs */}
      <motion.div
        className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-teal/10 blur-3xl"
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 h-48 w-48 rounded-full bg-purple/10 blur-3xl"
        animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative flex h-full flex-col">
        <div className="flex items-center justify-between p-6">
          <button
            onClick={() => {
              setFullscreen(false)
              setExpanded(true)
            }}
            className="rounded-full p-2 text-neutral-warm/80 hover:text-neutral-warm"
          >
            <Minimize2 className="h-6 w-6" />
          </button>
          <button
            onClick={() => {
              clear()
              setFullscreen(false)
              setExpanded(false)
            }}
            className="rounded-full p-2 text-neutral-warm/80 hover:text-neutral-warm"
            aria-label="Close player"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
          <motion.div
            animate={{ scale: isPlaying ? [1, 1.05, 1] : 1 }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="mb-8 h-48 w-48 rounded-full ring-2 ring-teal/30 ring-offset-4 ring-offset-transparent md:h-64 md:w-64"
          >
            <img
              src={track.artwork}
              alt=""
              className="h-full w-full rounded-full object-cover"
            />
          </motion.div>
          <h1 className="text-3xl font-semibold text-neutral-warm md:text-4xl">{track.title}</h1>
          <p className="mt-2 text-lg text-neutral-muted">{track.subtitle}</p>
        </div>

        <div className="space-y-8 p-8 pb-12 md:px-16">
          <SeekBar onSeek={seek} />
          <div className="flex items-center justify-center gap-8">
            <button
              onClick={() => seek(Math.max(0, usePlayerStore.getState().currentTime - 15))}
              className="rounded-full p-3 text-neutral-warm/70 hover:text-neutral-warm"
            >
              <SkipBack className="h-7 w-7" />
            </button>
            <Button size="icon" className="h-20 w-20" onClick={toggle}>
              {isPlaying ? (
                <Pause className="h-8 w-8" />
              ) : (
                <Play className="h-8 w-8 fill-current" />
              )}
            </Button>
            <button
              onClick={() =>
                seek(
                  Math.min(
                    usePlayerStore.getState().duration,
                    usePlayerStore.getState().currentTime + 15,
                  ),
                )
              }
              className="rounded-full p-3 text-neutral-warm/70 hover:text-neutral-warm"
            >
              <SkipForward className="h-7 w-7" />
            </button>
          </div>
          <div className="flex justify-center">
            <VolumeControl />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export { BottomPlayer as AudioPlayer }
