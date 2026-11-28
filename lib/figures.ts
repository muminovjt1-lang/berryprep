export type Graph = {
  x: [number, number];
  y: [number, number];
  points: [number, number][];
  alt: string;
};

export function imageSource(value: unknown): string | undefined {
  if (typeof value !== "string" || value.length > 2000) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password || url.port ||
      !/^[a-z][a-z0-9.-]*\.[a-z]{2,}$/i.test(url.hostname) ||
      /\.(local|localhost|internal|test)$/i.test(url.hostname)) return undefined;
    return url.href;
  } catch { return undefined; }
}

export function graphConfig(value: unknown): Graph | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  const { x, y, points, alt } = value as Partial<Graph>;
  const pair = (item: unknown): item is [number, number] => Array.isArray(item) && item.length === 2 &&
    item.every((n) => typeof n === "number" && Number.isFinite(n) && Math.abs(n) <= 1_000_000);
  if (!pair(x) || !pair(y) || x[1] - x[0] < .001 || y[1] - y[0] < .001 ||
      !Array.isArray(points) || points.length < 2 || points.length > 600 ||
      !points.every((point) => pair(point) && point[0] >= x[0] && point[0] <= x[1] && point[1] >= y[0] && point[1] <= y[1]) ||
      typeof alt !== "string" || !alt.trim() || alt.length > 300) return undefined;
  return { x, y, points, alt: alt.trim() };
}
