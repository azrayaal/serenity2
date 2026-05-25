import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Play, Clock } from 'lucide-react'
import { cn, formatDuration } from '@/utils'
import type { Meditation } from '@/types'

interface MeditationCardProps {
  meditation: Meditation
  variant?: 'default' | 'compact' | 'featured'
  className?: string
  onClick?: () => void
}

export function MeditationCard({
  meditation,
  variant = 'default',
  className,
  onClick,
}: MeditationCardProps) {
  const progress = meditation.progress ?? 0

  if (variant === 'featured') {
    return (
      <motion.article
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3 }}
        className={cn('group relative overflow-hidden rounded-3xl', className)}
      >
        <Link to={`/meditation/${meditation.id}`} onClick={onClick} className="block">
          <div className="relative aspect-[16/10] overflow-hidden">
            <img
              src={meditation.artwork}
              alt=""
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              {meditation.featured && (
                <span className="mb-2 inline-block rounded-full bg-teal/20 px-3 py-1 text-xs font-medium text-teal">
                  Featured
                </span>
              )}
              <h3 className="text-xl font-semibold text-white">{meditation.title}</h3>
              <p className="mt-1 text-sm text-neutral-muted">{meditation.instructor.name}</p>
              <div className="mt-3 flex items-center gap-4">
                <span className="flex items-center gap-1 text-sm text-neutral-subtle">
                  <Clock className="h-4 w-4" />
                  {formatDuration(meditation.duration)}
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-accent text-white">
                  <Play className="h-4 w-4 fill-current" />
                </span>
              </div>
            </div>
          </div>
        </Link>
      </motion.article>
    )
  }

  if (variant === 'compact') {
    return (
      <Link
        to={`/meditation/${meditation.id}`}
        onClick={onClick}
        className={cn(
          'group flex items-center gap-4 rounded-2xl p-3 transition-colors hover:bg-surface',
          className,
        )}
      >
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
          <img src={meditation.artwork} alt="" className="h-full w-full object-cover" />
          {progress > 0 && (
            <div
              className="absolute bottom-0 left-0 h-1 bg-teal transition-all"
              style={{ width: `${progress}%` }}
            />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-medium text-neutral-warm">{meditation.title}</h3>
          <p className="text-sm text-neutral-subtle">
            {meditation.instructor.name} · {formatDuration(meditation.duration)}
          </p>
        </div>
        <Play className="h-5 w-5 shrink-0 text-neutral-subtle opacity-0 transition-opacity group-hover:opacity-100" />
      </Link>
    )
  }

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className={cn('group', className)}
    >
      <Link to={`/meditation/${meditation.id}`} onClick={onClick} className="block">
        <div className="relative aspect-square overflow-hidden rounded-2xl">
          <img
            src={meditation.artwork}
            alt=""
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          <div className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-sky-accent text-white opacity-0 transition-all group-hover:opacity-100">
            <Play className="h-4 w-4 fill-current" />
          </div>
          {meditation.trending && (
            <span className="absolute left-3 top-3 rounded-full bg-purple/80 px-2 py-0.5 text-xs font-medium text-white backdrop-blur-sm">
              Trending
            </span>
          )}
          {progress > 0 && (
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10">
              <div className="h-full bg-teal" style={{ width: `${progress}%` }} />
            </div>
          )}
        </div>
        <div className="mt-3">
          <h3 className="font-medium text-neutral-warm line-clamp-1">{meditation.title}</h3>
          <p className="mt-0.5 text-sm text-neutral-subtle">
            {formatDuration(meditation.duration)} · {meditation.instructor.name}
          </p>
        </div>
      </Link>
    </motion.article>
  )
}
