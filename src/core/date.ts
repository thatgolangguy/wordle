/**
 * Calculate the number of days between two dates
 */
export function daysBetween(date1: Date, date2: Date): number {
  const oneDay = 24 * 60 * 60 * 1000
  const diffTime = Math.abs(date1.getTime() - date2.getTime())
  return Math.floor(diffTime / oneDay)
}

/**
 * Get today's date string in YYYY-MM-DD format (local time)
 */
export function getTodayDateString(): string {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/**
 * Check if a date string is today
 */
export function isToday(dateString: string): boolean {
  return dateString === getTodayDateString()
}

/**
 * Get the daily puzzle number based on epoch date
 */
export function getDailyPuzzleNumber(epochDate: Date = new Date('2026-01-01T00:00:00Z')): number {
  const today = new Date()
  return daysBetween(today, epochDate)
}
