import type { GameState } from './types'
import { evaluateGuess } from './evaluateGuess'

/**
 * Generate emoji grid for sharing
 */
export function generateShareText(state: GameState): string {
  const lines: string[] = []
  const puzzleInfo = state.mode === 'daily' && state.puzzleNumber
    ? `Wordle ${state.puzzleNumber}`
    : 'Wordle Practice'

  lines.push(puzzleInfo)

  if (state.status === 'won') {
    lines.push(`${state.guesses.length}/${state.mode === 'daily' ? '6' : '∞'}`)
  } else {
    lines.push('X/6')
  }

  lines.push('') // Empty line

  // Generate emoji grid
  for (const guess of state.guesses) {
    const results = evaluateGuess(state.targetWord, guess)
    const emojiRow = results
      .map((result) => {
        if (result.state === 'correct') return '🟩'
        if (result.state === 'present') return '🟨'
        return '⬛'
      })
      .join('')
    lines.push(emojiRow)
  }

  return lines.join('\n')
}

/**
 * Copy text to clipboard
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch (error) {
    console.error('Failed to copy to clipboard:', error)
    return false
  }
}
