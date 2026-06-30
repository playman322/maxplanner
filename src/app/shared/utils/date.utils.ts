import { Weekday } from '../../models';

export function todayString(): string {
  return formatDate(new Date());
}

export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getWeekday(date: Date): Weekday {
  return date.getDay() as Weekday;
}

export function getWeekRange(date: Date): { start: string; end: string } {
  const d = new Date(date);
  const day = d.getDay();
  const diffToMonday = day === 0 ? -6 : 1 - day;
  const monday = new Date(d);
  monday.setDate(d.getDate() + diffToMonday);
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  return { start: formatDate(monday), end: formatDate(sunday) };
}

export function generateId(): string {
  return crypto.randomUUID();
}

/**
 * Compare two "HH:mm" strings for sorting.
 * Empty/missing time is treated as +Infinity so tasks without time go last.
 */
export function compareTime(a: string, b: string): number {
  const toMinutes = (t: string) => {
    if (!t) return Infinity;
    const [h, m] = t.split(':').map(Number);
    return h * 60 + m;
  };
  return toMinutes(a) - toMinutes(b);
}
