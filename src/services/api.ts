import type {
  AuthCredentials,
  ListeningHistory,
  Meditation,
  PaginatedResponse,
  RegisterData,
  SavedSession,
  SleepStory,
  User,
} from '@/types'
import {
  meditations,
  mockUser,
  sleepStories,
} from '@/services/mock-data'
import { DEMO_CREDENTIALS } from '@/config/navigation'
import { delay } from '@/utils'

const API_DELAY = 400

class ApiClient {
  async get<T>(endpoint: string): Promise<T> {
    await delay(API_DELAY)
    return this.handleMockGet(endpoint) as T
  }

  async post<T>(endpoint: string, body?: unknown): Promise<T> {
    await delay(API_DELAY)
    return this.handleMockPost(endpoint, body) as T
  }

  private handleMockGet(endpoint: string): unknown {
    // Detail routes must be checked before list routes
    if (endpoint.match(/^\/meditations\/[\w-]+$/)) {
      const id = endpoint.split('/').pop()
      return meditations.find((m) => m.id === id) ?? null
    }

    if (endpoint === '/meditations' || endpoint.startsWith('/meditations?')) {
      const params = new URLSearchParams(endpoint.split('?')[1] ?? '')
      const category = params.get('category')
      const search = params.get('search')?.toLowerCase()
      const trending = params.get('trending') === 'true'
      const featured = params.get('featured') === 'true'

      let filtered = [...meditations]

      if (category && category !== 'all') {
        filtered = filtered.filter((m) => m.category === category)
      }
      if (search) {
        filtered = filtered.filter(
          (m) =>
            m.title.toLowerCase().includes(search) ||
            m.tags.some((t) => t.includes(search)),
        )
      }
      if (trending) filtered = filtered.filter((m) => m.trending)
      if (featured) filtered = filtered.filter((m) => m.featured)

      return { data: filtered, total: filtered.length, page: 1, pageSize: 20 }
    }

    if (endpoint.match(/^\/sleep-stories\/[\w-]+$/)) {
      const id = endpoint.split('/').pop()
      return sleepStories.find((s) => s.id === id) ?? null
    }

    if (endpoint === '/sleep-stories' || endpoint.startsWith('/sleep-stories?')) {
      return { data: sleepStories, total: sleepStories.length, page: 1, pageSize: 20 }
    }

    if (endpoint === '/user/profile') return mockUser

    if (endpoint === '/user/history') {
      const history: ListeningHistory[] = meditations.slice(0, 4).map((m, i) => ({
        id: `hist-${i}`,
        sessionId: m.id,
        title: m.title,
        artwork: m.artwork,
        playedAt: new Date(Date.now() - i * 86400000).toISOString(),
        progress: m.progress ?? Math.floor(Math.random() * 80),
        duration: m.duration,
      }))
      return history
    }

    if (endpoint === '/user/saved') {
      const saved: SavedSession[] = meditations.slice(0, 3).map((m, i) => ({
        id: `saved-${i}`,
        sessionId: m.id,
        title: m.title,
        artwork: m.artwork,
        savedAt: new Date(Date.now() - i * 172800000).toISOString(),
        type: 'meditation' as const,
      }))
      return saved
    }

    throw new Error(`Unknown endpoint: ${endpoint}`)
  }

  private handleMockPost(endpoint: string, body?: unknown): unknown {
    if (endpoint === '/auth/login') {
      const creds = body as AuthCredentials
      const valid =
        creds.email === DEMO_CREDENTIALS.email &&
        creds.password === DEMO_CREDENTIALS.password
      if (!valid) {
        throw new Error('Invalid credentials')
      }
      return {
        user: { ...mockUser, email: DEMO_CREDENTIALS.email },
        token: 'mock-jwt-token',
      }
    }
    if (endpoint === '/auth/register') {
      const data = body as RegisterData
      return {
        user: { ...mockUser, name: data.name, email: data.email },
        token: 'mock-jwt-token',
      }
    }
    if (endpoint === '/auth/forgot-password') {
      return { message: 'Reset link sent to your email' }
    }
    return null
  }
}

export const apiClient = new ApiClient()

export const meditationService = {
  getAll: (params?: { category?: string; search?: string; trending?: boolean; featured?: boolean }) => {
    const query = new URLSearchParams()
    if (params?.category) query.set('category', params.category)
    if (params?.search) query.set('search', params.search)
    if (params?.trending) query.set('trending', 'true')
    if (params?.featured) query.set('featured', 'true')
    const qs = query.toString()
    return apiClient.get<PaginatedResponse<Meditation>>(`/meditations${qs ? `?${qs}` : ''}`)
  },
  getById: (id: string) => apiClient.get<Meditation | null>(`/meditations/${id}`),
}

export const sleepService = {
  getAll: () => apiClient.get<PaginatedResponse<SleepStory>>('/sleep-stories'),
  getById: (id: string) => apiClient.get<SleepStory | null>(`/sleep-stories/${id}`),
}

export const userService = {
  getProfile: () => apiClient.get<User>('/user/profile'),
  getHistory: () => apiClient.get<ListeningHistory[]>('/user/history'),
  getSaved: () => apiClient.get<SavedSession[]>('/user/saved'),
}

export const authService = {
  login: (credentials: AuthCredentials) =>
    apiClient.post<{ user: User; token: string }>('/auth/login', credentials),
  register: (data: RegisterData) =>
    apiClient.post<{ user: User; token: string }>('/auth/register', data),
  forgotPassword: (email: string) =>
    apiClient.post<{ message: string }>('/auth/forgot-password', { email }),
}
