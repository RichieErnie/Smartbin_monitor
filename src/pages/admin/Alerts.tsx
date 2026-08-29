import { useEffect, useState } from "react";
import { useSmartBinStore } from "../../store/useSmartBinStore";
import { formatDate } from "../../utils/formatDate";
import { AlertCircle, AlertTriangle, CheckCircle, WifiOff } from "lucide-react";

type AlertFilter = "all" | "full" | "almost-full" | "resolved";

const FILTER_TABS: { label: string; value: AlertFilter }[] = [
  { label: "All Alerts", value: "all" },
  { label: "Full (Critical)", value: "full" },
  { label: "Almost Full", value: "almost-full" },
  { label: "Resolved", value: "resolved" },
];

export default function AdminAlerts() {
  const setPageTitle = useSmartBinStore((state) => state.setPageTitle);
  const alerts = useSmartBinStore((state) => state.alerts);
  const resolveAlert = useSmartBinStore((state) => state.resolveAlert);

  const [alertFilter, setAlertFilter] = useState<AlertFilter>("all");

  useEffect(() => {
    setPageTitle("Active Alerts");
  }, [setPageTitle]);

  // ── Filter logic ───────────────────────────────────────────
  const filteredAlerts =
    alertFilter === "all"
      ? alerts
      : alertFilter === "resolved"
        ? alerts.filter((a) => a.status === "resolved")
        : alerts.filter((a) => a.type === alertFilter);

  // ── Stats ──────────────────────────────────────────────────
  const totalAlerts = alerts.length;
  const fullAlerts = alerts.filter(
    (a) => a.type === "full" && a.status === "active",
  ).length;
  const almostAlerts = alerts.filter(
    (a) => a.type === "almost-full" && a.status === "active",
  ).length;
  const resolvedCount = alerts.filter((a) => a.status === "resolved").length;

  const STAT_CARDS = [
    { label: "Total Alerts", value: totalAlerts, color: "var(--text-primary)" },
    { label: "Full (Critical)", value: fullAlerts, color: "#ef4444" },
    { label: "Almost Full", value: almostAlerts, color: "#f59e0b" },
    { label: "Resolved", value: resolvedCount, color: "#22c55e" },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* ── Stats row ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STAT_CARDS.map((card) => (
          <div
            key={card.label}
            className="bg-[var(--bg-surface)] border border-border rounded-lg p-5"
          >
            <p className="text-muted text-xs font-semibold uppercase tracking-widest mb-3">
              {card.label}
            </p>
            <p className="text-3xl font-bold" style={{ color: card.color }}>
              {card.value}
            </p>
          </div>
        ))}
      </div>

      {/* ── Filter tabs ── */}
      <div className="flex gap-2 flex-wrap overflow-x-auto pb-1">
        {FILTER_TABS.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setAlertFilter(tab.value)}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${
              alertFilter === tab.value
                ? "bg-accent text-white"
                : "bg-[var(--bg-surface)] border border-border text-secondary hover:text-primary"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── Alerts list ── */}
      <div className="space-y-3">
        {filteredAlerts.length === 0 ? (
          <div className="bg-[var(--bg-surface)] border border-border rounded-lg px-5 py-12 text-center">
            <p className="text-muted text-sm">No alerts found</p>
          </div>
        ) : (
          filteredAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`bg-[var(--bg-surface)] border rounded-lg p-4 ${
                alert.status === "resolved"
                  ? "border-border opacity-60"
                  : alert.type === "full"
                    ? "border-red-500/20"
                    : alert.type === "almost-full"
                      ? "border-amber-500/20"
                      : "border-border"
              }`}
            >
              <div className="flex items-start gap-3">
                {/* Icon */}
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    alert.status === "resolved"
                      ? "bg-green-500/10"
                      : alert.type === "full"
                        ? "bg-red-500/10"
                        : alert.type === "almost-full"
                          ? "bg-amber-500/10"
                          : "bg-slate-500/10"
                  }`}
                >
                  {alert.status === "resolved" ? (
                    <CheckCircle size={18} className="text-green-400" />
                  ) : alert.type === "full" ? (
                    <AlertCircle size={18} className="text-red-400" />
                  ) : alert.type === "almost-full" ? (
                    <AlertTriangle size={18} className="text-amber-400" />
                  ) : (
                    <WifiOff size={18} className="text-slate-400" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-primary text-sm font-mono font-bold">
                        {alert.binId}
                      </span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          alert.status === "resolved"
                            ? "bg-green-500/10 text-green-400"
                            : alert.type === "full"
                              ? "bg-red-500/10 text-red-400"
                              : alert.type === "almost-full"
                                ? "bg-amber-500/10 text-amber-400"
                                : "bg-slate-500/10 text-slate-400"
                        }`}
                      >
                        {alert.status === "resolved"
                          ? "RESOLVED"
                          : alert.type === "full"
                            ? "FULL"
                            : alert.type === "almost-full"
                              ? "ALMOST FULL"
                              : "OFFLINE"}
                      </span>
                    </div>

                    {/* Resolve button */}
                    {alert.status === "active" && (
                      <button
                        onClick={() => resolveAlert(alert.id)}
                        className="text-xs px-3 py-1.5 border border-border text-secondary rounded-lg hover:border-accent hover:text-accent transition-all shrink-0"
                      >
                        Resolve
                      </button>
                    )}
                  </div>

                  <p className="text-secondary text-sm mt-1">{alert.message}</p>
                  <p className="text-muted text-xs mt-1">
                    📍 {alert.location} · {formatDate(alert.timestamp)}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
