import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Play, Wind, Moon, ChevronRight } from 'lucide-react'
import {
  MeditationCard,
  Card,
  LoadingState,
  ErrorState,
} from '@/components'
import { useMeditations } from '@/hooks'
import { getGreeting } from '@/utils'
import { useAuthStore } from '@/store'
import { sleepStories, breathingPatterns } from '@/services/mock-data'

export function DashboardPage() {
  const user = useAuthStore((s) => s.user)
  const { data, isLoading, error, refetch } = useMeditations({ featured: true })
  const { data: trending } = useMeditations({ trending: true })
  const { data: recent } = useMeditations()

  if (isLoading) return <LoadingState message="Preparing your sanctuary..." />
  if (error) return <ErrorState onRetry={() => refetch()} />

  const featured = data?.data[0]
  const recommended = trending?.data.slice(0, 4) ?? []
  const recentlyPlayed = recent?.data.filter((m) => m.progress).slice(0, 3) ?? []

  return (
    <div className="space-y-10">
      {/* Greeting */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <p className="text-neutral-muted">{getGreeting()},</p>
        <h1 className="mt-1 text-3xl font-semibold text-neutral-warm md:text-4xl">
          {user?.name?.split(' ')[0] ?? 'Friend'}
        </h1>
        <p className="mt-2 text-neutral-muted">Ready for a moment of calm?</p>
      </motion.section>

      {/* Featured */}
      {featured && (
        <section>
          <MeditationCard meditation={featured} variant="featured" />
        </section>
      )}

      {/* Quick actions */}
      <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { to: '/library', icon: Play, label: 'Meditate', color: 'text-teal' },
          { to: '/breathing', icon: Wind, label: 'Breathe', color: 'text-purple-soft' },
          { to: '/sleep', icon: Moon, label: 'Sleep', color: 'text-purple' },
          { to: '/subscription', icon: ChevronRight, label: 'Premium', color: 'text-teal-muted' },
        ].map(({ to, icon: Icon, label, color }) => (
          <Link key={to} to={to}>
            <Card variant="interactive" padding="sm" className="flex flex-col items-center gap-2 py-6">
              <Icon className={`h-6 w-6 ${color}`} />
              <span className="text-sm font-medium text-neutral-warm">{label}</span>
            </Card>
          </Link>
        ))}
      </section>

      {/* Recently played */}
      {recentlyPlayed.length > 0 && (
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-neutral-warm">Continue listening</h2>
          </div>
          <Card padding="sm">
            <div className="divide-y divide-glass-border">
              {recentlyPlayed.map((m) => (
                <MeditationCard key={m.id} meditation={m} variant="compact" />
              ))}
            </div>
          </Card>
        </section>
      )}

      {/* Recommended */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-neutral-warm">Recommended for you</h2>
          <Link to="/library" className="text-sm text-teal hover:text-teal-muted">
            See all
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {recommended.map((m) => (
            <MeditationCard key={m.id} meditation={m} />
          ))}
        </div>
      </section>

      {/* Sleep stories preview */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-neutral-warm">Sleep stories</h2>
          <Link to="/sleep" className="text-sm text-teal hover:text-teal-muted">
            See all
          </Link>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {sleepStories.slice(0, 4).map((story) => (
            <Link
              key={story.id}
              to={`/sleep/${story.id}`}
              className="group shrink-0 w-40 md:w-48"
            >
              <div className="aspect-square overflow-hidden rounded-2xl">
                <img
                  src={story.artwork}
                  alt=""
                  className="h-full w-full object-cover transition-transform group-hover:scale-105"
                />
              </div>
              <h3 className="mt-2 truncate text-sm font-medium text-neutral-warm">
                {story.title}
              </h3>
              <p className="text-xs text-neutral-subtle">{story.narrator}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Breathing */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-neutral-warm">Breathing exercises</h2>
          <Link to="/breathing" className="text-sm text-teal hover:text-teal-muted">
            See all
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {breathingPatterns.slice(0, 2).map((pattern) => (
            <Link key={pattern.id} to={`/breathing?pattern=${pattern.id}`}>
              <Card variant="interactive">
                <h3 className="font-medium text-neutral-warm">{pattern.name}</h3>
                <p className="mt-1 text-sm text-neutral-muted">{pattern.description}</p>
                <p className="mt-3 text-xs text-teal">
                  {pattern.inhale}s in · {pattern.exhale}s out
                </p>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
