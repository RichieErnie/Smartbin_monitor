import { Outlet, Navigate } from 'react-router-dom'
import { useSmartBinStore } from '../store/useSmartBinStore'
import Sidebar from './Sidebar'

export default function CollectorLayout() {
  const currentUser = useSmartBinStore((state) => state.currentUser)

  if (!currentUser) return <Navigate to="/login" />

  if (currentUser.role !== 'collector') {
    return <Navigate to={
      currentUser.role === 'admin' ? '/admin/dashboard' : '/'
    } />
  }

  return (
    <div className="flex h-screen bg-[var(--bg-primary)] overflow-hidden">
      <Sidebar role="collector" />
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  )
}