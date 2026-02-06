/**
 * Get today's date in YYYY-MM-DD format
 */
export function getTodayDate(): string {
  return new Date().toISOString().split('T')[0];
}

/**
 * Format a date to YYYY-MM-DD format
 */
export function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

/**
 * Parse a date string (YYYY-MM-DD) to Date object
 */
export function parseDate(dateString: string): Date {
  return new Date(dateString + 'T00:00:00');
}

/**
 * Check if a date string is today
 */
export function isToday(dateString: string): boolean {
  return dateString === getTodayDate();
}

/**
 * Get date string for N days ago
 */
export function getDateDaysAgo(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return formatDate(date);
}

/**
 * Get start and end dates for a week (starting from today)
 */
export function getWeekRange(): { startDate: string; endDate: string } {
  const today = new Date();
  const endDate = formatDate(today);
  const startDate = getDateDaysAgo(6);
  return { startDate, endDate };
}

/**
 * Get start and end dates for a month (starting from today)
 */
export function getMonthRange(): { startDate: string; endDate: string } {
  const today = new Date();
  const endDate = formatDate(today);
  const startDate = getDateDaysAgo(29);
  return { startDate, endDate };
}


