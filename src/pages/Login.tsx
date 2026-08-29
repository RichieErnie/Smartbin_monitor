import { useNavigate, Navigate } from 'react-router-dom'
import { useForm }               from 'react-hook-form'
import { zodResolver }           from '@hookform/resolvers/zod'
import { z }                     from 'zod'
import { useSmartBinStore }      from '../store/useSmartBinStore'

const loginSchema = z.object({
  email:    z.string().email('Please enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

type LoginFormData = z.infer<typeof loginSchema>

export default function Login() {
  const navigate    = useNavigate()
  const login       = useSmartBinStore((state) => state.login)
  const currentUser = useSmartBinStore((state) => state.currentUser)

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  if (currentUser) {
    if (currentUser.role === 'admin')     return <Navigate to="/admin/dashboard" />
    if (currentUser.role === 'collector') return <Navigate to="/collector/dashboard" />
    return <Navigate to="/" />
  }

  const onSubmit = (data: LoginFormData) => {
    const success = login(data.email, data.password)

    if (!success) {
      setError('email', { message: 'Invalid email or password' })
      return
    }

    const user = useSmartBinStore.getState().currentUser
    if (user?.role === 'admin')     navigate('/admin/dashboard')
    if (user?.role === 'collector') navigate('/collector/dashboard')
    if (user?.role === 'public')    navigate('/')
  }

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-10">
          <p className="text-5xl mb-4">🗑️</p>
          <h1 className="text-primary text-2xl font-bold">SmartBin Monitor</h1>
          <p className="text-secondary text-sm mt-1">
            IoT Waste Management System — FUTA
          </p>
        </div>

        <div className="bg-[var(--bg-surface)] border border-border rounded-xl p-8">

          <h2 className="text-primary font-semibold text-lg mb-6">
            Sign in to your account
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

            <div>
              <label className="text-secondary text-xs font-semibold uppercase tracking-widest mb-2 block">
                Email Address
              </label>
              <input
                {...register('email')}
                type="email"
                placeholder="you@smartbin.com"
                className="w-full bg-[var(--bg-input)] border border-border rounded-lg px-4 py-3 text-primary placeholder:text-muted text-sm focus:outline-none focus:border-accent transition-colors"
              />
              {errors.email && (
                <p className="text-red-400 text-xs mt-1.5">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="text-secondary text-xs font-semibold uppercase tracking-widest mb-2 block">
                Password
              </label>
              <input
                {...register('password')}
                type="password"
                placeholder="••••••••"
                className="w-full bg-[var(--bg-input)] border border-border rounded-lg px-4 py-3 text-primary placeholder:text-muted text-sm focus:outline-none focus:border-accent transition-colors"
              />
              {errors.password && (
                <p className="text-red-400 text-xs mt-1.5">{errors.password.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-accent text-white font-semibold py-3 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 text-sm"
            >
              {isSubmitting ? 'Signing in...' : 'Sign In'}
            </button>

          </form>

          {/* Quick login — all three roles */}
          <div className="mt-6 p-4 bg-[var(--bg-card)] rounded-lg border border-border">
            <p className="text-muted text-xs font-semibold uppercase tracking-widest mb-3">
              Quick Login
            </p>
            <div className="space-y-2">
              {[
                { label: 'Admin',     subtitle: 'Full system access',     email: 'admin@smartbin.com',     password: 'admin123'     },
                { label: 'Collector', subtitle: 'Field operations access', email: 'collector@smartbin.com', password: 'collector123' },
                { label: 'Public',    subtitle: 'View bin status',         email: 'user@smartbin.com',      password: 'user123'      },
              ].map((cred) => (
                <button
                  key={cred.label}
                  onClick={() => {
                    const success = login(cred.email, cred.password)
                    if (success) {
                      const user = useSmartBinStore.getState().currentUser
                      if (user?.role === 'admin')     navigate('/admin/dashboard')
                      if (user?.role === 'collector') navigate('/collector/dashboard')
                      if (user?.role === 'public')    navigate('/')
                    }
                  }}
                  className="w-full text-left px-3 py-2.5 bg-[var(--bg-surface)] border border-border rounded-lg hover:border-accent/40 transition-colors"
                >
                  <p className="text-primary text-xs font-semibold">{cred.label}</p>
                  <p className="text-muted text-xs">{cred.subtitle}</p>
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}