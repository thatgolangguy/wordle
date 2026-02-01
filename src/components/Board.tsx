import { Row } from './Row'
import type { GameState } from '../core/types'
import { MAX_ATTEMPTS } from '../core/constants'
import { evaluateGuess } from '../core/evaluateGuess'

interface BoardProps {
  gameState: GameState
}

export function Board({ gameState }: BoardProps) {
  const rows = []
  const totalRows = MAX_ATTEMPTS

  // Render submitted guesses
  for (let i = 0; i < gameState.guesses.length; i++) {
    const guess = gameState.guesses[i]
    // Evaluate result for this guess
    const result = evaluateGuess(gameState.targetWord, guess)
    rows.push(<Row key={i} guess={guess} result={result} />)
  }

  // Render current guess row
  if (gameState.status === 'playing') {
    rows.push(<Row key="current" guess={gameState.currentGuess} isCurrent={true} />)
  }

  // Render empty rows
  const remainingRows = totalRows - rows.length
  for (let i = 0; i < remainingRows; i++) {
    rows.push(<Row key={`empty-${i}`} />)
  }

  return <div className="board">{rows}</div>
}
