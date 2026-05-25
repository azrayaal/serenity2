import { useQuery } from '@tanstack/react-query'
import { meditationService, sleepService, userService } from '@/services/api'

export function useMeditations(params?: {
  category?: string
  search?: string
  trending?: boolean
  featured?: boolean
}) {
  return useQuery({
    queryKey: ['meditations', params],
    queryFn: () => meditationService.getAll(params),
  })
}

export function useMeditation(id: string) {
  return useQuery({
    queryKey: ['meditation', id],
    queryFn: () => meditationService.getById(id),
    enabled: !!id,
  })
}

export function useSleepStories() {
  return useQuery({
    queryKey: ['sleep-stories'],
    queryFn: () => sleepService.getAll(),
  })
}

export function useSleepStory(id: string) {
  return useQuery({
    queryKey: ['sleep-story', id],
    queryFn: () => sleepService.getById(id),
    enabled: !!id,
  })
}

export function useUserProfile() {
  return useQuery({
    queryKey: ['user-profile'],
    queryFn: () => userService.getProfile(),
  })
}

export function useListeningHistory() {
  return useQuery({
    queryKey: ['listening-history'],
    queryFn: () => userService.getHistory(),
  })
}

export function useSavedSessions() {
  return useQuery({
    queryKey: ['saved-sessions'],
    queryFn: () => userService.getSaved(),
  })
}
