import { create } from "zustand";
import type { User, Bin, Alert, DisposalRecord, FillHistory } from "../types";
import {
  mockUsers,
  mockBins,
  mockAlerts,
  mockDisposals,
  mockFillHistory,
  MOCK_CREDENTIALS,
} from "../data/mockData";

interface SmartBinStore {
  // ── State ────────────────────────────
  users: User[];
  currentUser: User | null;
  bins: Bin[];
  alerts: Alert[];
  disposals: DisposalRecord[];
  fillHistory: FillHistory[];
  pageTitle: string;
  setPageTitle: (title: string) => void;
  isDark: boolean;

  // ── Auth ─────────────────────────────
  login: (email: string, password: string) => boolean;
  logout: () => void;

  // ── Bin ──────────────────────────────
  updateBin: (binId: string, data: Partial<Bin>) => void;

  // ── Alert ─────────────────────────────
  resolveAlert: (alertId: string) => void;

  // ── Disposal ──────────────────────────
  disposeBin: (binId: string, collectorId: string) => void;

  // ── Theme ─────────────────────────────
  toggleTheme: () => void;
}

export const useSmartBinStore = create<SmartBinStore>()((set, get) => ({
  // ── Initial State ─────────────────────────────────────────
  users: mockUsers,
  currentUser: null,
  bins: mockBins,
  alerts: mockAlerts,
  disposals: mockDisposals,
  fillHistory: mockFillHistory,
  pageTitle: "Dashboard",
  setPageTitle: (title) => set({ pageTitle: title }),
  isDark: localStorage.getItem("theme") !== "light",

  // ── Login ─────────────────────────────────────────────────
  login: (email, password) => {
    const credential = MOCK_CREDENTIALS.find(
      (c) => c.email === email && c.password === password,
    );
    if (!credential) return false;

    const user = mockUsers.find((u) => u.id === credential.userId);
    if (!user) return false;

    set({ currentUser: user });
    localStorage.setItem("smartbin-user", JSON.stringify(user));
    return true;
  },

  // ── Logout ────────────────────────────────────────────────
  logout: () => {
    set({ currentUser: null });
    localStorage.removeItem("smartbin-user");
  },

  // ── Update bin sensor data ────────────────────────────────
  updateBin: (binId, data) =>
    set((state) => ({
      bins: state.bins.map((bin) =>
        bin.id === binId ? { ...bin, ...data } : bin,
      ),
    })),

  // ── Resolve alert ─────────────────────────────────────────
  resolveAlert: (alertId) =>
    set((state) => ({
      alerts: state.alerts.map((alert) =>
        alert.id === alertId
          ? { ...alert, status: "resolved" as const }
          : alert,
      ),
    })),

  // ── Collector disposes a bin ──────────────────────────────
  disposeBin: (binId, collectorId) => {
    const state = get();
    const bin = state.bins.find((b) => b.id === binId);
    const collector = state.currentUser;

    if (!bin || !collector) return;

    const disposal: DisposalRecord = {
      id: `disposal-${Date.now()}`,
      binId,
      collectorId,
      collectorName: collector.name,
      fillLevelBefore: bin.fillLevel,
      timestamp: new Date().toISOString(),
    };

    set((state) => ({
      // Reset bin fill level to 0
      bins: state.bins.map((b) =>
        b.id === binId
          ? {
              ...b,
              fillLevel: 0,
              buzzerActive: false,
              lidStatus: "closed" as const,
            }
          : b,
      ),
      // Add disposal record
      disposals: [disposal, ...state.disposals],
      // Update collector's total disposals
      currentUser:
        state.currentUser?.id === collectorId
          ? {
              ...state.currentUser,
              totalDisposals: (state.currentUser.totalDisposals ?? 0) + 1,
            }
          : state.currentUser,
    }));
  },

  // ── Toggle theme ──────────────────────────────────────────
  toggleTheme: () =>
    set((state) => {
      const newIsDark = !state.isDark;
      document.documentElement.classList.toggle("dark", newIsDark);
      localStorage.setItem("theme", newIsDark ? "dark" : "light");
      return { isDark: newIsDark };
    }),
}));
