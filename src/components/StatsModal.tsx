import { Modal } from './Modal'
import type { Stats } from '../core/types'

interface StatsModalProps {
  isOpen: boolean
  onClose: () => void
  stats: Stats
}

export function StatsModal({ isOpen, onClose, stats }: StatsModalProps) {
  const winRate = stats.gamesPlayed > 0 ? Math.round((stats.gamesWon / stats.gamesPlayed) * 100) : 0
  const maxDistribution = Math.max(...Object.values(stats.guessDistribution), 1)

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Statistics">
      <div className="stats-content">
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-value">{stats.gamesPlayed}</div>
            <div className="stat-label">Played</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">{winRate}%</div>
            <div className="stat-label">Win Rate</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">{stats.currentStreak}</div>
            <div className="stat-label">Current Streak</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">{stats.maxStreak}</div>
            <div className="stat-label">Max Streak</div>
          </div>
        </div>

        <div className="guess-distribution">
          <h3>Guess Distribution</h3>
          {[1, 2, 3, 4, 5, 6].map((num) => {
            const count = stats.guessDistribution[num as keyof typeof stats.guessDistribution] || 0
            const percentage = maxDistribution > 0 ? (count / maxDistribution) * 100 : 0
            return (
              <div key={num} className="distribution-row">
                <span className="distribution-number">{num}</span>
                <div className="distribution-bar-container">
                  <div
                    className="distribution-bar"
                    style={{ width: `${percentage}%` }}
                    aria-label={`${count} games won in ${num} guesses`}
                  >
                    {count > 0 && <span className="distribution-count">{count}</span>}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </Modal>
  )
}
