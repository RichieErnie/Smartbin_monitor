import type { Bin, User, Alert, DisposalRecord, FillHistory } from "../types";

// ── Mock Bins — real FUTA campus locations ──────────────────
export const mockBins: Bin[] = [
  {
    id: "BIN-001",
    location: "School of Engineering",
    fillLevel: 75,
    lidStatus: "closed",
    proximityDistance: 15,
    buzzerActive: false,
    isOnline: true,
    lastUpdated: "2025-10-15T10:30:00",
    latitude: 7.3012,
    longitude: 5.1392,
    assignedCollector: "collector-1",
  },
  {
    id: "BIN-002",
    location: "FUTA North Gate",
    fillLevel: 92,
    lidStatus: "closed",
    proximityDistance: 8,
    buzzerActive: true,
    isOnline: true,
    lastUpdated: "2025-10-15T10:28:00",
    latitude: 7.30707,
    longitude: 5.13978,
    assignedCollector: "collector-1",
  },
  {
    id: "BIN-003",
    location: "Student Union Building",
    fillLevel: 45,
    lidStatus: "open",
    proximityDistance: 42,
    buzzerActive: false,
    isOnline: true,
    lastUpdated: "2025-10-15T10:25:00",
    latitude: 7.2998,
    longitude: 5.1356,
    assignedCollector: "collector-2",
  },
  {
    id: "BIN-004",
    location: "FUTA Library",
    fillLevel: 71,
    lidStatus: "closed",
    proximityDistance: 200,
    buzzerActive: false,
    isOnline: true,
    lastUpdated: "2025-10-15T10:20:00",
    latitude: 7.3001,
    longitude: 5.1378,
    assignedCollector: "collector-2",
  },
  {
    id: "BIN-005",
    location: "School of Computing",
    fillLevel: 23,
    lidStatus: "closed",
    proximityDistance: 200,
    buzzerActive: false,
    isOnline: false,
    lastUpdated: "2025-10-15T09:45:00",
    latitude: 7.2989,
    longitude: 5.1401,
    assignedCollector: "collector-1",
  },
];

// ── Mock Users — one per role ───────────────────────────────
export const mockUsers: User[] = [
  {
    id: "admin-1",
    name: "Dr. Adeyemi",
    email: "admin@smartbin.com",
    role: "admin",
    avatarUrl: undefined,
  },
  {
    id: "collector-1",
    name: "John Okafor",
    email: "collector@smartbin.com",
    role: "collector",
    assignedBins: ["BIN-001", "BIN-002", "BIN-005"],
    totalDisposals: 124,
    avatarUrl: undefined,
  },
  {
    id: "collector-2",
    name: "Amaka Eze",
    email: "amaka@smartbin.com",
    role: "collector",
    assignedBins: ["BIN-003", "BIN-004"],
    totalDisposals: 89,
    avatarUrl: undefined,
  },
  {
    id: "public-1",
    name: "Richard Ogazi",
    email: "user@smartbin.com",
    role: "public",
    avatarUrl: undefined,
  },
];

// ── Mock Alerts ─────────────────────────────────────────────
export const mockAlerts: Alert[] = [
  {
    id: "alert-1",
    binId: "BIN-002",
    location: "FUTA Main Gate",
    type: "full",
    message: "Bin reached 92% capacity. Immediate collection required.",
    timestamp: "2025-10-15T10:28:00",
    status: "active",
  },
  {
    id: "alert-2",
    binId: "BIN-001",
    location: "School of Engineering",
    type: "almost-full",
    message: "Bin reached 75% capacity. Schedule collection soon.",
    timestamp: "2025-10-15T10:00:00",
    status: "active",
  },
  {
    id: "alert-3",
    binId: "BIN-004",
    location: "FUTA Library",
    type: "almost-full",
    message: "Bin reached 71% capacity.",
    timestamp: "2025-10-15T09:30:00",
    status: "active",
  },
  {
    id: "alert-4",
    binId: "BIN-005",
    location: "School of Computing",
    type: "offline",
    message: "Sensor offline. Last reading was 23%.",
    timestamp: "2025-10-15T09:45:00",
    status: "active",
  },
  {
    id: "alert-5",
    binId: "BIN-003",
    location: "Student Union Building",
    type: "full",
    message: "Bin reached 88% capacity.",
    timestamp: "2025-10-14T15:00:00",
    status: "resolved",
  },
];

