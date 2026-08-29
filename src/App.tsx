import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { useSmartBinStore } from "./store/useSmartBinStore";

// Layouts
import AdminLayout from "./components/AdminLayout";
import CollectorLayout from "./components/CollectorLayout";

// Admin pages
import AdminDashboard from "./pages/admin/Dashboard";
import AdminBins from "./pages/admin/Bins";
import AdminBinDetail from "./pages/admin/BinDetail";
import AdminCollectors from "./pages/admin/Collectors";
import AdminAlerts from "./pages/admin/Alerts";
import AdminAnalytics from "./pages/admin/Analytics";
import AdminSettings from "./pages/admin/Settings";

// Collector pages
import CollectorDashboard from "./pages/collector/Dashboard";
import CollectorBinDetail from "./pages/collector/BinDetail";
import CollectorDisposals from "./pages/collector/Disposals";

// Public pages
import MapView from "./pages/public/MapView";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

export default function App() {
  const isDark = useSmartBinStore((state) => state.isDark);

  // Apply theme on mount and when isDark changes
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  // Restore user from localStorage on app start
  useEffect(() => {
    const saved = localStorage.getItem("smartbin-user");
    if (saved) {
      try {
        const user = JSON.parse(saved);
        useSmartBinStore.setState({ currentUser: user });
      } catch {
        localStorage.removeItem("smartbin-user");
      }
    }
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        {/* ── Public routes ── */}
        <Route path="/" element={<MapView />} />
        <Route path="/login" element={<Login />} />

        {/* ── Admin routes ── */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="bins" element={<AdminBins />} />
          <Route path="bins/:id" element={<AdminBinDetail />} />
          <Route path="collectors" element={<AdminCollectors />} />
          <Route path="alerts" element={<AdminAlerts />} />
          <Route path="analytics" element={<AdminAnalytics />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>
        {/* ── Collector routes ── */}
        <Route path="/collector" element={<CollectorLayout />}>
          <Route index element={<Navigate to="dashboard" />} />
          <Route path="dashboard" element={<CollectorDashboard />} />
          <Route path="bins/:id" element={<CollectorBinDetail />} />
          <Route path="disposals" element={<CollectorDisposals />} />
        </Route>

        {/* ── 404 ── */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
