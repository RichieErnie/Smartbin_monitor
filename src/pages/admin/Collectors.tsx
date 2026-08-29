import { useEffect, useState } from "react";
import { Search, X, Plus } from "lucide-react";
import { useSmartBinStore } from "../../store/useSmartBinStore";
import { formatDate } from "../../utils/formatDate";
import type { User } from "../../types";

export default function AdminCollectors() {
  const setPageTitle = useSmartBinStore((state) => state.setPageTitle);
  const users = useSmartBinStore((state) => state.users);
  const disposals = useSmartBinStore((state) => state.disposals);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCollector, setSelectedCollector] = useState<User | null>(null);

  useEffect(() => {
    setPageTitle("Collectors");
  }, [setPageTitle]);

  // Filter only collectors
  const collectors = users.filter((u) => u.role === "collector");

  // Filter by search
  const filteredCollectors = collectors.filter(
    (c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.email.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  // Get disposals for a specific collector
  const getCollectorDisposals = (collectorId: string) =>
    disposals.filter((d) => d.collectorId === collectorId);

  return (
    <div className="flex h-full">
      {/* ── Main content ── */}
      <div className="flex-1 p-6 space-y-5 overflow-auto">
        {/* Header row */}
        <div className="flex items-center justify-between">
          <div className="relative">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              type="text"
              placeholder="Search collectors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 bg-[var(--bg-surface)] border border-border rounded-lg text-primary text-sm placeholder:text-muted focus:outline-none focus:border-accent transition-colors w-64"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-accent text-white text-sm font-medium rounded-lg hover:opacity-90 transition-opacity">
            <Plus size={15} />
            Add Collector
          </button>
        </div>

        {/* Table */}
        <div className="bg-[var(--bg-surface)] border border-border rounded-lg overflow-hidden">
          <div className="px-5 py-3 border-b border-border">
            <p className="text-muted text-xs">
              Showing{" "}
              <span className="text-primary font-medium">
                {filteredCollectors.length}
              </span>{" "}
              collectors
            </p>
          </div>
          {/* Mobile cards */}
          <div className="md:hidden divide-y divide-border">
            {filteredCollectors.length === 0 ? (
              <p className="px-5 py-8 text-center text-muted text-sm">
                No collectors found
              </p>
            ) : (
              filteredCollectors.map((collector) => {
                const collectorDisposals = getCollectorDisposals(collector.id);
                const isSelected = selectedCollector?.id === collector.id;
                return (
                  <div
                    key={collector.id}
                    onClick={() =>
                      setSelectedCollector(isSelected ? null : collector)
                    }
                    className={`p-4 cursor-pointer transition-colors ${
                      isSelected ? "bg-accent/5" : "hover:bg-[var(--bg-card)]"
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                        <span className="text-accent font-bold">
                          {collector.name[0].toUpperCase()}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-primary text-sm font-medium">
                          {collector.name}
                        </p>
                        <p className="text-muted text-xs truncate">
                          {collector.email}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-full bg-accent" />
                        <span className="text-xs text-muted">Active</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-[var(--bg-card)] rounded px-3 py-2">
                        <p className="text-muted text-xs">Disposals</p>
                        <p className="text-primary font-bold">
                          {collectorDisposals.length}
                        </p>
                      </div>
                      <div className="bg-[var(--bg-card)] rounded px-3 py-2">
                        <p className="text-muted text-xs">Assigned Bins</p>
                        <p className="text-primary font-bold">
                          {collector.assignedBins?.length ?? 0}
                        </p>
                      </div>
                    </div>

                    {/* Assigned bin tags */}
                    <div className="flex flex-wrap gap-1 mt-2">
                      {collector.assignedBins?.map((binId: string) => (
                        <span
                          key={binId}
                          className="text-xs px-2 py-0.5 bg-[var(--bg-surface)] border border-border rounded font-mono"
                        >
                          {binId}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Desktop table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[var(--bg-card)]">
                  {[
                    "COLLECTOR",
                    "EMAIL",
                    "ASSIGNED BINS",
                    "TOTAL DISPOSALS",
                    "STATUS",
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
                {filteredCollectors.map((collector) => {
                  const collectorDisposals = getCollectorDisposals(
                    collector.id,
                  );
                  const isSelected = selectedCollector?.id === collector.id;

                  return (
                    <tr
                      key={collector.id}
                      onClick={() =>
                        setSelectedCollector(isSelected ? null : collector)
                      }
                      className={`cursor-pointer transition-colors ${
                        isSelected
                          ? "bg-accent/5 border-l-2 border-l-accent"
                          : "hover:bg-[var(--bg-card)]"
                      }`}
                    >
                      {/* Collector name + avatar */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                            <span className="text-accent text-sm font-bold">
                              {collector.name[0].toUpperCase()}
                            </span>
                          </div>
                          <span className="text-primary text-sm font-medium">
                            {collector.name}
                          </span>
                        </div>
                      </td>

                      {/* Email */}
                      <td className="px-5 py-4 text-secondary text-sm">
                        {collector.email}
                      </td>

                      {/* Assigned bins */}
                      <td className="px-5 py-4">
                        <div className="flex flex-wrap gap-1">
                          {collector.assignedBins?.map((binId: string) => (
                            <span
                              key={binId}
                              className="text-xs px-2 py-0.5 bg-[var(--bg-card)] border border-border rounded font-mono"
                            >
                              {binId}
                            </span>
                          ))}
                        </div>
                      </td>

                      {/* Total disposals */}
                      <td className="px-5 py-4">
                        <span className="text-primary text-sm font-bold">
                          {collectorDisposals.length}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1.5">
                          <div className="w-2 h-2 rounded-full bg-accent" />
                          <span className="text-xs text-muted">Active</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ── Slide-out panel ── */}
      {selectedCollector && (
        <div className="fixed md:relative inset-0 md:inset-auto md:w-80 border-l border-border bg-[var(--bg-surface)] flex flex-col overflow-auto shrink-0 z-50 md:z-auto">
          {/* Panel header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <p className="text-primary text-sm font-semibold sm:px-10">
              Collector Profile
            </p>
            <button
              onClick={() => setSelectedCollector(null)}
              className="text-muted hover:text-primary transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          {/* Profile info */}
          <div className="p-5 border-b border-border">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 rounded-full bg-accent/20 border-2 border-accent/30 flex items-center justify-center">
                <span className="text-accent text-2xl font-bold">
                  {selectedCollector.name[0].toUpperCase()}
                </span>
              </div>
              <div>
                <p className="text-primary font-semibold">
                  {selectedCollector.name}
                </p>
                <p className="text-muted text-xs">{selectedCollector.email}</p>
                <span className="inline-block mt-1 text-xs px-2 py-0.5 bg-accent/10 text-accent rounded-full">
                  Active Now
                </span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[var(--bg-card)] border border-border rounded-lg p-3 text-center">
                <p className="text-primary text-xl font-bold">
                  {getCollectorDisposals(selectedCollector.id).length}
                </p>
                <p className="text-muted text-xs mt-0.5">Total Disposals</p>
              </div>
              <div className="bg-[var(--bg-card)] border border-border rounded-lg p-3 text-center">
                <p className="text-primary text-xl font-bold">
                  {selectedCollector.assignedBins?.length ?? 0}
                </p>
                <p className="text-muted text-xs mt-0.5">Assigned Bins</p>
              </div>
            </div>
          </div>

          {/* Assigned bins */}
          <div className="p-5 border-b border-border">
            <p className="text-muted text-xs font-semibold uppercase tracking-widest mb-3">
              Assigned Bins
            </p>
            <div className="flex flex-wrap gap-2">
              {selectedCollector.assignedBins?.map((binId) => (
                <span
                  key={binId}
                  className="text-xs px-2.5 py-1 bg-[var(--bg-card)] border border-border rounded-lg font-mono text-primary"
                >
                  {binId}
                </span>
              ))}
            </div>
          </div>

          {/* Recent disposals */}
          <div className="p-5 flex-1">
            <p className="text-muted text-xs font-semibold uppercase tracking-widest mb-3">
              Recent Disposals
            </p>
            <div className="space-y-3">
              {getCollectorDisposals(selectedCollector.id).length === 0 ? (
                <p className="text-muted text-sm">No disposals yet</p>
              ) : (
                getCollectorDisposals(selectedCollector.id).map((disposal) => (
                  <div
                    key={disposal.id}
                    className="bg-[var(--bg-card)] border border-border rounded-lg p-3"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-primary text-sm font-mono font-bold">
                        {disposal.binId}
                      </span>
                      <span className="text-muted text-xs">
                        {formatDate(disposal.timestamp)}
                      </span>
                    </div>
                    <p className="text-muted text-xs">
                      Fill level before: {disposal.fillLevelBefore}%
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
