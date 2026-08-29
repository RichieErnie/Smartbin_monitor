import { useEffect } from 'react'
import { useSmartBinStore } from '../../store/useSmartBinStore'
import { Moon, Sun, Bell, Shield, Database, Wifi } from 'lucide-react'

export default function AdminSettings() {
  const setPageTitle = useSmartBinStore((state) => state.setPageTitle)
  const isDark       = useSmartBinStore((state) => state.isDark)
  const toggleTheme  = useSmartBinStore((state) => state.toggleTheme)

  useEffect(() => {
    setPageTitle('Settings')
  }, [setPageTitle])

  const SETTING_SECTIONS = [
    {
      title: 'Appearance',
      items: [
        {
          icon:        isDark ? Moon : Sun,
          label:       'Theme',
          description: isDark ? 'Currently using dark mode' : 'Currently using light mode',
          action: (
            <button
              onClick={toggleTheme}
              className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${
                isDark ? 'bg-accent' : 'bg-border'
              }`}
            >
              <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all duration-300 ${
                isDark ? 'left-6' : 'left-0.5'
              }`} />
            </button>
          ),
        },
      ],
    },
    {
      title: 'Notifications',
      items: [
        {
          icon:        Bell,
          label:       'Full Bin Alerts',
          description: 'Get notified when a bin reaches 80% capacity',
          action: (
            <div className="relative w-12 h-6 rounded-full bg-accent cursor-not-allowed opacity-60">
              <span className="absolute top-0.5 left-6 w-5 h-5 bg-white rounded-full shadow" />
            </div>
          ),
        },
      ],
    },
    {
      title: 'System',
      items: [
        {
          icon:        Wifi,
          label:       'MQTT Connection',
          description: 'HiveMQ broker — cloud.hivemq.com',
          action: (
            <span className="text-xs px-2.5 py-1 bg-green-500/10 text-green-400 border border-green-500/20 rounded-full">
              Simulated
            </span>
          ),
        },
        {
          icon:        Database,
          label:       'Data Mode',
          description: 'Running on mock data — connect backend to go live',
          action: (
            <span className="text-xs px-2.5 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-full">
              Mock
            </span>
          ),
        },
        {
          icon:        Shield,
          label:       'Version',
          description: 'SmartBin Monitor v1.0.0',
          action: (
            <span className="text-xs text-muted font-mono">v1.0.0</span>
          ),
        },
      ],
    },
  ]

  return (
    <div className="p-6 space-y-6 max-w-2xl">

      <div className="space-y-6">
        {SETTING_SECTIONS.map((section) => (
          <div key={section.title}>
            <p className="text-muted text-xs font-semibold uppercase tracking-widest mb-3">
              {section.title}
            </p>
            <div className="bg-[var(--bg-surface)] border border-border rounded-lg divide-y divide-border">
              {section.items.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-between px-5 py-4"
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={18} className="text-muted shrink-0" />
                      <div>
                        <p className="text-primary text-sm font-medium">
                          {item.label}
                        </p>
                        <p className="text-muted text-xs mt-0.5">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    {item.action}
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Footer note */}
      <p className="text-muted text-xs text-center pt-4">
        SmartBin Monitor — IoT Waste Management System · FUTA · Built with React & TypeScript
      </p>

    </div>
  )
}