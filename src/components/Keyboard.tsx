import type { LetterState } from '../core/types'
import { KEYBOARD_ROWS } from '../core/constants'

interface KeyboardProps {
  keyboardState: Record<string, LetterState>
  onKeyPress: (key: string) => void
  isHiding?: boolean
}

export function Keyboard({ keyboardState, onKeyPress, isHiding = false }: KeyboardProps) {
  const getKeyClass = (key: string): string => {
    const state = keyboardState[key]
    return state ? `key-${state}` : ''
  }

  const handleKeyClick = (key: string) => {
    onKeyPress(key)
  }

  return (
    <div className={`keyboard ${isHiding ? 'hiding' : ''}`}>
      {KEYBOARD_ROWS.map((row, rowIndex) => (
        <div key={rowIndex} className="keyboard-row">
          {row.map((key) => (
            <button
              key={key}
              className={`key ${getKeyClass(key)}`}
              onClick={() => handleKeyClick(key)}
              aria-label={`${key} key`}
            >
              {key}
            </button>
          ))}
        </div>
      ))}
      <div className="keyboard-row">
        <button className="key key-enter" onClick={() => handleKeyClick('Enter')}>
          ENTER
        </button>
        <button className="key key-backspace" onClick={() => handleKeyClick('Backspace')}>
          ⌫
        </button>
      </div>
    </div>
  )
}
