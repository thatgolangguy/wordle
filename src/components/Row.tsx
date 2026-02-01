import { Tile } from './Tile'
import type { LetterState } from '../core/types'
import { WORD_LENGTH } from '../core/constants'

interface RowProps {
  guess?: string
  result?: Array<{ letter: string; state: LetterState }>
  isCurrent?: boolean
}

export function Row({ guess = '', result, isCurrent = false }: RowProps) {
  const letters = guess.padEnd(WORD_LENGTH, ' ').split('').slice(0, WORD_LENGTH)

  return (
    <div className="row">
      {letters.map((letter, index) => (
        <Tile
          key={index}
          letter={letter.trim() || undefined}
          state={result?.[index]?.state}
          isRevealed={!!result}
          isCurrent={isCurrent && index === guess.length}
        />
      ))}
    </div>
  )
}
