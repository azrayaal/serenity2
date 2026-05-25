import { useEffect, useRef, useCallback } from 'react'
import { Howl } from 'howler'
import { usePlayerStore } from '@/store'

export function useAudioPlayer() {
  const howlRef = useRef<Howl | null>(null)
  const rafRef = useRef<number>(0)

  const {
    track,
    isPlaying,
    volume,
    setCurrentTime,
    setDuration,
    pause,
  } = usePlayerStore()

  const updateProgress = useCallback(() => {
    const howl = howlRef.current
    if (howl && howl.playing()) {
      setCurrentTime(howl.seek() as number)
      rafRef.current = requestAnimationFrame(updateProgress)
    }
  }, [setCurrentTime])

  useEffect(() => {
    if (!track) {
      howlRef.current?.unload()
      howlRef.current = null
      return
    }

    howlRef.current?.unload()

    const howl = new Howl({
      src: [track.audioUrl],
      html5: true,
      volume,
      onload: () => setDuration(howl.duration()),
      onend: () => pause(),
      onplay: () => {
        rafRef.current = requestAnimationFrame(updateProgress)
      },
      onpause: () => cancelAnimationFrame(rafRef.current),
      onstop: () => cancelAnimationFrame(rafRef.current),
    })

    howlRef.current = howl

    if (isPlaying) {
      howl.play()
    }

    return () => {
      cancelAnimationFrame(rafRef.current)
      howl.unload()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [track?.id])

  useEffect(() => {
    const howl = howlRef.current
    if (!howl) return

    if (isPlaying && !howl.playing()) {
      howl.play()
    } else if (!isPlaying && howl.playing()) {
      howl.pause()
    }
  }, [isPlaying])

  useEffect(() => {
    howlRef.current?.volume(volume)
  }, [volume])

  const seek = useCallback(
    (time: number) => {
      howlRef.current?.seek(time)
      setCurrentTime(time)
    },
    [setCurrentTime],
  )

  return { seek }
}

export function useKeyboardShortcuts() {
  const { track, toggle, setVolume, volume } = usePlayerStore()

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!track) return
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return

      switch (e.code) {
        case 'Space':
          e.preventDefault()
          toggle()
          break
        case 'ArrowUp':
          e.preventDefault()
          setVolume(Math.min(1, volume + 0.05))
          break
        case 'ArrowDown':
          e.preventDefault()
          setVolume(Math.max(0, volume - 0.05))
          break
      }
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [track, toggle, setVolume, volume])
}
