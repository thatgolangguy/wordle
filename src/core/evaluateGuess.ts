import type { LetterResult, LetterState } from './types'

/**
 * Two-pass algorithm for evaluating guesses with correct duplicate handling
 * 
 * First pass: Mark correct positions (greens)
 * Second pass: Mark present letters (yellows), respecting remaining counts
 */
export function evaluateGuess(target: string, guess: string): LetterResult[] {
  // Normalize to uppercase
  const targetUpper = target.toUpperCase()
  const guessUpper = guess.toUpperCase()

  const result: LetterResult[] = Array(guessUpper.length).fill(null).map((_, i) => ({
    letter: guessUpper[i],
    state: 'absent' as LetterState,
  }))

  // Create frequency map of target word
  const counts: Record<string, number> = {}
  for (const letter of targetUpper) {
    counts[letter] = (counts[letter] || 0) + 1
  }

  // First pass: mark correct positions (greens)
  for (let i = 0; i < guessUpper.length; i++) {
    if (guessUpper[i] === targetUpper[i]) {
      result[i].state = 'correct'
      counts[guessUpper[i]]--
    }
  }

  // Second pass: mark present letters (yellows)
  for (let i = 0; i < guessUpper.length; i++) {
    if (result[i].state !== 'correct') {
      const letter = guessUpper[i]
      if (counts[letter] > 0) {
        result[i].state = 'present'
        counts[letter]--
      }
    }
  }

  return result
}
