import type { Stats } from './types'
import { loadStats, saveStats } from './storage'
import { getTodayDateString, isToday } from './date'

/**
 * Update stats after a game ends
 */
export function updateStats(won: boolean, guesses: number, mode: 'daily' | 'practice'): Stats {
  const stats = loadStats()
  const today = getTodayDateString()

  // Only update stats for daily mode
  if (mode === 'daily') {
    // Check if we already played today
    if (stats.dailyResults[today]) {
      // Don't update if already played today
      return stats
    }

    stats.gamesPlayed++
    if (won) {
      stats.gamesWon++
      stats.guessDistribution[guesses as keyof typeof stats.guessDistribution]++

      // Update streak
      if (stats.lastPlayedDate) {
        if (isToday(stats.lastPlayedDate)) {
          // Same day, don't change streak
        } else {
          // Check if consecutive day
          const lastDate = new Date(stats.lastPlayedDate)
          const todayDate = new Date(today)
          const daysDiff = Math.floor((todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24))

          if (daysDiff === 1) {
            // Consecutive day
            stats.currentStreak++
          } else {
            // Not consecutive, reset streak
            stats.currentStreak = 1
          }
        }
      } else {
        // First game
        stats.currentStreak = 1
      }

      stats.maxStreak = Math.max(stats.maxStreak, stats.currentStreak)
    } else {
      // Lost, reset streak
      stats.currentStreak = 0
    }

    stats.lastPlayedDate = today
    stats.dailyResults[today] = { guesses, won }
  }

  saveStats(stats)
  return stats
}
