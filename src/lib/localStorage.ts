import { Incident } from '../types';

const INCIDENTS_KEY = 'sice_incidents_v1';
const HISTORY_KEY = 'sice_history_v1';

export function loadIncidents(): Incident[] | null {
  try {
    const raw = localStorage.getItem(INCIDENTS_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Incident[];
  } catch {
    return null;
  }
}

export function saveIncidents(items: Incident[]) {
  try {
    localStorage.setItem(INCIDENTS_KEY, JSON.stringify(items));
  } catch {
    // ignore
  }
}

export function loadHistory(): Record<string, unknown> | null {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function saveHistory(data: Record<string, unknown>) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(data));
  } catch {
    // ignore
  }
}
