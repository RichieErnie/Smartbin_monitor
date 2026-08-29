import { useNavigate } from 'react-router-dom'

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] flex items-center justify-center">
      <div className="text-center">
        <p className="text-8xl mb-4">🗑️</p>
        <h1 className="text-primary text-2xl font-bold mb-2">Page Not Found</h1>
        <p className="text-secondary text-sm mb-6">
          This page doesn't exist or you don't have access.
        </p>
        <button
          onClick={() => navigate('/')}
          className="bg-accent text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
        >
          Go Home
        </button>
      </div>
    </div>
  )
}