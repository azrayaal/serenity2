import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  CategoryPill,
  SearchBar,
  MeditationCard,
  LoadingState,
  ErrorState,
  EmptyState,
} from '@/components'
import { useMeditations } from '@/hooks'
import { categories } from '@/services/mock-data'
import { Library as LibraryIcon } from 'lucide-react'
import type { Category } from '@/types'

export function LibraryPage() {
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all')
  const [search, setSearch] = useState('')

  const { data, isLoading, error, refetch } = useMeditations({
    category: activeCategory === 'all' ? undefined : activeCategory,
    search: search || undefined,
  })

  const { data: trending } = useMeditations({ trending: true })

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-semibold text-neutral-warm">Meditation Library</h1>
        <p className="mt-2 text-neutral-muted">
          Explore guided sessions for every mood and moment
        </p>
      </motion.div>

      <SearchBar
        placeholder="Search meditations..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onClear={() => setSearch('')}
      />

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((cat) => (
          <CategoryPill
            key={cat.id}
            active={activeCategory === cat.id}
            onClick={() => setActiveCategory(cat.id)}
          >
            {cat.label}
          </CategoryPill>
        ))}
      </div>

      {/* Trending section */}
      {!search && activeCategory === 'all' && trending?.data.length ? (
        <section>
          <h2 className="mb-4 text-lg font-semibold text-neutral-warm">Trending now</h2>
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {trending.data.map((m) => (
              <div key={m.id} className="w-40 shrink-0 md:w-48">
                <MeditationCard meditation={m} />
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Results */}
      <section>
        {isLoading ? (
          <LoadingState message="Finding sessions..." />
        ) : error ? (
          <ErrorState onRetry={() => refetch()} />
        ) : !data?.data.length ? (
          <EmptyState
            icon={<LibraryIcon className="h-12 w-12" />}
            title="No meditations found"
            description="Try adjusting your search or filters"
          />
        ) : (
          <>
            <p className="mb-4 text-sm text-neutral-subtle">
              {data.total} session{data.total !== 1 ? 's' : ''}
            </p>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 md:gap-6">
              {data.data.map((m) => (
                <MeditationCard key={m.id} meditation={m} />
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  )
}
