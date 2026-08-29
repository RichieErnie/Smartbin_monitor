import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Trash2,
  AlertCircle,
  AlertTriangle,
  CheckCircle,
  Truck,
  ArrowRight,
} from "lucide-react";
import { useSmartBinStore } from "../../store/useSmartBinStore";
import { getBinStatus } from "../../utils/getBinStatus";
import StatCard from "../../components/StatCard";
import { formatDate } from "../../utils/formatDate";
import { getStatusColor } from "../../utils/getBinStatus";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const setPageTitle = useSmartBinStore((state) => state.setPageTitle);
  const bins = useSmartBinStore((state) => state.bins);
  const alerts = useSmartBinStore((state) => state.alerts);
  const disposals = useSmartBinStore((state) => state.disposals);

  // Set page title on mount
  useEffect(() => {
    setPageTitle("Main Dashboard");
  }, [setPageTitle]);

  // ── Derived stats ─────────────────────────────────────────
  const totalBins = bins.length;

  const fullBins = bins.filter(
    (b) => getBinStatus(b.fillLevel) === "full",
  ).length;

  const almostFull = bins.filter(
    (b) => getBinStatus(b.fillLevel) === "almost-full",
  ).length;

  const normalBins = bins.filter(
    (b) => getBinStatus(b.fillLevel) === "normal",
  ).length;

  const collections = disposals.length;

  const activeAlerts = alerts.filter(
    (a) => a.status === "active",
  );

  const STAT_CARDS = [
    {
      icon: Trash2,
      label: "Total Bins",
      value: String(totalBins),
      subtext: "Across campus",
    },
    {
      icon: AlertCircle,
      label: "Full Bins",
      value: String(fullBins),
      subtext: "Requires action",
      valueColor: "#ef4444",
    },
    {
      icon: AlertTriangle,
      label: "Almost Full",
      value: String(almostFull),
      subtext: "Schedule collection",
      valueColor: "#f59e0b",
    },
    {
      icon: CheckCircle,
      label: "Normal Status",
      value: String(normalBins),
      subtext: "Operating normally",
      valueColor: "#22c55e",
    },
    {
      icon: Truck,
      label: "Collections Today",
      value: String(collections),
      subtext: "Total disposals",
    },
  ];

  return (
    <div className="p-6 space-y-6">

      {/* ── Stats row ── */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        {STAT_CARDS.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </div>

      {/* ── Middle section — map placeholder + alerts + disposals ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Campus visual — takes 2 columns */}
        <div className="lg:col-span-2 col-span-2 bg-[var(--bg-surface)] border border-border rounded-lg overflow-hidden">

          <div className="flex items-center justify-between px-5 py-3 border-b border-border">
            <p className="text-primary text-xs font-semibold uppercase tracking-widest">
              Campus Deployment: FUTA
            </p>

            <span className="text-accent text-xs font-medium">
              {bins.length} bins monitored
            </span>
          </div>

          {/* Simple bin summary grid */}
          <div className="p-5 space-y-3">
            {bins.map((bin) => {
              const status = getBinStatus(bin.fillLevel);

              const color =
                status === "full"
                  ? "#ef4444"
                  : status === "almost-full"
                    ? "#f59e0b"
                    : "#22c55e";

              return (
                <div
                  key={bin.id}
                  onClick={() => navigate(`/admin/bins/${bin.id}`)}
                  className="flex items-center gap-4 cursor-pointer hover:bg-[var(--bg-card)] px-3 py-2 rounded-lg transition-colors"
                >
                  <div
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: color }}
                  />

                  <span className="text-primary text-xs font-mono font-bold w-16 shrink-0">
                    {bin.id}
                  </span>

                  <span className="text-muted text-xs flex-1">
                    {bin.location}
                  </span>

                  <div className="w-24 h-1.5 bg-border rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${bin.fillLevel}%`,
                        backgroundColor: color,
                      }}
                    />
                  </div>

                  <span
                    className="text-xs font-mono font-bold w-8 text-right"
                    style={{ color }}
                  >
                    {bin.fillLevel}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right column — alerts + disposals */}
        <div className="space-y-4">

          {/* Recent Alerts */}
          <div className="bg-[var(--bg-surface)] border border-border rounded-lg">

            <div className="flex items-center justify-between px-5 py-3 border-b border-border">
              <p className="text-primary text-xs font-semibold uppercase tracking-widest">
                Recent Alerts
              </p>

              <button
                onClick={() => navigate("/admin/alerts")}
                className="text-accent text-xs hover:opacity-80 flex items-center gap-1"
              >
                View All <ArrowRight size={12} />
              </button>
            </div>

            <div className="divide-y divide-border">
              {activeAlerts.slice(0, 3).map((alert) => (
                <div key={alert.id} className="px-5 py-3">

                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-primary text-xs font-semibold">
                        {alert.binId}
                      </p>

                      <p className="text-muted text-xs mt-0.5 line-clamp-2">
                        {alert.message}
                      </p>
                    </div>

                    <span
                      className={`text-xs px-2 py-0.5 rounded-full shrink-0 font-medium ${
                        alert.type === "full"
                          ? "bg-red-500/10 text-red-400"
                          : alert.type === "almost-full"
                            ? "bg-amber-500/10 text-amber-400"
                            : "bg-slate-500/10 text-slate-400"
                      }`}
                    >
                      {alert.type === "full"
                        ? "FULL"
                        : alert.type === "almost-full"
                          ? "ALMOST FULL"
                          : "OFFLINE"}
                    </span>
                  </div>

                </div>
              ))}
            </div>
          </div>

          {/* Recent Disposals */}
          <div className="bg-[var(--bg-surface)] border border-border rounded-lg">

            <div className="px-5 py-3 border-b border-border">
              <p className="text-primary text-xs font-semibold uppercase tracking-widest">
                Recent Disposals
              </p>
            </div>

            <div className="divide-y divide-border">
              {disposals.slice(0, 3).map((disposal) => (
                <div key={disposal.id} className="px-5 py-3">

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-primary text-xs font-semibold">
                        {disposal.collectorName}
                      </p>

                      <p className="text-muted text-xs mt-0.5">
                        Disposed at {disposal.binId}
                      </p>
                    </div>

                    <p className="text-muted text-xs shrink-0">
                      {formatDate(disposal.timestamp)}
                    </p>
                  </div>

                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* ── Bins Overview table ── */}
      <div className="bg-[var(--bg-surface)] border border-border rounded-lg">

        <div className="flex items-center justify-between px-5 py-3 border-b border-border">
          <p className="text-primary text-xs font-semibold uppercase tracking-widest">
            Bins Overview
          </p>

          <button
            onClick={() => navigate("/admin/bins")}
            className="text-accent text-xs hover:opacity-80 flex items-center gap-1"
          >
            View All <ArrowRight size={12} />
          </button>
        </div>

        {/* ── Mobile card view ── */}
        <div className="md:hidden space-y-3">

          {bins.map((bin) => {
            const status = getBinStatus(bin.fillLevel);
            const color = getStatusColor(status);

            return (
              <div
                key={bin.id}
                onClick={() => navigate(`/admin/bins/${bin.id}`)}
                className="bg-[var(--bg-surface)] border border-border rounded-lg p-4 cursor-pointer"
                style={{
                  borderLeftColor: color,
                  borderLeftWidth: "3px",
                }}
              >
                <div className="flex items-center justify-between mb-2">

                  <span className="text-primary font-mono font-bold">
                    {bin.id}
                  </span>

                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-medium ${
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

                <p className="text-muted text-xs mb-3">
                  {bin.location}
                </p>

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
              </div>
            );
          })}

        </div>

        {/* ── Desktop/tablet table view ── */}
        <div className="hidden md:block overflow-x-auto">

          <table className="w-full min-w-[850px]">

            <thead>
              <tr className="bg-[var(--bg-card)]">

                {[
                  "BIN ID",
                  "LOCATION",
                  "FILL LEVEL",
                  "LID STATUS",
                  "STATUS",
                  "LAST UPDATED",
                ].map((col) => (
                  <th
                    key={col}
                    className="px-3 py-3 text-left text-muted text-xs font-semibold tracking-widest whitespace-nowrap"
                  >
                    {col}
                  </th>
                ))}

              </tr>
            </thead>

            <tbody className="divide-y divide-border">

              {bins.map((bin) => {
                const status = getBinStatus(bin.fillLevel);

                return (
                  <tr
                    key={bin.id}
                    onClick={() =>
                      navigate(`/admin/bins/${bin.id}`)
                    }
                    className="hover:bg-[var(--bg-card)] cursor-pointer transition-colors"
                  >

                    {/* Bin ID */}
                    <td className="px-3 py-3 text-primary text-sm font-mono font-medium whitespace-nowrap">
                      {bin.id}
                    </td>

                    {/* Location */}
                    <td className="px-3 py-3 text-secondary text-sm">
                      {bin.location}
                    </td>

                    {/* Fill level */}
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-3">

                        <div className="flex-1 h-1.5 bg-border rounded-full overflow-hidden min-w-[60px]">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{
                              width: `${bin.fillLevel}%`,
                              backgroundColor:
                                status === "full"
                                  ? "#ef4444"
                                  : status === "almost-full"
                                    ? "#f59e0b"
                                    : "#22c55e",
                            }}
                          />
                        </div>

                        <span
                          className="text-sm font-mono font-medium w-9 text-right"
                          style={{
                            color:
                              status === "full"
                                ? "#ef4444"
                                : status === "almost-full"
                                  ? "#f59e0b"
                                  : "#22c55e",
                          }}
                        >
                          {bin.fillLevel}%
                        </span>

                      </div>
                    </td>

                    {/* Lid status */}
                    <td className="px-3 py-3 whitespace-nowrap">
                      <span
                        className={`text-xs font-medium capitalize ${
                          bin.lidStatus === "open"
                            ? "text-accent"
                            : "text-secondary"
                        }`}
                      >
                        {bin.lidStatus}
                      </span>
                    </td>

                    {/* Status badge */}
                    <td className="px-3 py-3">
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

                    {/* Last updated */}
                    <td className="px-3 py-3 text-muted text-xs font-mono whitespace-nowrap">
                      {formatDate(bin.lastUpdated)}
                    </td>

                  </tr>
                );
              })}

            </tbody>
          </table>

        </div>
      </div>

    </div>
  );
}