// ── Mock Disposal Records ───────────────────────────────────
export const mockDisposals: DisposalRecord[] = [
  {
    id: "disposal-1",
    binId: "BIN-003",
    collectorId: "collector-2",
    collectorName: "Amaka Eze",
    fillLevelBefore: 88,
    timestamp: "2025-10-14T15:30:00Z",
  },
  {
    id: "disposal-2",
    binId: "BIN-001",
    collectorId: "collector-1",
    collectorName: "John Okafor",
    fillLevelBefore: 95,
    timestamp: "2025-10-14T10:00:00Z",
  },
  {
    id: "disposal-3",
    binId: "BIN-002",
    collectorId: "collector-1",
    collectorName: "John Okafor",
    fillLevelBefore: 82,
    timestamp: "2025-10-13T14:00:00Z",
  },
];

// ── Mock Fill History — powers the line chart ───────────────
export const mockFillHistory: FillHistory[] = [
  // BIN-001 — 7 days of readings
  { binId: "BIN-001", timestamp: "2025-10-09", fillLevel: 10 },
  { binId: "BIN-001", timestamp: "2025-10-10", fillLevel: 25 },
  { binId: "BIN-001", timestamp: "2025-10-11", fillLevel: 40 },
  { binId: "BIN-001", timestamp: "2025-10-12", fillLevel: 58 },
  { binId: "BIN-001", timestamp: "2025-10-13", fillLevel: 65 },
  { binId: "BIN-001", timestamp: "2025-10-14", fillLevel: 70 },
  { binId: "BIN-001", timestamp: "2025-10-15", fillLevel: 75 },

  // BIN-002 — fills faster
  { binId: "BIN-002", timestamp: "2025-10-09", fillLevel: 5 },
  { binId: "BIN-002", timestamp: "2025-10-10", fillLevel: 20 },
  { binId: "BIN-002", timestamp: "2025-10-11", fillLevel: 45 },
  { binId: "BIN-002", timestamp: "2025-10-12", fillLevel: 63 },
  { binId: "BIN-002", timestamp: "2025-10-13", fillLevel: 75 },
  { binId: "BIN-002", timestamp: "2025-10-14", fillLevel: 85 },
  { binId: "BIN-002", timestamp: "2025-10-15", fillLevel: 92 },

  // BIN-003
  { binId: "BIN-003", timestamp: "2025-10-09", fillLevel: 5 },
  { binId: "BIN-003", timestamp: "2025-10-10", fillLevel: 12 },
  { binId: "BIN-003", timestamp: "2025-10-11", fillLevel: 20 },
  { binId: "BIN-003", timestamp: "2025-10-12", fillLevel: 28 },
  { binId: "BIN-003", timestamp: "2025-10-13", fillLevel: 35 },
  { binId: "BIN-003", timestamp: "2025-10-14", fillLevel: 88 },
  { binId: "BIN-003", timestamp: "2025-10-15", fillLevel: 45 },

  // BIN-004
  { binId: "BIN-004", timestamp: "2025-10-09", fillLevel: 8 },
  { binId: "BIN-004", timestamp: "2025-10-10", fillLevel: 18 },
  { binId: "BIN-004", timestamp: "2025-10-11", fillLevel: 30 },
  { binId: "BIN-004", timestamp: "2025-10-12", fillLevel: 45 },
  { binId: "BIN-004", timestamp: "2025-10-13", fillLevel: 55 },
  { binId: "BIN-004", timestamp: "2025-10-14", fillLevel: 63 },
  { binId: "BIN-004", timestamp: "2025-10-15", fillLevel: 71 },

  // BIN-005
  { binId: "BIN-005", timestamp: "2025-10-09", fillLevel: 3 },
  { binId: "BIN-005", timestamp: "2025-10-10", fillLevel: 8 },
  { binId: "BIN-005", timestamp: "2025-10-11", fillLevel: 13 },
  { binId: "BIN-005", timestamp: "2025-10-12", fillLevel: 17 },
  { binId: "BIN-005", timestamp: "2025-10-13", fillLevel: 20 },
  { binId: "BIN-005", timestamp: "2025-10-14", fillLevel: 22 },
  { binId: "BIN-005", timestamp: "2025-10-15", fillLevel: 23 },
];

// ── Mock login credentials ──────────────────────────────────
export const MOCK_CREDENTIALS = [
  { email: "admin@smartbin.com", password: "admin123", userId: "admin-1" },
  {
    email: "collector@smartbin.com",
    password: "collector123",
    userId: "collector-1",
  },
  {
    email: "amaka@smartbin.com",
    password: "collector123",
    userId: "collector-2",
  },
  {
    email: "user@smartbin.com",
    password: "user123",
    userId: "public-1",
  },
];
