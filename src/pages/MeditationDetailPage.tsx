import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Play, Clock, User, ArrowLeft, Bookmark } from 'lucide-react'
import { Button, Card, ProgressRing, LoadingState, ErrorState } from '@/components'
import { useMeditation } from '@/hooks'
import { usePlayerStore } from '@/store'
import { formatDuration } from '@/utils'

export function MeditationDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { data: meditation, isLoading, error, refetch } = useMeditation(id!)
  const setTrack = usePlayerStore((s) => s.setTrack)

  if (isLoading) return <LoadingState message="Loading session..." />
  if (error || !meditation || !('title' in meditation)) {
    return <ErrorState message="Session not found" onRetry={() => refetch()} />
  }

  const tags = meditation.tags ?? []

  const progress = meditation.progress ?? 0

  const handlePlay = () => {
    setTrack({
      id: meditation.id,
      title: meditation.title,
      subtitle: meditation.instructor.name,
      artwork: meditation.artwork,
      audioUrl: meditation.audioUrl,
      duration: meditation.duration,
    })
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        to="/library"
        className="mb-6 inline-flex items-center gap-2 text-sm text-neutral-muted hover:text-neutral-warm"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to library
      </Link>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        {/* Artwork */}
        <div className="relative aspect-square overflow-hidden rounded-3xl">
          <img
            src={meditation.artwork}
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="mt-8 space-y-6">
          <div>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-surface px-3 py-1 text-xs text-neutral-muted capitalize"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="mt-4 text-3xl font-semibold text-neutral-warm">
              {meditation.title}
            </h1>
            <p className="mt-4 text-neutral-muted leading-relaxed">
              {meditation.description}
            </p>
          </div>

          {/* Meta */}
          <div className="flex flex-wrap gap-6 text-sm text-neutral-subtle">
            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              {formatDuration(meditation.duration)}
            </span>
            <span className="flex items-center gap-2">
              <User className="h-4 w-4" />
              {meditation.instructor.name}
            </span>
          </div>

          {/* Instructor */}
          <Card variant="flat" padding="sm">
            <div className="flex items-center gap-4">
              <img
                src={meditation.instructor.avatar}
                alt=""
                className="h-14 w-14 rounded-full object-cover"
              />
              <div>
                <p className="font-medium text-neutral-warm">{meditation.instructor.name}</p>
                <p className="text-sm text-neutral-muted">{meditation.instructor.bio}</p>
              </div>
            </div>
          </Card>

          {/* Progress */}
          {progress > 0 && (
            <Card variant="flat" padding="sm">
              <div className="flex items-center gap-6">
                <div className="relative">
                  <ProgressRing progress={progress} size={64} strokeWidth={3} />
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-sky-deep">
                    {progress}%
                  </span>
                </div>
                <div>
                  <p className="font-medium text-neutral-warm">Your progress</p>
                  <p className="text-sm text-neutral-muted">Continue where you left off</p>
                </div>
              </div>
            </Card>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            <Button size="lg" className="flex-1" onClick={handlePlay}>
              <Play className="h-5 w-5 fill-current" />
              {progress > 0 ? 'Continue' : 'Play session'}
            </Button>
            <Button variant="secondary" size="lg" aria-label="Save session">
              <Bookmark className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
