// Helpers for date-only values (YYYY-MM-DD) shown in the visitor's own time zone.
// Display only: stored day keys (plans, streaks, history) are UTC and built in lib/store.ts.

// `new Date('2027-03-10')` is midnight UTC, which is still Mar 9 in US zones. Local noon keeps the day.
export function parseDateOnly(dateStr: string): Date {
  return new Date(`${dateStr}T12:00:00`);
}

// Today's date in the visitor's zone, as YYYY-MM-DD.
export function visitorToday(): string {
  const now = new Date();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${mm}-${dd}`;
}

// Calendar days from the visitor's today to dateStr (0 = today, negative = past).
export function daysUntil(dateStr: string): number {
  // Rounding absorbs the 23- and 25-hour days around DST changes.
  return Math.round((parseDateOnly(dateStr).getTime() - parseDateOnly(visitorToday()).getTime()) / 86400000);
}
