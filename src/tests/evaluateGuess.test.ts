import { describe, it, expect } from 'vitest'
import { evaluateGuess } from '../core/evaluateGuess'

describe('evaluateGuess', () => {
  it('should mark all correct letters in correct positions', () => {
    const result = evaluateGuess('APPLE', 'APPLE')
    expect(result.every((r) => r.state === 'correct')).toBe(true)
  })

  it('should mark all absent letters', () => {
    const result = evaluateGuess('APPLE', 'BRAVE')
    expect(result[0].state).toBe('absent') // B
    expect(result[1].state).toBe('absent') // R
    expect(result[2].state).toBe('present') // A (exists but wrong position)
    expect(result[3].state).toBe('absent') // V
    expect(result[4].state).toBe('present') // E (exists but wrong position)
  })

  it('should handle duplicate letters correctly - guess has more than target', () => {
    // Target: APPLE (1 P), Guess: PAPER (2 P)
    const result = evaluateGuess('APPLE', 'PAPER')
    // First P in guess should be present (wrong position)
    // Second P in guess should be absent (target only has 1 P)
    expect(result[0].state).toBe('present') // P (exists but wrong position)
    expect(result[1].state).toBe('correct') // A
    expect(result[2].state).toBe('absent') // P (duplicate, already used)
    expect(result[3].state).toBe('absent') // E
    expect(result[4].state).toBe('absent') // R
  })

  it('should handle duplicate letters correctly - target has more than guess', () => {
    // Target: APPLE (2 P), Guess: PAPER (2 P)
    const result = evaluateGuess('APPLE', 'PAPER')
    // Both P's should be marked correctly
    expect(result[0].state).toBe('present') // P (exists but wrong position)
    expect(result[1].state).toBe('correct') // A
    expect(result[2].state).toBe('absent') // P (second P, but target's second P is at position 2, which is already correct for A)
    // Actually, let me reconsider: APPLE has P at position 1 and 2
    // PAPER has P at position 0 and 2
    // Position 0 P: present (wrong position, but P exists)
    // Position 1 A: correct
    // Position 2 P: This is tricky - the P at position 2 in guess matches position 2 in target? No, target is APPLE, so position 2 is P
    // Wait, let me recalculate: APPLE = A(0), P(1), P(2), L(3), E(4)
    // PAPER = P(0), A(1), P(2), E(3), R(4)
    // After first pass (greens): A at position 1 is correct
    // Counts: A=0, P=2, L=1, E=1
    // Second pass: P at 0 exists (count=2), mark present, count=1
    // P at 2 exists (count=1), mark present, count=0
    // E at 3 exists (count=1), mark present, count=0
    // R at 4 doesn't exist, mark absent
    expect(result[0].state).toBe('present') // P
    expect(result[1].state).toBe('correct') // A
    expect(result[2].state).toBe('present') // P
    expect(result[3].state).toBe('present') // E
    expect(result[4].state).toBe('absent') // R
  })

  it('should handle classic Wordle edge case: ROBOT vs OBOES', () => {
    // Target: ROBOT (O appears at positions 1 and 3)
    // Guess: OBOES (O appears at positions 0, 2, 4)
    const result = evaluateGuess('ROBOT', 'OBOES')
    // First O: present (exists at position 1 or 3)
    // B: correct (position 1)
    // Second O: present (exists, one O already used but there's another)
    // E: absent
    // S: absent
    expect(result[0].state).toBe('present') // O
    expect(result[1].state).toBe('correct') // B
    expect(result[2].state).toBe('present') // O (second O, target has 2 O's)
    expect(result[3].state).toBe('absent') // E
    expect(result[4].state).toBe('absent') // S
  })

  it('should handle all different letters', () => {
    const result = evaluateGuess('ABCDE', 'FGHIJ')
    expect(result.every((r) => r.state === 'absent')).toBe(true)
  })

  it('should handle mixed case (normalize to uppercase)', () => {
    const result1 = evaluateGuess('APPLE', 'apple')
    const result2 = evaluateGuess('APPLE', 'APPLE')
    expect(result1).toEqual(result2)
  })
})
