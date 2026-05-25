import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Crown, Sparkles } from 'lucide-react'
import { Button, Card } from '@/components'
import { subscriptionPlans } from '@/services/mock-data'
import { useAuthStore } from '@/store'
import { cn } from '@/utils'

export function SubscriptionPage() {
  const [selectedPlan, setSelectedPlan] = useState('premium-monthly')
  const updateUser = useAuthStore((s) => s.updateUser)

  const handleSubscribe = () => {
    updateUser({ isPremium: true })
  }

  return (
    <div className="mx-auto max-w-4xl space-y-10">
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-purple/20 to-teal/20">
          <Crown className="h-7 w-7 text-purple-soft" />
        </div>
        <h1 className="text-3xl font-semibold text-neutral-warm md:text-4xl">
          Unlock your full potential
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-neutral-muted">
          Premium gives you unlimited access to our entire library of meditations,
          sleep stories, and exclusive content.
        </p>
      </motion.section>

      {/* Plan cards */}
      <section className="grid gap-6 md:grid-cols-3">
        {subscriptionPlans.map((plan, i) => (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card
              variant={plan.popular ? 'elevated' : 'default'}
              className={cn(
                'relative h-full cursor-pointer transition-all',
                selectedPlan === plan.id && 'ring-2 ring-teal',
                plan.popular && 'border-teal/30',
              )}
              onClick={() => setSelectedPlan(plan.id)}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-sky-accent px-4 py-1 text-xs font-medium text-white">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-semibold text-neutral-warm">{plan.name}</h3>
              <div className="mt-4">
                <span className="text-4xl font-semibold text-neutral-warm">
                  ${plan.price}
                </span>
                {plan.price > 0 && (
                  <span className="text-neutral-subtle">/{plan.interval}</span>
                )}
              </div>
              <ul className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-neutral-muted">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                    {feature}
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>
        ))}
      </section>

      {/* Benefits comparison */}
      <section>
        <h2 className="mb-6 text-xl font-semibold text-neutral-warm">Premium benefits</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { title: 'Unlimited access', desc: 'Every meditation, sleep story, and soundscape' },
            { title: 'Offline mode', desc: 'Download sessions for anywhere, anytime' },
            { title: 'Personalized paths', desc: 'AI-curated recommendations just for you' },
            { title: 'Progress insights', desc: 'Track streaks, minutes, and milestones' },
            { title: 'Exclusive content', desc: 'Masterclasses from world-renowned teachers' },
            { title: 'Ad-free experience', desc: 'Pure, uninterrupted calm' },
          ].map(({ title, desc }) => (
            <Card key={title} variant="flat" padding="sm">
              <div className="flex items-start gap-3">
                <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
                <div>
                  <p className="font-medium text-neutral-warm">{title}</p>
                  <p className="text-sm text-neutral-muted">{desc}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <div className="text-center">
        <Button size="lg" variant="premium" onClick={handleSubscribe}>
          <Crown className="h-5 w-5" />
          Start 7-day free trial
        </Button>
        <p className="mt-4 text-sm text-neutral-subtle">
          Cancel anytime. No commitment required.
        </p>
      </div>
    </div>
  )
}
