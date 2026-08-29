import { useEffect }           from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft }           from 'lucide-react'
import { useSmartBinStore }    from '../../store/useSmartBinStore'
import { getBinStatus, getStatusColor } from '../../utils/getBinStatus'
import { formatDate }          from '../../utils/formatDate'
import {
  LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts'

// ── Circular Gauge component ────────────────────────────────
function CircularGauge({ fillLevel, color }: { fillLevel: number; color: string }) {
  const radius        = 54
  const circumference = 2 * Math.PI * radius
  const offset        = circumference * (1 - fillLevel / 100)

  return (
    <div className="relative w-36 h-36">
      <svg
        className="-rotate-90"
        width="144"
        height="144"
        viewBox="0 0 144 144"
      >
        {/* Track — grey background circle */}
        <circle
          cx="72" cy="72" r={radius}
          fill="none"
          stroke="var(--border)"
          strokeWidth="10"
        />
        {/* Fill — coloured arc */}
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
      {/* Percentage text in the center */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className="text-3xl font-bold font-mono"
          style={{ color }}
        >
          {fillLevel}%
        </span>
        <span className="text-muted text-xs mt-0.5">fill level</span>
      </div>
    </div>
  )
}

// ── Main page ───────────────────────────────────────────────
export default function AdminBinDetail() {
  const { id }       = useParams<{ id: string }>()
  const navigate     = useNavigate()
  const setPageTitle = useSmartBinStore((state) => state.setPageTitle)
  const bins         = useSmartBinStore((state) => state.bins)
  const disposals    = useSmartBinStore((state) => state.disposals)
  const fillHistory  = useSmartBinStore((state) => state.fillHistory)
  const alerts       = useSmartBinStore((state) => state.alerts)

  const bin = bins.find((b) => b.id === id)

  useEffect(() => {
    if (bin) setPageTitle(bin.id)
  }, [bin, setPageTitle])

  if (!bin) return (
    <div className="p-6 text-muted">Bin not found.</div>
  )

  const status      = getBinStatus(bin.fillLevel)
  const color       = getStatusColor(status)

  // Filter history and disposals for this bin only
  const binHistory  = fillHistory.filter((h) => h.binId === bin.id)
  const binDisposals = disposals.filter((d) => d.binId === bin.id)
  const binAlerts   = alerts.filter((a) => a.binId === bin.id)

  // Sensor cards data
  const SENSOR_CARDS = [
    {
      label: 'Lid Status',
      value: bin.lidStatus,
      color: bin.lidStatus === 'open' ? '#22c55e' : 'var(--text-primary)',
      capitalize: true,
    },
    {
      label: 'Proximity',
      value: `${bin.proximityDistance}cm`,
      color: bin.proximityDistance < 50 ? '#22c55e' : 'var(--text-secondary)',
    },
    {
      label: 'Buzzer',
      value: bin.buzzerActive ? 'Active' : 'Off',
      color: bin.buzzerActive ? '#ef4444' : 'var(--text-secondary)',
    },
    {
      label: 'Network',
      value: bin.isOnline ? 'Online' : 'Offline',
      color: bin.isOnline ? '#22c55e' : '#ef4444',
    },
  ]

  return (
    <div className="p-6 space-y-6">

      {/* ── Header ── */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate(-1)}
          className="text-muted hover:text-primary transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-primary text-xl font-bold font-mono">{bin.id}</h1>
          <p className="text-muted text-sm">{bin.location}</p>
        </div>
        <span className={`ml-auto text-xs px-3 py-1 rounded-full font-medium border ${
          status === 'full'
            ? 'bg-red-500/10 text-red-400 border-red-500/20'
            : status === 'almost-full'
            ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
            : 'bg-green-500/10 text-green-400 border-green-500/20'
        }`}>
          {status === 'full' ? 'FULL' : status === 'almost-full' ? 'ALMOST FULL' : 'NORMAL'}
        </span>
      </div>

      {/* ── Top section — gauge + sensor cards ── */}
      <div className="grid grid-cols-4 gap-4">

        {/* Circular gauge — takes 1 column */}
        <div className="bg-[var(--bg-surface)] border border-border rounded-lg p-6 flex flex-col items-center justify-center gap-3">
          <p className="text-muted text-xs font-semibold uppercase tracking-widest">
            Fill Status
          </p>
          <CircularGauge fillLevel={bin.fillLevel} color={color} />
          <p className="text-xs text-muted">
            Last updated: {formatDate(bin.lastUpdated)}
          </p>
        </div>

        {/* Sensor cards — take 3 columns */}
        <div className="col-span-3 grid grid-cols-2 gap-4">
          {SENSOR_CARDS.map((card) => (
            <div
              key={card.label}
              className="bg-[var(--bg-surface)] border border-border rounded-lg p-5"
            >
              <p className="text-muted text-xs font-semibold uppercase tracking-widest mb-3">
                {card.label}
              </p>
              <p
                className={`text-2xl font-bold ${card.capitalize ? 'capitalize' : ''}`}
                style={{ color: card.color }}
              >
                {card.value}
              </p>
            </div>
          ))}
        </div>

      </div>

      {/* ── Fill level history chart ── */}
      {binHistory.length > 0 && (
        <div className="bg-[var(--bg-surface)] border border-border rounded-lg p-5">
          <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-5">
            Fill Level History (7 Days)
          </p>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={binHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis
                dataKey="timestamp"
                tickFormatter={(val) => formatDate(val)}
                tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
                axisLine={{ stroke: 'var(--border)' }}
              />
              <YAxis
                domain={[0, 100]}
                tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
                axisLine={{ stroke: 'var(--border)' }}
                tickFormatter={(val) => `${val}%`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--bg-surface)',
                  border:          '1px solid var(--border)',
                  borderRadius:    '8px',
                  color:           'var(--text-primary)',
                }}
                formatter={(value) => [`${value}%`, 'Fill Level']}
                labelFormatter={(label) => formatDate(String(label))}
              />
              <Line
                type="monotone"
                dataKey="fillLevel"
                stroke={color}
                strokeWidth={2}
                dot={{ fill: color, r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* ── Bottom section — alert history + disposal history ── */}
      <div className="grid grid-cols-2 gap-4">

        {/* Alert history */}
        <div className="bg-[var(--bg-surface)] border border-border rounded-lg">
          <div className="px-5 py-3 border-b border-border">
            <p className="text-primary text-xs font-semibold uppercase tracking-widest">
              Alert History
            </p>
          </div>
          <div className="divide-y divide-border">
            {binAlerts.length === 0 ? (
              <p className="px-5 py-6 text-muted text-sm text-center">No alerts</p>
            ) : (
              binAlerts.map((alert) => (
                <div key={alert.id} className="px-5 py-3 flex items-start gap-3">
                  <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                    alert.type === 'full' ? 'bg-red-400' : 'bg-amber-400'
                  }`} />
                  <div>
                    <p className="text-primary text-sm">{alert.message}</p>
                    <p className="text-muted text-xs mt-0.5">
                      {formatDate(alert.timestamp)}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Disposal history */}
        <div className="bg-[var(--bg-surface)] border border-border rounded-lg">
          <div className="px-5 py-3 border-b border-border">
            <p className="text-primary text-xs font-semibold uppercase tracking-widest">
              Disposal History
            </p>
          </div>
          <div className="divide-y divide-border">
            {binDisposals.length === 0 ? (
              <p className="px-5 py-6 text-muted text-sm text-center">
                No disposals recorded
              </p>
            ) : (
              binDisposals.map((disposal) => (
                <div key={disposal.id} className="px-5 py-3 flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent mt-1.5 shrink-0" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-primary text-sm font-medium">
                        {disposal.collectorName}
                      </p>
                      <p className="text-muted text-xs">
                        {formatDate(disposal.timestamp)}
                      </p>
                    </div>
                    <p className="text-muted text-xs mt-0.5">
                      Fill level before disposal: {disposal.fillLevelBefore}%
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

    </div>
  )
}