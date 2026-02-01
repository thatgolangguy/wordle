import { EPOCH_DATE } from './constants'
import { getDailyPuzzleNumber } from './date'

let solutionsList: string[] | null = null
let allowedList: Set<string> | null = null

/**
 * Load solutions list from assets
 */
async function loadSolutions(): Promise<string[]> {
  if (solutionsList) return solutionsList

  try {
    const response = await fetch('/solutions.txt')
    const text = await response.text()
    solutionsList = text
      .split('\n')
      .map((word) => word.trim().toUpperCase())
      .filter((word) => word.length > 0)
    return solutionsList
  } catch (error) {
    console.error('Failed to load solutions:', error)
    // Fallback to a small list for development
    return ['APPLE', 'BRAVE', 'CLOUD', 'DREAM', 'EARTH', 'FLAME', 'GLASS', 'HEART', 'IMAGE', 'JOKER']
  }
}

/**
 * Load allowed guesses list from assets
 */
async function loadAllowed(): Promise<Set<string>> {
  if (allowedList) return allowedList

  try {
    const response = await fetch('/allowed.txt')
    const text = await response.text()
    const words = text
      .split('\n')
      .map((word) => word.trim().toUpperCase())
      .filter((word) => word.length > 0)
    allowedList = new Set(words)
    return allowedList
  } catch (error) {
    console.error('Failed to load allowed words:', error)
    // Fallback: use solutions as allowed
    const solutions = await loadSolutions()
    allowedList = new Set(solutions)
    return allowedList
  }
}

/**
 * Get the daily word for a given date
 */
export async function getDailyWord(_date: Date = new Date()): Promise<string> {
  const solutions = await loadSolutions()
  const puzzleNumber = getDailyPuzzleNumber(EPOCH_DATE)
  const index = puzzleNumber % solutions.length
  return solutions[index]
}

/**
 * Get a random word for practice mode, excluding used words
 */
export async function getRandomWord(excludeWords: Set<string> = new Set()): Promise<string> {
  const solutions = await loadSolutions()
  const availableWords = solutions.filter((word) => !excludeWords.has(word.toUpperCase()))
  
  if (availableWords.length === 0) {
    // If all words have been used, reset and start over
    console.log('All words have been used, starting fresh')
    return solutions[Math.floor(Math.random() * solutions.length)]
  }
  
  const index = Math.floor(Math.random() * availableWords.length)
  return availableWords[index]
}

/**
 * Check if a word is in the allowed guesses list
 */
export async function isValidGuess(word: string): Promise<boolean> {
  const allowed = await loadAllowed()
  return allowed.has(word.toUpperCase())
}
