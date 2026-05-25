import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Settings,
  Bookmark,
  Clock,
  Crown,
  LogOut,
  ChevronRight,
} from 'lucide-react'
import {
  Card,
  Button,
  Tabs,
  TabPanel,
  ProgressRing,
  LoadingState,
} from '@/components'
import {
  useUserProfile,
  useListeningHistory,
  useSavedSessions,
} from '@/hooks'
import { useAuthStore, usePreferencesStore } from '@/store'
import { formatDuration } from '@/utils'

export function ProfilePage() {
  const { user, logout } = useAuthStore()
  const { data: profile } = useUserProfile()
  const { data: history, isLoading: historyLoading } = useListeningHistory()
  const { data: saved, isLoading: savedLoading } = useSavedSessions()
  const [activeTab, setActiveTab] = useState('history')

  const displayUser = profile ?? user

  const tabs = [
    { id: 'history', label: 'History' },
    { id: 'saved', label: 'Saved' },
    { id: 'preferences', label: 'Preferences' },
  ]

  const totalMinutes =
    history?.reduce((acc, h) => acc + (h.progress / 100) * (h.duration / 60), 0) ?? 0

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      {/* Profile header */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <img
          src={displayUser?.avatar}
          alt=""
          className="mx-auto h-24 w-24 rounded-full object-cover ring-4 ring-teal/20"
        />
        <h1 className="mt-4 text-2xl font-semibold text-neutral-warm">{displayUser?.name}</h1>
        <p className="text-neutral-muted">{displayUser?.email}</p>
        {displayUser?.isPremium ? (
          <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-purple/20 px-3 py-1 text-xs font-medium text-purple-soft">
            <Crown className="h-3 w-3" />
            Premium Member
          </span>
        ) : (
          <Link to="/subscription" className="mt-4 inline-block">
            <Button variant="premium" size="sm">
              <Crown className="h-4 w-4" />
              Upgrade to Premium
            </Button>
          </Link>
        )}
      </motion.section>

      {/* Stats */}
      <section className="grid grid-cols-3 gap-4">
        {[
          { label: 'Minutes', value: Math.round(totalMinutes), icon: Clock },
          { label: 'Sessions', value: history?.length ?? 0, icon: Bookmark },
          { label: 'Streak', value: 7, icon: Crown },
        ].map(({ label, value, icon: Icon }) => (
          <Card key={label} variant="flat" padding="sm" className="text-center">
            <Icon className="mx-auto h-5 w-5 text-teal" />
            <p className="mt-2 text-2xl font-semibold text-neutral-warm">{value}</p>
            <p className="text-xs text-neutral-subtle">{label}</p>
          </Card>
        ))}
      </section>

      {/* Progress overview */}
      <Card variant="flat">
        <div className="flex items-center gap-6">
          <div className="relative shrink-0">
            <ProgressRing progress={68} size={80} strokeWidth={4} />
            <span className="absolute inset-0 flex items-center justify-center text-sm font-medium text-teal">
              68%
            </span>
          </div>
          <div>
            <h2 className="font-semibold text-neutral-warm">Weekly goal</h2>
            <p className="mt-1 text-sm text-neutral-muted">
              You've completed 4 of 7 sessions this week. Keep going!
            </p>
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <section>
        <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

        <TabPanel id="history" activeTab={activeTab}>
          {historyLoading ? (
            <LoadingState />
          ) : (
            <div className="space-y-2">
              {history?.map((item) => (
                <Link
                  key={item.id}
                  to={`/meditation/${item.sessionId}`}
                  className="flex items-center gap-4 rounded-2xl p-3 transition-colors hover:bg-surface"
                >
                  <img
                    src={item.artwork}
                    alt=""
                    className="h-14 w-14 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-neutral-warm">{item.title}</p>
                    <p className="text-sm text-neutral-subtle">
                      {item.progress}% complete · {formatDuration(item.duration)}
                    </p>
                  </div>
                  <ChevronRight className="h-5 w-5 text-neutral-subtle" />
                </Link>
              ))}
            </div>
          )}
        </TabPanel>

        <TabPanel id="saved" activeTab={activeTab}>
          {savedLoading ? (
            <LoadingState />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {saved?.map((item) => (
                <Link key={item.id} to={`/meditation/${item.sessionId}`}>
                  <Card variant="interactive" padding="sm">
                    <img
                      src={item.artwork}
                      alt=""
                      className="mb-3 h-32 w-full rounded-xl object-cover"
                    />
                    <p className="font-medium text-neutral-warm">{item.title}</p>
                    <p className="text-xs text-neutral-subtle capitalize">{item.type}</p>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </TabPanel>

        <TabPanel id="preferences" activeTab={activeTab}>
          <PreferencesPanel />
        </TabPanel>
      </section>

      <Button variant="ghost" className="w-full text-red-400 hover:text-red-300" onClick={logout}>
        <LogOut className="h-4 w-4" />
        Sign out
      </Button>
    </div>
  )
}

function PreferencesPanel() {
  const {
    reducedMotion,
    autoPlayNext,
    dailyReminder,
    reminderTime,
    setReducedMotion,
    setAutoPlayNext,
    setDailyReminder,
    setReminderTime,
  } = usePreferencesStore()

  const toggles = [
    {
      label: 'Reduce motion',
      desc: 'Minimize animations for accessibility',
      value: reducedMotion,
      onChange: setReducedMotion,
    },
    {
      label: 'Auto-play next',
      desc: 'Automatically play recommended sessions',
      value: autoPlayNext,
      onChange: setAutoPlayNext,
    },
    {
      label: 'Daily reminder',
      desc: 'Get a gentle nudge to meditate',
      value: dailyReminder,
      onChange: setDailyReminder,
    },
  ]

  return (
    <div className="space-y-4">
      {toggles.map(({ label, desc, value, onChange }) => (
        <Card key={label} variant="flat" padding="sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-neutral-warm">{label}</p>
              <p className="text-sm text-neutral-muted">{desc}</p>
            </div>
            <button
              role="switch"
              aria-checked={value}
              onClick={() => onChange(!value)}
              className={`relative h-7 w-12 rounded-full transition-colors ${
                value ? 'bg-teal' : 'bg-surface-hover'
              }`}
            >
              <span
                className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform ${
                  value ? 'left-[22px]' : 'left-0.5'
                }`}
              />
            </button>
          </div>
        </Card>
      ))}

      {dailyReminder && (
        <Card variant="flat" padding="sm">
          <label className="flex items-center justify-between">
            <span className="font-medium text-neutral-warm">Reminder time</span>
            <input
              type="time"
              value={reminderTime}
              onChange={(e) => setReminderTime(e.target.value)}
              className="rounded-xl bg-surface px-3 py-2 text-neutral-warm"
            />
          </label>
        </Card>
      )}

      <Card variant="flat" padding="sm">
        <div className="flex items-center gap-3">
          <Settings className="h-5 w-5 text-neutral-subtle" />
          <div>
            <p className="font-medium text-neutral-warm">App version</p>
            <p className="text-sm text-neutral-muted">Serenity 1.0.0</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
