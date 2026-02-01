import type { GameMode } from '../core/types'

interface HeaderProps {
  mode: GameMode
  puzzleNumber?: number
  onStatsClick: () => void
  onSettingsClick: () => void
}

export function Header({ mode, puzzleNumber, onStatsClick, onSettingsClick }: HeaderProps) {
  const title = mode === 'daily' && puzzleNumber ? `Wordle ${puzzleNumber}` : 'Wordle Practice'

  return (
    <header className="header">
      <button className="header-button" onClick={onSettingsClick} aria-label="Settings">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="3" />
          <path d="M12 1v6m0 6v6M5.64 5.64l4.24 4.24m4.24 4.24l4.24 4.24M1 12h6m6 0h6M5.64 18.36l4.24-4.24m4.24-4.24l4.24-4.24" />
        </svg>
      </button>
      <h1 className="header-title">{title}</h1>
      <button className="header-button" onClick={onStatsClick} aria-label="Statistics">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      </button>
    </header>
  )
}
