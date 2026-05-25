import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { PlayerTrack, User } from '@/types'

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  login: (user: User, token: string) => void
  logout: () => void
  updateUser: (updates: Partial<User>) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      login: (user, token) => set({ user, token, isAuthenticated: true }),
      logout: () => set({ user: null, token: null, isAuthenticated: false }),
      updateUser: (updates) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...updates } : null,
        })),
    }),
    { name: 'serenity-auth' },
  ),
)

interface PlayerState {
  track: PlayerTrack | null
  isPlaying: boolean
  currentTime: number
  duration: number
  volume: number
  isFullscreen: boolean
  isExpanded: boolean
  setTrack: (track: PlayerTrack) => void
  play: () => void
  pause: () => void
  toggle: () => void
  setCurrentTime: (time: number) => void
  setDuration: (duration: number) => void
  setVolume: (volume: number) => void
  setFullscreen: (value: boolean) => void
  setExpanded: (value: boolean) => void
  clear: () => void
}

export const usePlayerStore = create<PlayerState>((set) => ({
  track: null,
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 0.8,
  isFullscreen: false,
  isExpanded: false,
  setTrack: (track) => set({ track, currentTime: 0, isPlaying: true, isExpanded: true }),
  play: () => set({ isPlaying: true }),
  pause: () => set({ isPlaying: false }),
  toggle: () => set((s) => ({ isPlaying: !s.isPlaying })),
  setCurrentTime: (currentTime) => set({ currentTime }),
  setDuration: (duration) => set({ duration }),
  setVolume: (volume) => set({ volume }),
  setFullscreen: (isFullscreen) => set({ isFullscreen }),
  setExpanded: (isExpanded) => set({ isExpanded }),
  clear: () =>
    set({
      track: null,
      isPlaying: false,
      currentTime: 0,
      duration: 0,
      isFullscreen: false,
      isExpanded: false,
    }),
}))

interface PreferencesState {
  reducedMotion: boolean
  autoPlayNext: boolean
  dailyReminder: boolean
  reminderTime: string
  setReducedMotion: (value: boolean) => void
  setAutoPlayNext: (value: boolean) => void
  setDailyReminder: (value: boolean) => void
  setReminderTime: (time: string) => void
}

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      reducedMotion: false,
      autoPlayNext: true,
      dailyReminder: false,
      reminderTime: '08:00',
      setReducedMotion: (reducedMotion) => set({ reducedMotion }),
      setAutoPlayNext: (autoPlayNext) => set({ autoPlayNext }),
      setDailyReminder: (dailyReminder) => set({ dailyReminder }),
      setReminderTime: (reminderTime) => set({ reminderTime }),
    }),
    { name: 'serenity-preferences' },
  ),
)

interface UIState {
  isMobileMenuOpen: boolean
  activeModal: string | null
  setMobileMenuOpen: (open: boolean) => void
  openModal: (id: string) => void
  closeModal: () => void
}

export const useUIStore = create<UIState>((set) => ({
  isMobileMenuOpen: false,
  activeModal: null,
  setMobileMenuOpen: (isMobileMenuOpen) => set({ isMobileMenuOpen }),
  openModal: (activeModal) => set({ activeModal }),
  closeModal: () => set({ activeModal: null }),
}))
