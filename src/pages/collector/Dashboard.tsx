import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSmartBinStore } from "../../store/useSmartBinStore";
import { getBinStatus, getStatusColor } from "../../utils/getBinStatus";
import { formatDate } from "../../utils/formatDate";
import { Trash2, CheckCircle, Clock } from "lucide-react";

export default function CollectorDashboard() {
  const navigate = useNavigate();
  const setPageTitle = useSmartBinStore((state) => state.setPageTitle);
  const bins = useSmartBinStore((state) => state.bins);
  const disposals = useSmartBinStore((state) => state.disposals);
  const currentUser = useSmartBinStore((state) => state.currentUser);

  useEffect(() => {
    setPageTitle("Dashboard");
  }, [setPageTitle]);

  if (!currentUser) return null;

  // Only show bins assigned to this collector
  const assignedBins = bins.filter((bin) =>
    currentUser.assignedBins?.includes(bin.id),
  );

  // Only this collector's disposals
  const myDisposals = disposals.filter((d) => d.collectorId === currentUser.id);

  const STAT_CARDS = [
    {
      icon: Trash2,
      label: "Assigned Bins",
      value: String(assignedBins.length),
    },
    {
      icon: CheckCircle,
      label: "Total Disposals",
      value: String(myDisposals.length),
      color: "#22c55e",
    },
    {
      icon: Clock,
      label: "Pending (Full/Almost)",
      value: String(
        assignedBins.filter((b) => getBinStatus(b.fillLevel) !== "normal")
          .length,
      ),
      color: "#f59e0b",
    },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* ── Greeting ── */}
      <div className=" pl-8 md:pl-0">
        <h2 className="text-primary text-xl font-bold">
          Good morning, {currentUser.name} 👋
        </h2>
        <p className="text-muted text-sm mt-1">
          You have {assignedBins.length} bins assigned to you today.
        </p>
      </div>

      {/* ── Stats ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {STAT_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="bg-[var(--bg-surface)] border border-border rounded-lg p-5"
            >
              <div className="flex items-center justify-between mb-4">
                <p className="text-muted text-xs font-semibold uppercase tracking-widest">
                  {card.label}
                </p>
                <Icon size={16} className="text-muted" />
              </div>
              <p
                className="text-3xl font-bold"
                style={{ color: card.color ?? "var(--text-primary)" }}
              >
                {card.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* ── Assigned bins ── */}
      <div className="bg-[var(--bg-surface)] border border-border rounded-lg">
        <div className="px-5 py-3 border-b border-border">
          <p className="text-primary text-xs font-semibold uppercase tracking-widest">
            My Assigned Bins
          </p>
        </div>
        {/* Mobile cards */}
        <div className="md:hidden divide-y divide-border">
          {assignedBins.map((bin) => {
            const status = getBinStatus(bin.fillLevel);
            const color = getStatusColor(status);
            return (
              <div
                key={bin.id}
                onClick={() => navigate(`/collector/bins/${bin.id}`)}
                className="p-4 cursor-pointer hover:bg-[var(--bg-card)] transition-colors"
                style={{ borderLeftColor: color, borderLeftWidth: "3px" }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-primary font-mono font-bold text-sm">
                    {bin.id}
                  </span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-medium whitespace-nowrap ${
                      status === "full"
                        ? "bg-red-500/10 text-red-400"
                        : status === "almost-full"
                          ? "bg-amber-500/10 text-amber-400"
                          : "bg-green-500/10 text-green-400"
                    }`}
                  >
                    {status === "full"
                      ? "FULL"
                      : status === "almost-full"
                        ? "ALMOST FULL"
                        : "NORMAL"}
                  </span>
                </div>
                <p className="text-muted text-xs mb-3">{bin.location}</p>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-1.5 bg-border rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${bin.fillLevel}%`,
                        backgroundColor: color,
                      }}
                    />
                  </div>
                  <span
                    className="text-sm font-mono font-bold"
                    style={{ color }}
                  >
                    {bin.fillLevel}%
                  </span>
                </div>
                <p className="text-muted text-xs mt-2">
                  Updated: {formatDate(bin.lastUpdated)}
                </p>
              </div>
            );
          })}
        </div>

        {/* Desktop table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[var(--bg-card)]">
                {[
                  "BIN ID",
                  "LOCATION",
                  "FILL LEVEL",
                  "STATUS",
                  "LAST UPDATED",
                ].map((col) => (
                  <th
                    key={col}
                    className="px-5 py-3 text-left text-muted text-xs font-semibold tracking-widest"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {assignedBins.map((bin) => {
                const status = getBinStatus(bin.fillLevel);
                const color = getStatusColor(status);
                return (
                  <tr
                    key={bin.id}
                    onClick={() => navigate(`/collector/bins/${bin.id}`)}
                    className="hover:bg-[var(--bg-card)] cursor-pointer transition-colors"
                  >
                    <td className="px-5 py-3.5 text-primary text-sm font-mono font-bold">
                      {bin.id}
                    </td>
                    <td className="px-5 py-3.5 text-secondary text-sm">
                      {bin.location}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-20 h-1.5 bg-border rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${bin.fillLevel}%`,
                              backgroundColor: color,
                            }}
                          />
                        </div>
                        <span
                          className="text-sm font-mono font-bold"
                          style={{ color }}
                        >
                          {bin.fillLevel}%
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`text-xs px-2.5 py-1 rounded-full font-medium border whitespace-nowrap ${
                          status === "full"
                            ? "bg-red-500/10 text-red-400 border-red-500/20"
                            : status === "almost-full"
                              ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                              : "bg-green-500/10 text-green-400 border-green-500/20"
                        }`}
                      >
                        {status === "full"
                          ? "FULL"
                          : status === "almost-full"
                            ? "ALMOST FULL"
                            : "NORMAL"}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-muted text-xs font-mono">
                      {formatDate(bin.lastUpdated)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Recent disposals ── */}
      <div className="bg-[var(--bg-surface)] border border-border rounded-lg">
        <div className="px-5 py-3 border-b border-border">
          <p className="text-primary text-xs font-semibold uppercase tracking-widest">
            My Recent Disposals
          </p>
        </div>
        <div className="divide-y divide-border">
          {myDisposals.length === 0 ? (
            <p className="px-5 py-8 text-center text-muted text-sm">
              No disposals recorded yet
            </p>
          ) : (
            myDisposals.slice(0, 5).map((disposal) => (
              <div
                key={disposal.id}
                className="px-5 py-3 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  <div>
                    <p className="text-primary text-sm font-mono font-bold">
                      {disposal.binId}
                    </p>
                    <p className="text-muted text-xs mt-0.5">
                      Fill level before: {disposal.fillLevelBefore}%
                    </p>
                  </div>
                </div>
                <p className="text-muted text-xs">
                  {formatDate(disposal.timestamp)}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
