export function getBinStatus(fillLevel: number) {
  if (fillLevel >= 80) return "full";
  if (fillLevel >= 70) return "almost-full";
  return "normal";
}

export function getStatusColor(status: string): string {
  if (status === "full") return "#ef4444"; // red
  if (status === "almost-full") return "#f59e0b"; // amber
  return "#22c55e"; // green
}