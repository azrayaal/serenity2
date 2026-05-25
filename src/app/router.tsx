import { lazy, Suspense } from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'
import { AppLayout, AuthLayout, LandingLayout } from '@/layouts'
import { LoadingState } from '@/components'
import { useAuthStore } from '@/store'
import type { ReactNode } from 'react'

const LandingPage = lazy(() =>
  import('@/pages/LandingPage').then((m) => ({ default: m.LandingPage })),
)
const LoginPage = lazy(() =>
  import('@/pages/AuthPages').then((m) => ({ default: m.LoginPage })),
)
const RegisterPage = lazy(() =>
  import('@/pages/AuthPages').then((m) => ({ default: m.RegisterPage })),
)
const ForgotPasswordPage = lazy(() =>
  import('@/pages/AuthPages').then((m) => ({ default: m.ForgotPasswordPage })),
)
const DashboardPage = lazy(() =>
  import('@/pages/DashboardPage').then((m) => ({ default: m.DashboardPage })),
)
const LibraryPage = lazy(() =>
  import('@/pages/LibraryPage').then((m) => ({ default: m.LibraryPage })),
)
const MeditationDetailPage = lazy(() =>
  import('@/pages/MeditationDetailPage').then((m) => ({ default: m.MeditationDetailPage })),
)
const SleepStoriesPage = lazy(() =>
  import('@/pages/SleepStoriesPage').then((m) => ({ default: m.SleepStoriesPage })),
)
const SleepStoryDetailPage = lazy(() =>
  import('@/pages/SleepStoriesPage').then((m) => ({ default: m.SleepStoryDetailPage })),
)
const BreathingPage = lazy(() =>
  import('@/pages/BreathingPage').then((m) => ({ default: m.BreathingPage })),
)
const ProfilePage = lazy(() =>
  import('@/pages/ProfilePage').then((m) => ({ default: m.ProfilePage })),
)
const SubscriptionPage = lazy(() =>
  import('@/pages/SubscriptionPage').then((m) => ({ default: m.SubscriptionPage })),
)

function LazyPage({ children }: { children: ReactNode }) {
  return <Suspense fallback={<LoadingState />}>{children}</Suspense>
}

function ProtectedRoute({ children }: { children: ReactNode }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return <>{children}</>
}

function GuestRoute({ children }: { children: ReactNode }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  if (isAuthenticated) return <Navigate to="/dashboard" replace />
  return <>{children}</>
}

export const router = createBrowserRouter([
  {
    element: <LandingLayout />,
    children: [
      {
        index: true,
        element: (
          <LazyPage>
            <LandingPage />
          </LazyPage>
        ),
      },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      {
        path: 'login',
        element: (
          <LazyPage>
            <GuestRoute>
              <LoginPage />
            </GuestRoute>
          </LazyPage>
        ),
      },
      {
        path: 'register',
        element: (
          <LazyPage>
            <GuestRoute>
              <RegisterPage />
            </GuestRoute>
          </LazyPage>
        ),
      },
      {
        path: 'forgot-password',
        element: (
          <LazyPage>
            <ForgotPasswordPage />
          </LazyPage>
        ),
      },
    ],
  },
  {
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: 'dashboard',
        element: (
          <LazyPage>
            <DashboardPage />
          </LazyPage>
        ),
      },
      {
        path: 'library',
        element: (
          <LazyPage>
            <LibraryPage />
          </LazyPage>
        ),
      },
      {
        path: 'meditation/:id',
        element: (
          <LazyPage>
            <MeditationDetailPage />
          </LazyPage>
        ),
      },
      {
        path: 'sleep',
        element: (
          <LazyPage>
            <SleepStoriesPage />
          </LazyPage>
        ),
      },
      {
        path: 'sleep/:id',
        element: (
          <LazyPage>
            <SleepStoryDetailPage />
          </LazyPage>
        ),
      },
      {
        path: 'breathing',
        element: (
          <LazyPage>
            <BreathingPage />
          </LazyPage>
        ),
      },
      {
        path: 'profile',
        element: (
          <LazyPage>
            <ProfilePage />
          </LazyPage>
        ),
      },
      {
        path: 'subscription',
        element: (
          <LazyPage>
            <SubscriptionPage />
          </LazyPage>
        ),
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
])
