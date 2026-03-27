import type { Scan } from "../types/scan";

const KEY = "veriface_scans";

export function listScans(): Scan[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Scan[];
  } catch {
    return [];
  }
}

export function addScan(scan: Scan): void {
  const existing = listScans();
  // keep most recent first, cap at 20
  const updated = [scan, ...existing].slice(0, 20);
  localStorage.setItem(KEY, JSON.stringify(updated));
}

export function clearHistory(): void {
  localStorage.removeItem(KEY);
}
