import { useEffect } from "react";
import { useSmartBinStore } from "../../store/useSmartBinStore";
import { formatDate } from "../../utils/formatDate";
import { getBinStatus, getStatusColor } from "../../utils/getBinStatus";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// Unique colours per bin
const BIN_COLORS: Record<string, string> = {
  "BIN-001": "#22c55e",
  "BIN-002": "#ef4444",
  "BIN-003": "#3b82f6",
  "BIN-004": "#f59e0b",
  "BIN-005": "#a855f7",
};
const LOCATION_SHORT: Record<string, string> = {
  "School of Engineering": "SEET",
  "FUTA Main Gate": "FUTA Main Gate",
  "Student Union Building": "SUB",
  "FUTA Library": "FUTA Library",
  "School of Computing": "SOC",
};

export default function AdminAnalytics() {
  const setPageTitle = useSmartBinStore((state) => state.setPageTitle);
  const bins = useSmartBinStore((state) => state.bins);
  const fillHistory = useSmartBinStore((state) => state.fillHistory);
  const disposals = useSmartBinStore((state) => state.disposals);

  useEffect(() => {
    setPageTitle("Analytics Overview");
  }, [setPageTitle]);

  // ── Transform fill history for multi-line chart ─────────
  const trendData = fillHistory.reduce(
    (acc, entry) => {
      const date = formatDate(entry.timestamp);
      const existing = acc.find((row) => row.date === date);

      if (existing) {
        existing[entry.binId] = entry.fillLevel;
      } else {
        acc.push({ date, [entry.binId]: entry.fillLevel });
      }

      return acc;
    },
    [] as Record<string, string | number>[],
  );

  // ── Collection frequency per bin ─────────────────────────
  const collectionData = bins.map((bin) => ({
    location: LOCATION_SHORT[bin.location] ?? bin.location,
    collections: disposals.filter((d) => d.binId === bin.id).length,
    binId: bin.id,
  }));

  // ── Most problematic bins (highest fill level) ───────────
  const problematicBins = [...bins]
    .sort((a, b) => b.fillLevel - a.fillLevel)
    .slice(0, 5);

  // Unique bin IDs that have history
  const binIds = [...new Set(fillHistory.map((h) => h.binId))];

  return (
    <div className="p-6 space-y-6">
      {/* ── Summary stats ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Total Collections",
            value: disposals.length,
            color: "var(--text-primary)",
          },
          {
            label: "Avg Fill Level",
            value: `${Math.round(bins.reduce((s, b) => s + b.fillLevel, 0) / bins.length)}%`,
            color: "#f59e0b",
          },
          {
            label: "Full Bins",
            value: bins.filter((b) => getBinStatus(b.fillLevel) === "full")
              .length,
            color: "#ef4444",
          },
          {
            label: "Offline Bins",
            value: bins.filter((b) => !b.isOnline).length,
            color: "#64748b",
          },
        ].map((card) => (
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

      {/* ── Charts row ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Fill level trends — multi-line */}
        <div className="bg-[var(--bg-surface)] border border-border rounded-lg p-5">
          <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-5">
            Fill Level Trends (7 Days)
          </p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis
                dataKey="date"
                tick={{ fill: "var(--text-muted)", fontSize: 11 }}
                axisLine={{ stroke: "var(--border)" }}
              />
              <YAxis
                domain={[0, 100]}
                tick={{ fill: "var(--text-muted)", fontSize: 11 }}
                axisLine={{ stroke: "var(--border)" }}
                tickFormatter={(v) => `${v}%`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--bg-surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "8px",
                  color: "var(--text-primary)",
                }}
                formatter={(value) => [`${value}%`, ""]}
              />
              <Legend
                wrapperStyle={{ fontSize: "11px", color: "var(--text-muted)" }}
              />
              {binIds.map((binId) => (
                <Line
                  key={binId}
                  type="monotone"
                  dataKey={binId}
                  stroke={BIN_COLORS[binId] ?? "#94a3b8"}
                  strokeWidth={2}
                  dot={false}
                  connectNulls
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Collection frequency — bar chart */}
        <div className="bg-[var(--bg-surface)] border border-border rounded-lg p-5">
          <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-5">
            Collection Frequency by Location
          </p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={collectionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis
                dataKey="location"
                tick={{ fill: "var(--text-muted)", fontSize: 10 }}
                axisLine={{ stroke: "var(--border)" }}
              />
              <YAxis
                tick={{ fill: "var(--text-muted)", fontSize: 11 }}
                axisLine={{ stroke: "var(--border)" }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--bg-surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "8px",
                  color: "var(--text-primary)",
                }}
                formatter={(value) => [value, "Collections"]}
              />
              <Bar dataKey="collections" fill="#22c55e" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── Problematic bins — cards on mobile, table on desktop ── */}
      <div className="bg-[var(--bg-surface)] border border-border rounded-lg">
        <div className="px-5 py-3 border-b border-border">
          <p className="text-primary text-xs font-semibold uppercase tracking-widest">
            Problematic Bins (Highest Fill)
          </p>
        </div>

        {/* Mobile cards */}
        <div className="md:hidden divide-y divide-border">
          {problematicBins.map((bin) => {
            const status = getBinStatus(bin.fillLevel);
            const color = getStatusColor(status);
            return (
              <div
                key={bin.id}
                className="p-4"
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
                <div className="flex items-center gap-3 mb-2">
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
                    className="text-sm font-mono font-bold w-8"
                    style={{ color }}
                  >
                    {bin.fillLevel}%
                  </span>
                </div>
                <p
                  className={`text-xs font-medium ${bin.buzzerActive ? "text-red-400" : "text-muted"}`}
                >
                  Buzzer: {bin.buzzerActive ? "Active" : "Off"}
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
                {["BIN ID", "LOCATION", "FILL LEVEL", "STATUS", "BUZZER"].map(
                  (col) => (
                    <th
                      key={col}
                      className="px-5 py-3 text-left text-muted text-xs font-semibold tracking-widest"
                    >
                      {col}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {problematicBins.map((bin) => {
                const status = getBinStatus(bin.fillLevel);
                const color = getStatusColor(status);
                return (
                  <tr
                    key={bin.id}
                    className="hover:bg-[var(--bg-card)] transition-colors"
                  >
                    <td className="px-5 py-3 text-primary text-sm font-mono font-bold">
                      {bin.id}
                    </td>
                    <td className="px-5 py-3 text-secondary text-sm">
                      {bin.location}
                    </td>
                    <td className="px-5 py-3">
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
                    <td className="px-5 py-3">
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
                    <td className="px-5 py-3">
                      <span
                        className={`text-xs font-medium ${bin.buzzerActive ? "text-red-400" : "text-muted"}`}
                      >
                        {bin.buzzerActive ? "Active" : "Off"}
                      </span>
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
