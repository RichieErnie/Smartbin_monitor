export interface Bin {
  id: string;
  location: string;
  fillLevel: number;
  lidStatus: "open" | "closed";
  proximityDistance: number;
  buzzerActive: boolean;
  isOnline: boolean;
  lastUpdated: string;
  latitude: number;
  longitude: number;
  assignedCollector?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "collector" | "public";
  assignedBins?: string[];
  totalDisposals?: number;
  avatarUrl?: string;
}

export interface Alert {
  id: string;
  binId: string;
  location: string;
  type: "full" | "almost-full" | "offline";
  message: string;
  timestamp: string;
  status: "active" | "resolved";
}

export interface DisposalRecord {
  id: string;
  binId: string;
  collectorId: string;
  collectorName: string;
  fillLevelBefore: number;
  timestamp: string;
}

export interface FillHistory {
  binId: string;
  timestamp: string;
  fillLevel: number;
}