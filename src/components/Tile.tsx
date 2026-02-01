import type { LetterState } from '../core/types'

interface TileProps {
  letter?: string
  state?: LetterState
  isRevealed?: boolean
  isCurrent?: boolean
}

export function Tile({ letter, state, isRevealed = false, isCurrent = false }: TileProps) {
  const getStateClass = () => {
    if (!isRevealed && !letter) return 'empty'
    if (!isRevealed && letter) return 'filled'
    return state || 'absent'
  }

  return (
    <div
      className={`tile ${getStateClass()} ${isRevealed ? 'revealed' : ''} ${isCurrent ? 'current' : ''}`}
      aria-label={letter ? `${letter} ${state || 'empty'}` : 'empty tile'}
    >
      {letter}
    </div>
  )
}
