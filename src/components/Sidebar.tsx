import { useState, useEffect }  from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, Trash2, Users, Bell,
  BarChart2, Settings, ChevronLeft,
  ChevronRight, LogOut, CheckCircle,
  Menu, X
} from 'lucide-react'
import { useSmartBinStore } from '../store/useSmartBinStore'

const SIDEBAR_ITEMS = [
  { label: 'Dashboard',  icon: LayoutDashboard, path: 'dashboard',  roles: ['admin', 'collector'] },
  { label: 'Bins',       icon: Trash2,          path: 'bins',       roles: ['admin']              },
  { label: 'Collectors', icon: Users,           path: 'collectors', roles: ['admin']              },
  { label: 'Alerts',     icon: Bell,            path: 'alerts',     roles: ['admin']              },
  { label: 'Analytics',  icon: BarChart2,       path: 'analytics',  roles: ['admin']              },
  { label: 'Disposals',  icon: CheckCircle,     path: 'disposals',  roles: ['collector']          },
  { label: 'Settings',   icon: Settings,        path: 'settings',   roles: ['admin']              },
]

interface SidebarProps {
  role: 'admin' | 'collector'
}

export default function Sidebar({ role }: SidebarProps) {
  const navigate     = useNavigate()
  const location     = useLocation()
  const logout       = useSmartBinStore((state) => state.logout)
  const currentUser  = useSmartBinStore((state) => state.currentUser)
  const isDark       = useSmartBinStore((state) => state.isDark)
  const toggleTheme  = useSmartBinStore((state) => state.toggleTheme)

  const [isCollapsed,  setIsCollapsed]  = useState(false)
  const [mobileOpen,   setMobileOpen]   = useState(false)

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const basePath     = role === 'admin' ? '/admin' : '/collector'
  const visibleItems = SIDEBAR_ITEMS.filter(item => item.roles.includes(role))

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const NavItems = () => (
    <>
      {/* ── Logo ── */}
      <div className={`flex items-center gap-3 px-4 py-5 border-b border-border ${
        isCollapsed ? 'justify-center' : ''
      }`}>
        <span className="text-2xl shrink-0">🗑️</span>
        {!isCollapsed && (
          <div>
            <p className="text-primary font-bold text-sm leading-tight">SmartBin</p>
            <p className="text-muted text-xs">Monitor</p>
          </div>
        )}
      </div>

      {/* ── Nav items ── */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-visible">
        {visibleItems.map((item) => {
          const Icon     = item.icon
          const fullPath = `${basePath}/${item.path}`
          const isActive = location.pathname === fullPath

          return (
            <button
              key={item.path}
              onClick={() => navigate(fullPath)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-150 relative group ${
                isActive
                  ? 'bg-accent/10 text-accent'
                  : 'text-secondary hover:bg-[var(--bg-surface)] hover:text-primary'
              }`}
            >
              {isActive && (
                <span className="absolute left-0 top-1 bottom-1 w-0.5 bg-accent rounded-full" />
              )}
              <Icon size={18} className={isActive ? 'text-accent' : 'text-muted group-hover:text-primary'} />
              {!isCollapsed && (
                <span className="font-medium">{item.label}</span>
              )}
              {isCollapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-[var(--bg-surface)] border border-border rounded text-xs text-primary whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                  {item.label}
                </div>
              )}
            </button>
          )
        })}
      </nav>

      {/* ── Bottom ── */}
      <div className="px-3 py-4 border-t border-border space-y-1">
        <button
          onClick={toggleTheme}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-secondary hover:bg-[var(--bg-surface)] hover:text-primary transition-all"
        >
          <span className="text-base">{isDark ? '☀️' : '🌙'}</span>
          {!isCollapsed && (
            <span className="font-medium">{isDark ? 'Light Mode' : 'Dark Mode'}</span>
          )}
        </button>

        {!isCollapsed && currentUser && (
          <div className="px-3 py-2.5 rounded-lg bg-[var(--bg-surface)] border border-border">
            <p className="text-primary text-sm font-medium truncate">{currentUser.name}</p>
            <p className="text-muted text-xs truncate capitalize">{currentUser.role}</p>
          </div>
        )}

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-red-400 hover:bg-red-500/10 transition-all"
        >
          <LogOut size={18} />
          {!isCollapsed && <span className="font-medium">Sign Out</span>}
        </button>
      </div>
    </>
  )

  return (
    <>
      {/* ── Mobile hamburger button — shown in TopNav via prop ── */}
      {/* We expose this via a fixed button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="md:hidden fixed top-3.5 left-4 z-[60] text-muted hover:text-primary transition-colors"
        aria-label="Open menu"
      >
        <Menu size={22} />
      </button>

      {/* ── Mobile overlay backdrop ── */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/60 z-[70]"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* ── Mobile drawer ── */}
      <aside className={`
        md:hidden fixed top-0 left-0 h-full w-64 z-[80]
        bg-[var(--bg-primary)] border-r border-border
        flex flex-col
        transform transition-transform duration-300
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Close button */}
        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-4 right-4 text-muted hover:text-primary transition-colors"
        >
          <X size={20} />
        </button>
        <NavItems />
      </aside>

      {/* ── Desktop sidebar ── */}
      <aside className={`
        hidden md:flex flex-col h-screen relative
        bg-[var(--bg-primary)] border-r border-border
        transition-all duration-300
        ${isCollapsed ? 'w-[72px]' : 'w-[260px]'}
      `}>
        <NavItems />

        {/* Collapse toggle */}
        <button
          onClick={() => setIsCollapsed(prev => !prev)}
          className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[var(--bg-surface)] border border-border flex items-center justify-center text-muted hover:text-primary hover:border-accent transition-all z-10"
        >
          {isCollapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
        </button>
      </aside>
    </>
  )
}