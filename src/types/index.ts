export type Category =
  | 'meditation'
  | 'sleep'
  | 'breathing'
  | 'focus'
  | 'stress'
  | 'anxiety'
  | 'mindfulness'

export interface Instructor {
  id: string
  name: string
  avatar: string
  bio?: string
}

export interface Meditation {
  id: string
  title: string
  description: string
  duration: number
  category: Category
  instructor: Instructor
  artwork: string
  audioUrl: string
  trending?: boolean
  featured?: boolean
  tags: string[]
  progress?: number
}

export interface SleepStory {
  id: string
  title: string
  description: string
  duration: number
  category: string
  narrator: string
  artwork: string
  audioUrl: string
  featured?: boolean
  content?: string
}

export interface BreathingPattern {
  id: string
  name: string
  description: string
  inhale: number
  hold: number
  exhale: number
  holdAfter?: number
  cycles: number
}

export interface User {
  id: string
  name: string
  email: string
  avatar: string
  isPremium: boolean
  joinedAt: string
}

export interface ListeningHistory {
  id: string
  sessionId: string
  title: string
  artwork: string
  playedAt: string
  progress: number
  duration: number
}

export interface SavedSession {
  id: string
  sessionId: string
  title: string
  artwork: string
  savedAt: string
  type: 'meditation' | 'sleep' | 'focus'
}

export interface SubscriptionPlan {
  id: string
  name: string
  price: number
  interval: 'month' | 'year'
  features: string[]
  popular?: boolean
}

export interface AuthCredentials {
  email: string
  password: string
}

export interface RegisterData extends AuthCredentials {
  name: string
}

export interface PlayerTrack {
  id: string
  title: string
  subtitle: string
  artwork: string
  audioUrl: string
  duration: number
}

export interface ApiError {
  message: string
  code?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
}
