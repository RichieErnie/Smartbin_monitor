import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { useSmartBinStore } from "../../store/useSmartBinStore";
import { getBinStatus, getStatusColor } from "../../utils/getBinStatus";
import { formatDate } from "../../utils/formatDate";

// Filter tab options
type StatusFilter = "all" | "normal" | "almost-full" | "full";

const FILTER_TABS: { label: string; value: StatusFilter }[] = [
  { label: "All", value: "all" },
  { label: "Normal", value: "normal" },
  { label: "Almost Full", value: "almost-full" },
  { label: "Full", value: "full" },
];

export default function AdminBins() {
  const navigate = useNavigate();
  const setPageTitle = useSmartBinStore((state) => state.setPageTitle);
  const bins = useSmartBinStore((state) => state.bins);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");

  useEffect(() => {
    setPageTitle("Bins");
  }, [setPageTitle]);

  // ── Filter logic ───────────────────────────────────────────
  const filteredBins = bins.filter((bin) => {
    // Search match — checks id AND location
    const matchesSearch =
      bin.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bin.location.toLowerCase().includes(searchTerm.toLowerCase());

    // Status match
    const matchesStatus =
      statusFilter === "all" || getBinStatus(bin.fillLevel) === statusFilter;

    // Both must be true
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6 space-y-5">
      {/* ── Search + filter row ── */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        {/* Search input */}
        <div className="relative">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            type="text"
            placeholder="Search by ID or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 pr-4 py-2 bg-[var(--bg-surface)] border border-border rounded-lg text-primary text-sm placeholder:text-muted focus:outline-none focus:border-accent transition-colors w-72"
          />
        </div>

        {/* Status filter tabs */}
        <div className="flex gap-2">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setStatusFilter(tab.value)}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                statusFilter === tab.value
                  ? "bg-accent text-white"
                  : "bg-[var(--bg-surface)] border border-border text-secondary hover:text-primary"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Bins table ── */}

      <div className="bg-[var(--bg-surface)] border border-border rounded-lg">
        {/* Results count */}
        <div className="px-5 py-3 border-b border-border">
          <p className="text-muted text-xs">
            Showing{" "}
            <span className="text-primary font-medium">
              {filteredBins.length}
            </span>{" "}
            of {bins.length} bins
          </p>
        </div>
        {/* Mobile cards */}
        <div className="md:hidden divide-y divide-border">
          {filteredBins.length === 0 ? (
            <p className="px-5 py-8 text-center text-muted text-sm">
              No bins match your search.
            </p>
          ) : (
            filteredBins.map((bin) => {
              const status = getBinStatus(bin.fillLevel);
              const color = getStatusColor(status);
              return (
                <div
                  key={bin.id}
                  onClick={() => navigate(`/admin/bins/${bin.id}`)}
                  className="p-4 cursor-pointer hover:bg-[var(--bg-card)] transition-colors"
                  style={{ borderLeftColor: color, borderLeftWidth: "3px" }}
                >
                  {/* Row 1 — ID + status badge */}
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

                  {/* Row 2 — location */}
                  <p className="text-muted text-xs mb-3">{bin.location}</p>

                  {/* Row 3 — fill bar */}
                  <div className="flex items-center gap-3 mb-3">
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
                      className="text-sm font-mono font-bold w-8 text-right"
                      style={{ color }}
                    >
                      {bin.fillLevel}%
                    </span>
                  </div>

                  {/* Row 4 — sensor details grid */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-[var(--bg-card)] rounded px-2 py-1.5">
                      <p className="text-muted text-xs">Lid</p>
                      <p
                        className={`text-xs font-medium capitalize ${bin.lidStatus === "open" ? "text-accent" : "text-secondary"}`}
                      >
                        {bin.lidStatus}
                      </p>
                    </div>
                    <div className="bg-[var(--bg-card)] rounded px-2 py-1.5">
                      <p className="text-muted text-xs">Buzzer</p>
                      <p
                        className={`text-xs font-medium ${bin.buzzerActive ? "text-red-400" : "text-muted"}`}
                      >
                        {bin.buzzerActive ? "Active" : "Off"}
                      </p>
                    </div>
                    <div className="bg-[var(--bg-card)] rounded px-2 py-1.5">
                      <p className="text-muted text-xs">Network</p>
                      <div className="flex items-center gap-1">
                        <div
                          className={`w-1.5 h-1.5 rounded-full ${bin.isOnline ? "bg-accent" : "bg-red-400"}`}
                        />
                        <p
                          className={`text-xs font-medium ${bin.isOnline ? "text-accent" : "text-red-400"}`}
                        >
                          {bin.isOnline ? "Online" : "Offline"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Desktop table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full  min-w-[950px]">
            <thead>
              <tr className="bg-[var(--bg-card)]">
                {[
                  "BIN ID",
                  "LOCATION",
                  "FILL LEVEL",
                  "LID STATUS",
                  "BUZZER",
                  "STATUS",
                  "ONLINE",
                  "LAST UPDATED",
                ].map((col) => (
                  <th
                    key={col}
                    className="px-5 py-3 text-left text-muted text-xs font-semibold tracking-widest whitespace-nowrap"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredBins.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-5 py-12 text-center text-muted text-sm"
                  >
                    No bins match your search.
                  </td>
                </tr>
              ) : (
                filteredBins.map((bin) => {
                  const status = getBinStatus(bin.fillLevel);
                  const color = getStatusColor(status);
                  return (
                    <tr
                      key={bin.id}
                      onClick={() => navigate(`/admin/bins/${bin.id}`)}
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
                            className="text-sm font-mono font-bold w-8"
                            style={{ color }}
                          >
                            {bin.fillLevel}%
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`text-xs font-medium capitalize ${bin.lidStatus === "open" ? "text-accent" : "text-secondary"}`}
                        >
                          {bin.lidStatus}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`text-xs font-medium ${bin.buzzerActive ? "text-red-400" : "text-muted"}`}
                        >
                          {bin.buzzerActive ? "Active" : "Off"}
                        </span>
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
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-1.5">
                          <div
                            className={`w-2 h-2 rounded-full ${bin.isOnline ? "bg-accent" : "bg-red-400"}`}
                          />
                          <span className="text-xs text-muted">
                            {bin.isOnline ? "Online" : "Offline"}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-muted text-xs font-mono">
                        {formatDate(bin.lastUpdated)}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
