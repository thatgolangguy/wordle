import type { GameState, Stats } from './types'
import { getTodayDateString } from './date'

const STORAGE_VERSION = 1
const GAME_STATE_KEY = 'wordle-game-state'
const STATS_KEY = 'wordle-stats'
const VERSION_KEY = 'wordle-version'
const USED_WORDS_KEY = 'wordle-used-words'

/**
 * Initialize storage with version check
 */
function initStorage(): void {
  const storedVersion = localStorage.getItem(VERSION_KEY)
  if (storedVersion !== String(STORAGE_VERSION)) {
    // Clear old data on version change
    localStorage.removeItem(GAME_STATE_KEY)
    localStorage.removeItem(STATS_KEY)
    localStorage.setItem(VERSION_KEY, String(STORAGE_VERSION))
  }
}

/**
 * Save game state to localStorage
 */
export function saveGameState(state: GameState): void {
  initStorage()
  try {
    localStorage.setItem(GAME_STATE_KEY, JSON.stringify(state))
  } catch (error) {
    console.error('Failed to save game state:', error)
  }
}

/**
 * Load game state from localStorage
 */
export function loadGameState(): GameState | null {
  initStorage()
  try {
    const stored = localStorage.getItem(GAME_STATE_KEY)
    if (!stored) return null

    const state = JSON.parse(stored) as GameState
    // If it's a daily game and not today, clear it
    if (state.mode === 'daily' && state.date && state.date !== getTodayDateString()) {
      localStorage.removeItem(GAME_STATE_KEY)
      return null
    }

    return state
  } catch (error) {
    console.error('Failed to load game state:', error)
    return null
  }
}

/**
 * Clear game state
 */
export function clearGameState(): void {
  localStorage.removeItem(GAME_STATE_KEY)
}

/**
 * Load stats from localStorage
 */
export function loadStats(): Stats {
  initStorage()
  try {
    const stored = localStorage.getItem(STATS_KEY)
    if (stored) {
      return JSON.parse(stored) as Stats
    }
  } catch (error) {
    console.error('Failed to load stats:', error)
  }

  // Return default stats
  return {
    gamesPlayed: 0,
    gamesWon: 0,
    currentStreak: 0,
    maxStreak: 0,
    guessDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 },
    lastPlayedDate: null,
    dailyResults: {},
  }
}

/**
 * Save stats to localStorage
 */
export function saveStats(stats: Stats): void {
  initStorage()
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats))
  } catch (error) {
    console.error('Failed to save stats:', error)
  }
}

/**
 * Get list of used words from localStorage
 */
export function getUsedWords(): Set<string> {
  initStorage()
  try {
    const stored = localStorage.getItem(USED_WORDS_KEY)
    if (stored) {
      const words = JSON.parse(stored) as string[]
      return new Set(words)
    }
  } catch (error) {
    console.error('Failed to load used words:', error)
  }
  return new Set<string>()
}

/**
 * Add a word to the used words list
 */
export function addUsedWord(word: string): void {
  initStorage()
  try {
    const usedWords = getUsedWords()
    usedWords.add(word.toUpperCase())
    localStorage.setItem(USED_WORDS_KEY, JSON.stringify(Array.from(usedWords)))
  } catch (error) {
    console.error('Failed to save used word:', error)
  }
}

/**
 * Clear used words (optional, for reset functionality)
 */
export function clearUsedWords(): void {
  localStorage.removeItem(USED_WORDS_KEY)
}
