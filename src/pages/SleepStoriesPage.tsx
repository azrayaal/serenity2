import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Play, Clock, Moon } from 'lucide-react'
import { CategoryPill, Card, Button, LoadingState, ErrorState } from '@/components'
import { useSleepStories } from '@/hooks'
import { usePlayerStore } from '@/store'
import { sleepCategories } from '@/services/mock-data'
import { formatDuration } from '@/utils'

export function SleepStoriesPage() {
  const [category, setCategory] = useState('All')
  const { data, isLoading, error, refetch } = useSleepStories()

  const filtered =
    category === 'All'
      ? data?.data ?? []
      : data?.data.filter((s) => s.category === category) ?? []

  const featured = data?.data.filter((s) => s.featured) ?? []

  if (isLoading) return <LoadingState message="Loading sleep stories..." />
  if (error) return <ErrorState onRetry={() => refetch()} />

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3">
          <Moon className="h-8 w-8 text-purple-soft" />
          <div>
            <h1 className="text-3xl font-semibold text-neutral-warm">Sleep Stories</h1>
            <p className="mt-1 text-neutral-muted">Drift into peaceful, restorative sleep</p>
          </div>
        </div>
      </motion.div>

      {/* Featured */}
      {featured.length > 0 && (
        <section>
          <h2 className="mb-4 text-lg font-semibold text-neutral-warm">Featured tonight</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {featured.map((story) => (
              <SleepStoryCard key={story.id} story={story} featured />
            ))}
          </div>
        </section>
      )}

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {sleepCategories.map((cat) => (
          <CategoryPill
            key={cat}
            active={category === cat}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </CategoryPill>
        ))}
      </div>

      {/* All stories */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((story) => (
          <SleepStoryCard key={story.id} story={story} />
        ))}
      </section>
    </div>
  )
}

function SleepStoryCard({
  story,
  featured,
}: {
  story: (typeof import('@/services/mock-data').sleepStories)[0]
  featured?: boolean
}) {
  const setTrack = usePlayerStore((s) => s.setTrack)

  const handlePlay = (e: React.MouseEvent) => {
    e.preventDefault()
    setTrack({
      id: story.id,
      title: story.title,
      subtitle: story.narrator,
      artwork: story.artwork,
      audioUrl: story.audioUrl,
      duration: story.duration,
    })
  }

  if (featured) {
    return (
      <Link to={`/sleep/${story.id}`} className="group block overflow-hidden rounded-3xl glass">
        <div className="relative aspect-[16/9]">
          <img src={story.artwork} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <span className="text-xs font-medium uppercase tracking-wider text-purple-soft">
              {story.category}
            </span>
            <h3 className="mt-1 text-xl font-semibold text-neutral-warm">{story.title}</h3>
            <p className="mt-2 line-clamp-2 text-sm text-neutral-muted">{story.description}</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="flex items-center gap-1 text-sm text-neutral-subtle">
                <Clock className="h-4 w-4" />
                {formatDuration(story.duration)}
              </span>
              <Button size="sm" onClick={handlePlay}>
                <Play className="h-4 w-4 fill-current" />
                Listen
              </Button>
            </div>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link to={`/sleep/${story.id}`} className="group">
      <Card variant="interactive" padding="none" className="overflow-hidden">
        <div className="relative aspect-[4/3]">
          <img src={story.artwork} alt="" className="h-full w-full object-cover transition-transform group-hover:scale-105" />
        </div>
        <div className="p-4">
          <span className="text-xs text-purple-soft">{story.category}</span>
          <h3 className="mt-1 font-medium text-neutral-warm">{story.title}</h3>
          <p className="mt-1 text-sm text-neutral-subtle">
            {story.narrator} · {formatDuration(story.duration)}
          </p>
        </div>
      </Card>
    </Link>
  )
}

export function SleepStoryDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { data } = useSleepStories()
  const story = data?.data.find((s) => s.id === id)
  const setTrack = usePlayerStore((s) => s.setTrack)

  if (!story) return <LoadingState />

  const handlePlay = () => {
    setTrack({
      id: story.id,
      title: story.title,
      subtitle: story.narrator,
      artwork: story.artwork,
      audioUrl: story.audioUrl,
      duration: story.duration,
    })
  }

  return (
    <article className="mx-auto max-w-2xl">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
          <img src={story.artwork} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        </div>

        <div className="mt-8 space-y-6">
          <div>
            <span className="text-sm font-medium uppercase tracking-wider text-purple-soft">
              {story.category} · Sleep Story
            </span>
            <h1 className="mt-2 text-3xl font-semibold text-neutral-warm">{story.title}</h1>
            <p className="mt-2 text-neutral-muted">Narrated by {story.narrator}</p>
          </div>

          <p className="text-lg leading-relaxed text-neutral-muted">{story.description}</p>

          {story.content && (
            <Card variant="flat" className="prose prose-invert max-w-none">
              <p className="text-neutral-muted leading-loose italic">{story.content}</p>
            </Card>
          )}

          <div className="flex items-center gap-4">
            <Button size="lg" onClick={handlePlay}>
              <Play className="h-5 w-5 fill-current" />
              Listen now
            </Button>
            <span className="text-sm text-neutral-subtle">
              {formatDuration(story.duration)}
            </span>
          </div>
        </div>
      </motion.div>
    </article>
  )
}
