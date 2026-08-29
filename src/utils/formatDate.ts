export function formatDate(dateString: string): string {
  if (!dateString) return "—";

  // Ensure timezone is specified — add Z if missing
  const normalized =
    dateString.includes("Z") || dateString.includes("+")
      ? dateString
      : dateString + "Z";

  const date = new Date(normalized);
  if (isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(date);
}

export function getDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
): string {
  const R = 6371000; // Earth radius in metres
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // distance in metres

  if (d < 1000) return `${Math.round(d)}m away`;
  return `${(d / 1000).toFixed(1)}km away`;
}
