import { useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Pause, RotateCcw, Maximize2, Minimize2 } from 'lucide-react'
import { Button, Card, CategoryPill } from '@/components'
import { breathingPatterns } from '@/services/mock-data'
import type { BreathingPattern } from '@/types'
import { cn } from '@/utils'

type Phase = 'inhale' | 'hold' | 'exhale' | 'holdAfter' | 'ready' | 'complete'

export function BreathingPage() {
  const [searchParams] = useSearchParams()
  const initialId = searchParams.get('pattern') ?? breathingPatterns[0]!.id
  const [selectedId, setSelectedId] = useState(initialId)
  const [isActive, setIsActive] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [phase, setPhase] = useState<Phase>('ready')
  const [cycle, setCycle] = useState(0)
  const [countdown, setCountdown] = useState(0)

  const pattern = breathingPatterns.find((p) => p.id === selectedId) ?? breathingPatterns[0]!

  const reset = useCallback(() => {
    setIsActive(false)
    setPhase('ready')
    setCycle(0)
    setCountdown(0)
  }, [])

  useEffect(() => {
    if (!isActive) return

    const phases: { phase: Phase; duration: number }[] = [
      { phase: 'inhale', duration: pattern.inhale },
    ]
    if (pattern.hold > 0) phases.push({ phase: 'hold', duration: pattern.hold })
    phases.push({ phase: 'exhale', duration: pattern.exhale })
    if (pattern.holdAfter) phases.push({ phase: 'holdAfter', duration: pattern.holdAfter })

    let phaseIndex = 0
    let currentCycle = 0
    setPhase(phases[0]!.phase)
    setCountdown(phases[0]!.duration)

    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          phaseIndex++
          if (phaseIndex >= phases.length) {
            phaseIndex = 0
            currentCycle++
            setCycle(currentCycle)
            if (currentCycle >= pattern.cycles) {
              setIsActive(false)
              setPhase('complete')
              clearInterval(interval)
              return 0
            }
          }
          setPhase(phases[phaseIndex]!.phase)
          return phases[phaseIndex]!.duration
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isActive, pattern])

  const phaseLabel: Record<Phase, string> = {
    inhale: 'Breathe in',
    hold: 'Hold',
    exhale: 'Breathe out',
    holdAfter: 'Hold',
    ready: 'Ready',
    complete: 'Complete',
  }

  const circleScale =
    phase === 'inhale'
      ? 1.4
      : phase === 'exhale'
        ? 0.7
        : phase === 'hold' || phase === 'holdAfter'
          ? 1.4
          : 1

  const content = (
    <div className={cn('space-y-8', isFullscreen && 'flex h-full flex-col justify-center')}>
      {!isFullscreen && (
        <>
          <div>
            <h1 className="text-3xl font-semibold text-neutral-warm">Breathing Exercises</h1>
            <p className="mt-2 text-neutral-muted">
              Calm your nervous system with guided breathwork
            </p>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {breathingPatterns.map((p) => (
              <CategoryPill
                key={p.id}
                active={selectedId === p.id}
                onClick={() => {
                  setSelectedId(p.id)
                  reset()
                }}
              >
                {p.name}
              </CategoryPill>
            ))}
          </div>
        </>
      )}

      {/* Breathing circle */}
      <div
        className={cn(
          'flex flex-col items-center justify-center',
          isFullscreen ? 'flex-1' : 'py-12',
        )}
      >
        <div className="relative flex h-64 w-64 items-center justify-center md:h-80 md:w-80">
          {/* Outer glow rings */}
          <motion.div
            className="absolute inset-0 rounded-full bg-teal/5"
            animate={{ scale: isActive ? circleScale * 1.1 : 1 }}
            transition={{ duration: pattern.inhale, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute inset-4 rounded-full bg-teal/10"
            animate={{ scale: isActive ? circleScale : 1 }}
            transition={{
              duration:
                phase === 'inhale'
                  ? pattern.inhale
                  : phase === 'exhale'
                    ? pattern.exhale
                    : 0.5,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="relative flex h-48 w-48 items-center justify-center rounded-full bg-gradient-to-br from-teal/30 to-purple/20 backdrop-blur-sm md:h-56 md:w-56"
            animate={{ scale: isActive ? circleScale : 1 }}
            transition={{
              duration:
                phase === 'inhale'
                  ? pattern.inhale
                  : phase === 'exhale'
                    ? pattern.exhale
                    : 0.5,
              ease: 'easeInOut',
            }}
          >
            <div className="text-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={phase}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="text-lg font-medium text-neutral-warm"
                >
                  {phaseLabel[phase]}
                </motion.p>
              </AnimatePresence>
              {isActive && phase !== 'complete' && (
                <p className="mt-2 text-4xl font-light tabular-nums text-teal">{countdown}</p>
              )}
            </div>
          </motion.div>
        </div>

        <div className="mt-8 text-center">
          <h2 className="text-xl font-semibold text-neutral-warm">{pattern.name}</h2>
          <p className="mt-1 text-sm text-neutral-muted">{pattern.description}</p>
          {isActive && (
            <p className="mt-2 text-sm text-neutral-subtle">
              Cycle {cycle + 1} of {pattern.cycles}
            </p>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4">
        <Button variant="secondary" size="icon" onClick={reset} aria-label="Reset">
          <RotateCcw className="h-5 w-5" />
        </Button>
        <Button
          size="lg"
          className="min-w-[140px]"
          onClick={() => {
            if (phase === 'complete') reset()
            setIsActive(!isActive)
          }}
        >
          {isActive ? (
            <>
              <Pause className="h-5 w-5" />
              Pause
            </>
          ) : (
            <>
              <Play className="h-5 w-5 fill-current" />
              {phase === 'complete' ? 'Restart' : 'Begin'}
            </>
          )}
        </Button>
        <Button
          variant="secondary"
          size="icon"
          onClick={() => setIsFullscreen(!isFullscreen)}
          aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
        >
          {isFullscreen ? <Minimize2 className="h-5 w-5" /> : <Maximize2 className="h-5 w-5" />}
        </Button>
      </div>

      {!isFullscreen && (
        <div className="grid gap-4 sm:grid-cols-2">
          {breathingPatterns
            .filter((p) => p.id !== selectedId)
            .map((p) => (
              <PatternCard key={p.id} pattern={p} onSelect={() => { setSelectedId(p.id); reset() }} />
            ))}
        </div>
      )}
    </div>
  )

  if (isFullscreen) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 z-50 gradient-player flex flex-col p-8"
      >
        {content}
      </motion.div>
    )
  }

  return content
}

function PatternCard({ pattern, onSelect }: { pattern: BreathingPattern; onSelect: () => void }) {
  return (
    <Card variant="interactive" onClick={onSelect} className="cursor-pointer">
      <h3 className="font-medium text-neutral-warm">{pattern.name}</h3>
      <p className="mt-1 text-sm text-neutral-muted">{pattern.description}</p>
      <p className="mt-2 text-xs text-teal">
        {pattern.inhale}s in · {pattern.exhale}s out · {pattern.cycles} cycles
      </p>
    </Card>
  )
}
