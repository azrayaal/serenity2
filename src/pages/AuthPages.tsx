import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { Button, Input, Card } from '@/components'
import { authService } from '@/services/api'
import { DEMO_CREDENTIALS } from '@/config/navigation'
import { useAuthStore } from '@/store'

export function LoginPage() {
  const navigate = useNavigate()
  const login = useAuthStore((s) => s.login)
  const [email, setEmail] = useState<string>(DEMO_CREDENTIALS.email)
  const [password, setPassword] = useState<string>(DEMO_CREDENTIALS.password)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { user, token } = await authService.login({ email, password })
      login(user, token)
      navigate('/dashboard')
    } catch {
      setError('Invalid credentials. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-md"
    >
      <Card className="p-8">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-teal/10">
            <Sparkles className="h-6 w-6 text-teal" />
          </div>
          <h1 className="text-2xl font-semibold text-neutral-warm">Welcome back</h1>
          <p className="mt-2 text-sm text-neutral-muted">Sign in to continue your practice</p>
        </div>

        <div className="mb-6 rounded-2xl border border-sky-accent/25 bg-sky-mist/80 px-4 py-3 text-sm">
          <p className="font-medium text-neutral-warm">Akun demo</p>
          <p className="mt-1 text-neutral-muted">
            Email: <span className="text-sky-accent">{DEMO_CREDENTIALS.email}</span>
          </p>
          <p className="text-neutral-muted">
            Password: <span className="text-sky-accent">{DEMO_CREDENTIALS.password}</span>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />
          {error && <p className="text-sm text-red-400">{error}</p>}
          <div className="text-right">
            <Link to="/forgot-password" className="text-sm text-teal hover:text-teal-muted">
              Forgot password?
            </Link>
          </div>
          <Button type="submit" className="w-full" isLoading={loading}>
            Sign in
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-neutral-muted">
          Don't have an account?{' '}
          <Link to="/register" className="text-teal hover:text-teal-muted">
            Create one
          </Link>
        </p>
      </Card>
    </motion.div>
  )
}

export function RegisterPage() {
  const navigate = useNavigate()
  const login = useAuthStore((s) => s.login)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { user, token } = await authService.register({ name, email, password })
      login(user, token)
      navigate('/dashboard')
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-md"
    >
      <Card className="p-8">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-teal/10">
            <Sparkles className="h-6 w-6 text-teal" />
          </div>
          <h1 className="text-2xl font-semibold text-neutral-warm">Create your account</h1>
          <p className="mt-2 text-sm text-neutral-muted">Start your mindfulness journey today</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            hint="At least 8 characters"
            required
          />
          <Button type="submit" className="w-full" isLoading={loading}>
            Create account
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-neutral-muted">
          Already have an account?{' '}
          <Link to="/login" className="text-teal hover:text-teal-muted">
            Sign in
          </Link>
        </p>
      </Card>
    </motion.div>
  )
}

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await authService.forgotPassword(email)
    setSent(true)
    setLoading(false)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-md"
    >
      <Card className="p-8">
        <h1 className="text-2xl font-semibold text-neutral-warm">Reset password</h1>
        <p className="mt-2 text-sm text-neutral-muted">
          {sent
            ? 'Check your email for a reset link.'
            : "Enter your email and we'll send you a reset link."}
        </p>

        {!sent && (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Button type="submit" className="w-full" isLoading={loading}>
              Send reset link
            </Button>
          </form>
        )}

        <p className="mt-6 text-center text-sm">
          <Link to="/login" className="text-teal hover:text-teal-muted">
            Back to sign in
          </Link>
        </p>
      </Card>
    </motion.div>
  )
}
