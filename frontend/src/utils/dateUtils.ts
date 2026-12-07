import { addDays, format, parseISO, subDays } from 'date-fns';

export function getTodayDateString(referenceDate: Date = new Date()): string {
  return format(referenceDate, 'yyyy-MM-dd');
}

export function shiftDateString(dateStr: string, deltaDays: number): string {
  const parsed = parseISO(dateStr);
  const shifted = deltaDays >= 0 ? addDays(parsed, deltaDays) : subDays(parsed, Math.abs(deltaDays));
  return format(shifted, 'yyyy-MM-dd');
}

export function formatDisplayDate(dateStr: string, todayStr: string = getTodayDateString()): string {
  const parsed = parseISO(dateStr);
  const shortDate = format(parsed, 'MMM d');
  if (dateStr === todayStr) {
    return `Today, ${shortDate}`;
  }
  if (dateStr === shiftDateString(todayStr, -1)) {
    return `Yesterday, ${shortDate}`;
  }
  return format(parsed, 'EEE, MMM d');
}
