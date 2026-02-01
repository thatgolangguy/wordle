import { useState, useEffect, useCallback } from 'react'
import { Board } from './components/Board'
import { Keyboard } from './components/Keyboard'
import { Header } from './components/Header'
import { Toast } from './components/Toast'
import { Modal } from './components/Modal'
import { StatsModal } from './components/StatsModal'
import type { GameState, GameMode, ToastMessage } from './core/types'
import { WORD_LENGTH, MAX_ATTEMPTS } from './core/constants'
import { getDailyWord, getRandomWord, isValidGuess } from './core/wordlists'
import { evaluateGuess } from './core/evaluateGuess'
import {
  loadGameState,
  saveGameState,
  clearGameState,
  loadStats,
  getUsedWords,
  addUsedWord,
} from './core/storage'
import { updateStats } from './core/stats'
import { generateShareText, copyToClipboard } from './core/share'
import { getTodayDateString, getDailyPuzzleNumber } from './core/date'

function App() {
  const [gameState, setGameState] = useState<GameState | null>(null)
  const [stats, setStats] = useState(loadStats())
  const [toast, setToast] = useState<ToastMessage | null>(null)
  const [showStats, setShowStats] = useState(false)
  const [showEndModal, setShowEndModal] = useState(false)
  const [mode, setMode] = useState<GameMode>('daily')
  const [keyboardHiding, setKeyboardHiding] = useState(false)

  // Initialize game
  useEffect(() => {
    const initializeGame = async () => {
      const savedState = loadGameState()
      if (savedState && savedState.mode === mode) {
        // Don't track saved games as used - they're already in progress
        setGameState(savedState)
        return
      }

      // Create new game
      const usedWords = mode === 'practice' ? getUsedWords() : new Set<string>()
      const targetWord =
        mode === 'daily' ? await getDailyWord() : await getRandomWord(usedWords)
      const puzzleNumber = mode === 'daily' ? getDailyPuzzleNumber() : undefined
      const date = mode === 'daily' ? getTodayDateString() : undefined

      // Track the word as used (only in practice mode)
      if (mode === 'practice') {
        addUsedWord(targetWord)
      }

      const newState: GameState = {
        mode,
        targetWord,
        guesses: [],
        currentGuess: '',
        status: 'playing',
        keyboardState: {},
        puzzleNumber,
        date,
      }

      setGameState(newState)
      saveGameState(newState)
    }

    initializeGame()
  }, [mode])

  // Handle keyboard input
  const handleKeyPress = useCallback(
    async (key: string) => {
      if (!gameState || gameState.status !== 'playing') return

      if (key === 'Enter') {
        // Submit guess
        if (gameState.currentGuess.length < WORD_LENGTH) {
          showToast('Not enough letters', 'error')
          return
        }

        const isValid = await isValidGuess(gameState.currentGuess)
        if (!isValid) {
          showToast('Not in word list', 'error')
          return
        }

        const newGuess = gameState.currentGuess.toUpperCase()
        const newGuesses = [...gameState.guesses, newGuess]
        const result = evaluateGuess(gameState.targetWord, newGuess)

        // Update keyboard state
        const newKeyboardState = { ...gameState.keyboardState }
        result.forEach(({ letter, state }) => {
          const currentState = newKeyboardState[letter]
          // Precedence: correct > present > absent
          if (!currentState || state === 'correct' || (state === 'present' && currentState === 'absent')) {
            newKeyboardState[letter] = state
          }
        })

        // Check win/loss
        const won = newGuess === gameState.targetWord
        const lost = !won && newGuesses.length >= MAX_ATTEMPTS

        let newStatus: 'playing' | 'won' | 'lost' = 'playing'
        if (won) {
          newStatus = 'won'
          showToast(['Great!', 'Nice!', 'Close one!'][Math.floor(Math.random() * 3)], 'success')
          const updatedStats = updateStats(true, newGuesses.length, gameState.mode)
          setStats(updatedStats)
          // Trigger keyboard animation
          setKeyboardHiding(true)
        } else if (lost) {
          newStatus = 'lost'
          const updatedStats = updateStats(false, MAX_ATTEMPTS, gameState.mode)
          setStats(updatedStats)
          // Trigger keyboard animation
          setKeyboardHiding(true)
        }

        const updatedState: GameState = {
          ...gameState,
          guesses: newGuesses,
          currentGuess: '',
          status: newStatus,
          keyboardState: newKeyboardState,
        }

        setGameState(updatedState)
        saveGameState(updatedState)
      } else if (key === 'Backspace') {
        // Delete last letter
        setGameState({
          ...gameState,
          currentGuess: gameState.currentGuess.slice(0, -1),
        })
      } else if (/^[A-Za-z]$/.test(key)) {
        // Add letter
        if (gameState.currentGuess.length < WORD_LENGTH) {
          setGameState({
            ...gameState,
            currentGuess: gameState.currentGuess + key.toUpperCase(),
          })
        }
      }
    },
    [gameState]
  )

  // Physical keyboard handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === 'Backspace') {
        handleKeyPress(e.key)
      } else if (/^[A-Za-z]$/.test(e.key)) {
        handleKeyPress(e.key.toUpperCase())
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyPress])

  const showToast = (message: string, type: 'error' | 'success' | 'info' = 'info') => {
    setToast({ id: Date.now().toString(), message, type })
  }

  const handleShare = async () => {
    if (!gameState) return
    const shareText = generateShareText(gameState)
    const success = await copyToClipboard(shareText)
    if (success) {
      showToast('Results copied to clipboard!', 'success')
    } else {
      showToast('Failed to copy to clipboard', 'error')
    }
  }

  const handleNewGame = async () => {
    setShowEndModal(false)
    setKeyboardHiding(false)
    
    // Track the current word as used before getting a new one (only in practice mode)
    if (gameState?.targetWord && mode === 'practice') {
      addUsedWord(gameState.targetWord)
    }

    const usedWords = mode === 'practice' ? getUsedWords() : new Set<string>()
    const targetWord =
      mode === 'daily' ? await getDailyWord() : await getRandomWord(usedWords)
    const puzzleNumber = mode === 'daily' ? getDailyPuzzleNumber() : undefined
    const date = mode === 'daily' ? getTodayDateString() : undefined

    // Track the new word as used (only in practice mode)
    if (mode === 'practice') {
      addUsedWord(targetWord)
    }

    const newState: GameState = {
      mode,
      targetWord,
      guesses: [],
      currentGuess: '',
      status: 'playing',
      keyboardState: {},
      puzzleNumber,
      date,
    }

    setGameState(newState)
    saveGameState(newState)
  }

  const handleModeChange = (newMode: GameMode) => {
    setMode(newMode)
    clearGameState()
    setShowEndModal(false)
  }

  if (!gameState) {
    return <div className="loading">Loading...</div>
  }

  return (
    <div className="app">
      <Header
        mode={gameState.mode}
        puzzleNumber={gameState.puzzleNumber}
        onStatsClick={() => setShowStats(true)}
        onSettingsClick={() => {}}
      />

      <div className="game-container">
        <Board gameState={gameState} />
        {gameState.status === 'playing' && (
          <Keyboard
            keyboardState={gameState.keyboardState}
            onKeyPress={handleKeyPress}
            isHiding={keyboardHiding}
          />
        )}
        {gameState.status !== 'playing' && (
          <div className="game-over-message">
            <h2 className="game-over-title">
              {gameState.status === 'won' ? '🎉 Congratulations!' : 'BETTER LUCK NEXT TIME'}
            </h2>
            <p className="game-over-text">
              {gameState.status === 'won'
                ? `You got it in ${gameState.guesses.length} ${gameState.guesses.length === 1 ? 'guess' : 'guesses'}!`
                : `The word was: ${gameState.targetWord}`}
            </p>
            <div className="game-over-actions">
              <button className="button button-primary" onClick={handleShare}>
                Share
              </button>
              <button className="button button-primary" onClick={handleNewGame}>
                Wordle Again
              </button>
            </div>
          </div>
        )}
      </div>

      <Toast toast={toast} onClose={() => setToast(null)} />

      <StatsModal
        isOpen={showStats}
        onClose={() => setShowStats(false)}
        stats={stats}
      />

      <Modal
        isOpen={showEndModal}
        onClose={() => setShowEndModal(false)}
        title={gameState.status === 'won' ? 'Congratulations!' : 'Better luck next time!'}
      >
        <div className="end-modal-content">
          <p>
            {gameState.status === 'won'
              ? `You got it in ${gameState.guesses.length} ${gameState.guesses.length === 1 ? 'guess' : 'guesses'}!`
              : `The word was: ${gameState.targetWord}`}
          </p>
          <div className="end-modal-actions">
            <button className="button button-primary" onClick={handleShare}>
              Share
            </button>
            <button className="button button-secondary" onClick={handleNewGame}>
              New Game
            </button>
            <button className="button button-secondary" onClick={() => setShowEndModal(false)}>
              Close
            </button>
          </div>
          {gameState.mode === 'daily' && (
            <div className="mode-toggle">
              <button
                className={`mode-button ${mode === 'daily' ? 'active' : ''}`}
                onClick={() => handleModeChange('daily')}
              >
                Daily
              </button>
              <button
                className={`mode-button ${mode === 'practice' ? 'active' : ''}`}
                onClick={() => handleModeChange('practice')}
              >
                Practice
              </button>
            </div>
          )}
        </div>
      </Modal>
    </div>
  )
}

export default App
