export type Letter = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I' | 'J' | 'K' | 'L' | 'M' | 'N' | 'O' | 'P' | 'Q' | 'R' | 'S' | 'T' | 'U' | 'V' | 'W' | 'X' | 'Y' | 'Z'

export type LetterState = 'absent' | 'present' | 'correct'

export type GameMode = 'daily' | 'practice'

export type GameStatus = 'playing' | 'won' | 'lost'

export interface LetterResult {
  letter: string
  state: LetterState
}

export interface GameState {
  mode: GameMode
  targetWord: string
  guesses: string[]
  currentGuess: string
  status: GameStatus
  keyboardState: Record<string, LetterState>
  puzzleNumber?: number
  date?: string
}

export interface Stats {
  gamesPlayed: number
  gamesWon: number
  currentStreak: number
  maxStreak: number
  guessDistribution: Record<number, number>
  lastPlayedDate: string | null
  dailyResults: Record<string, { guesses: number; won: boolean }>
}

export interface ToastMessage {
  id: string
  message: string
  type?: 'error' | 'success' | 'info'
}
