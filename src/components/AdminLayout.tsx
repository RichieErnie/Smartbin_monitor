import { Outlet, Navigate } from "react-router-dom";
import { Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useSmartBinStore } from "../store/useSmartBinStore";
import Sidebar from "./Sidebar";

// ── Top Navbar ─────────────────────────────────────────────
function TopNav() {
  const navigate    = useNavigate()
  const currentUser = useSmartBinStore((state) => state.currentUser)
  const alerts      = useSmartBinStore((state) => state.alerts)
  const pageTitle   = useSmartBinStore((state) => state.pageTitle)

  const activeAlerts = alerts.filter((a) => a.status === 'active').length

  return (
    <header className="h-14 bg-[var(--bg-primary)] border-b border-border flex items-center justify-between px-4 md:px-6 shrink-0">
      {/* Left — title with space for hamburger on mobile */}
      <h1 className="text-primary font-semibold text-base pl-8 md:pl-0">
        {pageTitle}
      </h1>

      <div className="flex items-center gap-3 md:gap-6">
        <p className="text-muted text-xs hidden lg:block">
          Last sync: <span className="text-accent font-mono">2m ago</span>
        </p>

        <button
          onClick={() => navigate('/admin/alerts')}
          className="relative text-muted hover:text-primary transition-colors"
        >
          <Bell size={18} />
          {activeAlerts > 0 && (
            <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {activeAlerts}
            </span>
          )}
        </button>

        {currentUser && (
          <div className="w-8 h-8 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center">
            <span className="text-accent text-xs font-bold">
              {currentUser.name[0].toUpperCase()}
            </span>
          </div>
        )}
      </div>
    </header>
  )
}

// ── Admin Layout ───────────────────────────────────────────
export default function AdminLayout() {
  const currentUser = useSmartBinStore((state) => state.currentUser);

  // Not logged in → go to login
  if (!currentUser) return <Navigate to="/login" />;

  // Wrong role → go to their correct home
  if (currentUser?.role !== "admin") {
    return (
      <Navigate
        to={currentUser.role === "collector" ? "/collector/dashboard" : "/"}
      />
    );
  }

  return (
    <div className="flex h-screen bg-[var(--bg-primary)] overflow-hidden">
      <Sidebar role="admin" />

      {/* Right side — navbar + page content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <TopNav />
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
