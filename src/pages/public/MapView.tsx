import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSmartBinStore } from "../../store/useSmartBinStore";
import { getBinStatus, getStatusColor } from "../../utils/getBinStatus";
import { getDistance } from "../../utils/formatDate";
import { LogIn, MapPin, Wifi, WifiOff, Navigation } from "lucide-react";

export default function PublicMapView() {
  const navigate = useNavigate();
  const bins = useSmartBinStore((state) => state.bins);
  const currentUser = useSmartBinStore((state) => state.currentUser);
  const logout = useSmartBinStore((state) => state.logout);

  const [userLocation, setUserLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);

  const [locationError, setLocationError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocationError("Geolocation not supported");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) =>
        setUserLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        }),
      () => setLocationError("Location access denied"),
    );
  }, []);

  const filteredBins = bins.filter(
    (bin) =>
      bin.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bin.id.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const fullCount = bins.filter(
    (b) => getBinStatus(b.fillLevel) === "full",
  ).length;
  const almostCount = bins.filter(
    (b) => getBinStatus(b.fillLevel) === "almost-full",
  ).length;
  const normalCount = bins.filter(
    (b) => getBinStatus(b.fillLevel) === "normal",
  ).length;

  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      {/* ── Top bar ── */}
      <div className="bg-[var(--bg-primary)] border-b border-border px-6 py-3 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <span className="text-xl">🗑️</span>
          <div>
            <p className="text-primary font-bold text-sm leading-tight">
              SmartBin Monitor
            </p>
            <p className="text-muted text-xs">FUTA Campus — Public View</p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#22c55e]" />
            <span className="text-muted">Normal ({normalCount})</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]" />
            <span className="text-muted">Almost Full ({almostCount})</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ef4444]" />
            <span className="text-muted">Full ({fullCount})</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {userLocation ? (
            <div className="flex items-center gap-1.5 text-accent text-xs">
              <Navigation size={12} />
              <span>Location active</span>
            </div>
          ) : (
            <span className="text-muted text-xs">
              {locationError || "Getting location..."}
            </span>
          )}

          {!currentUser ? (
            <button
              onClick={() => navigate("/login")}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-accent text-white text-xs font-medium rounded-lg hover:opacity-90"
            >
              <LogIn size={12} />
              Sign In
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  navigate(
                    currentUser.role === "admin"
                      ? "/admin/dashboard"
                      : "/collector/dashboard",
                  )
                }
                className="text-xs px-3 py-1.5 border border-border text-secondary rounded-lg hover:text-primary transition-colors"
              >
                Dashboard →
              </button>
              <button
                onClick={() => {
                  logout();
                  navigate("/");
                }}
                className="text-xs px-3 py-1.5 border border-red-500/20 text-red-400 rounded-lg hover:bg-red-500/10 transition-colors"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8 space-y-6">
        {/* ── Hero text ── */}
        <div className="text-center">
          <h1 className="text-primary text-2xl font-bold mb-2">
            Campus Bin Status
          </h1>
          <p className="text-muted text-sm">
            Real-time fill levels for all SmartBins across FUTA campus
          </p>
        </div>

        {/* ── Search ── */}
        <input
          type="text"
          placeholder="Search by location or bin ID..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-[var(--bg-surface)] border border-border rounded-lg px-4 py-3 text-primary placeholder:text-muted text-sm focus:outline-none focus:border-accent transition-colors"
        />

        {/* ── Bin cards grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredBins.map((bin) => {
            const status = getBinStatus(bin.fillLevel);
            const color = getStatusColor(status);
            const distance = userLocation
              ? getDistance(
                  userLocation.lat,
                  userLocation.lng,
                  bin.latitude,
                  bin.longitude,
                )
              : null;

            return (
              <div
                key={bin.id}
                className="bg-[var(--bg-surface)] border border-border rounded-xl p-5 hover:border-accent/30 transition-all"
                style={{ borderLeftColor: color, borderLeftWidth: "3px" }}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-primary font-bold font-mono text-base">
                      {bin.id}
                    </p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <MapPin size={11} className="text-muted" />
                      <p className="text-muted text-xs">{bin.location}</p>
                    </div>
                  </div>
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
                </div>

                {/* Fill level gauge */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-muted text-xs">Fill Level</span>
                    <span
                      className="text-sm font-bold font-mono"
                      style={{ color }}
                    >
                      {bin.fillLevel}%
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-border rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${bin.fillLevel}%`,
                        backgroundColor: color,
                      }}
                    />
                  </div>
                </div>

                {/* Sensor info */}
                <div className="grid grid-cols-2 gap-2 mb-4">
                  {[
                    {
                      label: "Lid",
                      value: bin.lidStatus,
                      color: bin.lidStatus === "open" ? "#22c55e" : undefined,
                    },
                    {
                      label: "Buzzer",
                      value: bin.buzzerActive ? "Active" : "Off",
                      color: bin.buzzerActive ? "#ef4444" : undefined,
                    },
                    {
                      label: "Proximity",
                      value: `${bin.proximityDistance}cm`,
                      color: undefined,
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="bg-[var(--bg-card)] rounded-lg px-3 py-2"
                    >
                      <p className="text-muted text-xs mb-0.5">{item.label}</p>
                      <p
                        className="text-sm font-medium capitalize"
                        style={{ color: item.color ?? "var(--text-primary)" }}
                      >
                        {item.value}
                      </p>
                    </div>
                  ))}

                  {/* Online status */}
                  <div className="bg-[var(--bg-card)] rounded-lg px-3 py-2">
                    <p className="text-muted text-xs mb-0.5">Network</p>
                    <div className="flex items-center gap-1.5">
                      {bin.isOnline ? (
                        <Wifi size={12} className="text-accent" />
                      ) : (
                        <WifiOff size={12} className="text-red-400" />
                      )}
                      <p
                        className={`text-sm font-medium ${bin.isOnline ? "text-accent" : "text-red-400"}`}
                      >
                        {bin.isOnline ? "Online" : "Offline"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Distance from user */}
                {distance && (
                  <div className="flex items-center gap-1.5 text-accent text-xs font-medium border-t border-border pt-3">
                    <Navigation size={11} />
                    {distance}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p className="text-center text-muted text-xs pb-4">
          SmartBin Monitor for Federal University of Technology Akure
        </p>
      </div>
    </div>
  );
}
