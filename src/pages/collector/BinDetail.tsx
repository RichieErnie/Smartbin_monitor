import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, CheckCircle } from 'lucide-react'
import { useSmartBinStore }    from '../../store/useSmartBinStore'
import { getBinStatus, getStatusColor } from '../../utils/getBinStatus'

function CircularGauge({ fillLevel, color }: { fillLevel: number; color: string }) {
  const radius        = 54
  const circumference = 2 * Math.PI * radius
  const offset        = circumference * (1 - fillLevel / 100)

  return (
    <div className="relative w-36 h-36">
      <svg className="-rotate-90" width="144" height="144" viewBox="0 0 144 144">
        <circle cx="72" cy="72" r={radius} fill="none" stroke="var(--border)" strokeWidth="10" />
        <circle
          cx="72" cy="72" r={radius}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.5s ease' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold font-mono" style={{ color }}>{fillLevel}%</span>
        <span className="text-muted text-xs mt-0.5">fill level</span>
      </div>
    </div>
  )
}

export default function CollectorBinDetail() {
  const { id }       = useParams<{ id: string }>()
  const navigate     = useNavigate()
  const setPageTitle = useSmartBinStore((state) => state.setPageTitle)
  const bins         = useSmartBinStore((state) => state.bins)
  const currentUser  = useSmartBinStore((state) => state.currentUser)
  const disposeBin   = useSmartBinStore((state) => state.disposeBin)

  const [confirmed,   setConfirmed]   = useState(false)
  const [showModal,   setShowModal]   = useState(false)

  const bin = bins.find((b) => b.id === id)

  useEffect(() => {
    if (bin) setPageTitle(bin.id)
  }, [bin, setPageTitle])

  if (!bin || !currentUser) return null

  const status = getBinStatus(bin.fillLevel)
  const color  = getStatusColor(status)

  const handleDispose = () => {
    disposeBin(bin.id, currentUser.id)
    setConfirmed(true)
    setShowModal(false)
  }

  return (
    <div className="p-4 md:p-6 space-y-5 md:space-y-6">

      {/* ── Header ── */}
      <div className="flex items-center pl-8 gap-3 md:gap-4">
        <button onClick={() => navigate(-1)} className="text-muted hover:text-primary transition-colors">
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-primary text-xl font-bold font-mono">{bin.id}</h1>
          <p className="text-muted text-sm">{bin.location}</p>
        </div>
      </div>

      {/* ── Gauge + sensor cards ── */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-[var(--bg-surface)] border border-border rounded-lg p-6 flex flex-col items-center justify-center gap-3">
          <p className="text-muted text-xs font-semibold uppercase tracking-widest">Fill Status</p>
          <CircularGauge fillLevel={bin.fillLevel} color={color} />
        </div>

        <div className="md:col-span-3 grid grid-cols-2 gap-4">
          {[
            { label: 'Lid Status',   value: bin.lidStatus,                          color: bin.lidStatus === 'open' ? '#22c55e' : 'var(--text-primary)', capitalize: true },
            { label: 'Proximity',    value: `${bin.proximityDistance}cm`,           color: 'var(--text-primary)' },
            { label: 'Buzzer',       value: bin.buzzerActive ? 'Active' : 'Off',   color: bin.buzzerActive ? '#ef4444' : 'var(--text-secondary)' },
            { label: 'Network',      value: bin.isOnline ? 'Online' : 'Offline',   color: bin.isOnline ? '#22c55e' : '#ef4444' },
          ].map((card) => (
            <div key={card.label} className="bg-[var(--bg-surface)] border border-border rounded-lg p-5">
              <p className="text-muted text-xs font-semibold uppercase tracking-widest mb-3">{card.label}</p>
              <p className={`text-2xl font-bold ${card.capitalize ? 'capitalize' : ''}`} style={{ color: card.color }}>
                {card.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Mark Disposal button ── */}
      {confirmed ? (
        <div className="bg-green-500/10 border border-green-500/20 rounded-lg px-5 py-4 flex items-center gap-3">
          <CheckCircle size={20} className="text-green-400" />
          <p className="text-green-400 font-medium">
            Disposal confirmed. Bin reset to 0%.
          </p>
        </div>
      ) : (
        <button
          onClick={() => setShowModal(true)}
          className="w-full bg-accent text-white font-bold py-4 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
        >
          <CheckCircle size={18} />
          Mark as Disposed
        </button>
      )}

      {/* ── Confirmation modal ── */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
          <div className="bg-[var(--bg-surface)] border border-border rounded-xl p-6 w-full max-w-sm">
            <h3 className="text-primary font-bold text-lg mb-2">Confirm Disposal</h3>
            <p className="text-muted text-sm mb-2">
              You are about to mark <strong className="text-primary">{bin.id}</strong> as disposed.
            </p>
            <p className="text-muted text-sm mb-6">
              Current fill level: <strong style={{ color }}>{bin.fillLevel}%</strong>
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 py-2.5 border border-border text-secondary rounded-lg hover:text-primary transition-colors text-sm"
              >
                Cancel
              </button>
              <button
                onClick={handleDispose}
                className="flex-1 py-2.5 bg-accent text-white font-semibold rounded-lg hover:opacity-90 transition-opacity text-sm"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}