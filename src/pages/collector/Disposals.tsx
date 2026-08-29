import { useEffect }           from 'react'
import { useSmartBinStore }    from '../../store/useSmartBinStore'
import { formatDate }          from '../../utils/formatDate'

export default function CollectorDisposals() {
  const setPageTitle = useSmartBinStore((state) => state.setPageTitle)
  const disposals    = useSmartBinStore((state) => state.disposals)
  const currentUser  = useSmartBinStore((state) => state.currentUser)

  useEffect(() => {
    setPageTitle('My Disposals')
  }, [setPageTitle])

  if (!currentUser) return null

  const myDisposals = disposals.filter(
    (d) => d.collectorId === currentUser.id
  )

  return (
    <div className="space-y-5 p-10 ">

      {/* Stats */}
      <div className="bg-[var(--bg-surface)] border border-border rounded-lg p-5">
        <p className="text-muted text-xs font-semibold uppercase tracking-widest mb-2">
          Total Disposals
        </p>
        <p className="text-4xl font-bold text-accent">{myDisposals.length}</p>
      </div>

      {/* Full list */}
      <div className="bg-[var(--bg-surface)] border border-border rounded-lg overflow-x-auto">
        <div className="px-5 py-3 border-b border-border">
          <p className="text-primary text-xs font-semibold uppercase tracking-widest">
            Disposal History
          </p>
        </div>

        {myDisposals.length === 0 ? (
          <p className="px-5 py-12 text-center text-muted text-sm">
            No disposals recorded yet
          </p>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="bg-[var(--bg-card)]">
                {['BIN ID', 'FILL BEFORE', 'DATE'].map((col) => (
                  <th key={col} className="px-5 py-3 text-left text-muted text-xs font-semibold tracking-widest">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {myDisposals.map((disposal) => (
                <tr key={disposal.id} className="hover:bg-[var(--bg-card)] transition-colors">
                  <td className="px-5 py-3.5 text-primary text-sm font-mono font-bold">
                    {disposal.binId}
                  </td>
                  <td className="px-5 py-3.5 text-secondary text-sm">
                    {disposal.fillLevelBefore}%
                  </td>
                  <td className="px-5 py-3.5 text-muted text-xs font-mono">
                    {formatDate(disposal.timestamp)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

    </div>
  )
}