import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Play, Sparkles, Moon, Wind, Brain, Heart } from 'lucide-react'
import { Button, MeditationCard, Card } from '@/components'
import { meditations, sleepStories } from '@/services/mock-data'

const features = [
  { icon: Brain, title: 'Guided Meditation', desc: 'Expert-led sessions for every moment' },
  { icon: Moon, title: 'Sleep Stories', desc: 'Drift off with calming narratives' },
  { icon: Wind, title: 'Breathing', desc: 'Science-backed breathwork patterns' },
  { icon: Heart, title: 'Wellbeing', desc: 'Track progress and build habits' },
]

export function LandingPage() {
  const navigate = useNavigate()
  const featured = meditations.find((m) => m.featured)!
  const recommended = meditations.filter((m) => m.trending).slice(0, 4)

  return (
    <>
      {/* Hero */}
      <section className="safe-top relative flex min-h-[calc(100dvh-var(--height-header)-env(safe-area-inset-top,0px))] flex-col items-center justify-center px-5 pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="w-full max-w-3xl"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-accent/15"
          >
            <Sparkles className="h-7 w-7 text-sky-accent" />
          </motion.div>
          <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-6xl lg:text-7xl">
            <span className="text-gradient">Find your calm</span>
            <br />
            <span className="text-neutral-warm">in every breath</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base text-neutral-muted sm:text-lg md:text-xl">
            Premium mindfulness for meditation, sleep, and emotional wellbeing.
            Your sanctuary awaits.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" onClick={() => navigate('/register')}>
              Start free trial
            </Button>
            <Button variant="secondary" size="lg" onClick={() => navigate('/login')}>
              Sign in
            </Button>
          </div>
        </motion.div>

        {/* Floating ambient elements */}
        <motion.div
          className="pointer-events-none absolute left-[10%] top-[30%] h-2 w-2 rounded-full bg-teal/40"
          animate={{ y: [0, -20, 0], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="pointer-events-none absolute right-[15%] top-[40%] h-3 w-3 rounded-full bg-purple/30"
          animate={{ y: [0, 15, 0], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 5, repeat: Infinity }}
        />
      </section>

      {/* Featured meditation */}
      <section className="mx-auto max-w-[var(--width-desktop)] px-6 py-24 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-teal">Featured</p>
            <h2 className="mt-2 text-3xl font-semibold text-neutral-warm">Today's meditation</h2>
          </div>
          <Link to="/library" className="text-sm text-teal hover:text-teal-muted">
            View all →
          </Link>
        </div>
        <MeditationCard meditation={featured} variant="featured" />
      </section>

      {/* Features grid */}
      <section id="features" className="mx-auto max-w-[var(--width-desktop)] px-6 py-16 lg:px-8 scroll-mt-24">
        <h2 className="mb-12 text-center text-3xl font-semibold text-neutral-warm">
          Everything you need to unwind
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card variant="interactive" className="h-full text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-accent/15">
                  <Icon className="h-6 w-6 text-sky-accent" />
                </div>
                <h3 className="font-semibold text-neutral-warm">{title}</h3>
                <p className="mt-2 text-sm text-neutral-muted">{desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Recommendations */}
      <section className="mx-auto max-w-[var(--width-desktop)] px-6 py-16 lg:px-8">
        <h2 className="mb-8 text-3xl font-semibold text-neutral-warm">Recommended for you</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {recommended.map((m) => (
            <MeditationCard key={m.id} meditation={m} />
          ))}
        </div>
      </section>

      {/* Sleep preview */}
      <section id="sleep" className="mx-auto max-w-[var(--width-desktop)] px-6 py-16 lg:px-8 scroll-mt-24">
        <div className="overflow-hidden rounded-3xl glass">
          <div className="grid md:grid-cols-2">
            <div className="relative aspect-square md:aspect-auto">
              <img
                src={sleepStories[0]!.artwork}
                alt=""
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-navy/80 md:block hidden" />
            </div>
            <div className="flex flex-col justify-center p-8 md:p-12">
              <p className="text-sm font-medium uppercase tracking-wider text-purple-soft">
                Sleep Stories
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-neutral-warm">
                Rest deeply tonight
              </h2>
              <p className="mt-4 text-neutral-muted">
                Immersive narratives and soothing soundscapes designed to guide you
                into peaceful, restorative sleep.
              </p>
              <Button className="mt-8 w-fit" onClick={() => navigate('/sleep')}>
                <Moon className="h-4 w-4" />
                Explore sleep stories
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="premium" className="mx-auto max-w-[var(--width-desktop)] px-6 py-24 text-center lg:px-8 scroll-mt-24">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="rounded-3xl gradient-cinematic p-12 md:p-16"
        >
          <h2 className="text-3xl font-semibold text-neutral-warm md:text-4xl">
            Begin your journey to serenity
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-neutral-muted">
            Join thousands finding peace through daily mindfulness practice.
          </p>
          <Button size="lg" className="mt-8" onClick={() => navigate('/register')}>
            <Play className="h-4 w-4 fill-current" />
            Start your free trial
          </Button>
        </motion.div>
      </section>

      <footer className="border-t border-glass-border px-6 py-12 text-center text-sm text-neutral-subtle lg:hidden">
        <p>© 2026 Serenity. Crafted with care for your wellbeing.</p>
      </footer>
    </>
  )
}
