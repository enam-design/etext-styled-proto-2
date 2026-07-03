import { FocusSessionRecord } from './supabase'

export const XP_PER_MINUTE = 10

export function calcXP(durationPlanned: number, durationActual: number, completed: boolean): number {
  if (completed) {
    return Math.round((durationPlanned / 60) * XP_PER_MINUTE)
  }
  const ratio = durationActual / durationPlanned
  const base = Math.round((durationActual / 60) * XP_PER_MINUTE)
  // Bonus XP multiplier for getting further (up to 1.5x for 75%+ completion)
  const multiplier = ratio >= 0.75 ? 1.5 : ratio >= 0.5 ? 1.2 : 1
  return Math.max(1, Math.round(base * multiplier))
}

const LEVEL_THRESHOLDS = [0, 100, 250, 500, 900, 1500, 2500, 4000, 6000, 9000, 13000]

export function getLevel(totalXP: number): number {
  let level = 1
  for (let i = 1; i < LEVEL_THRESHOLDS.length; i++) {
    if (totalXP >= LEVEL_THRESHOLDS[i]) level = i + 1
    else break
  }
  return level
}

export function getLevelProgress(totalXP: number): { current: number; next: number | null; percent: number } {
  const level = getLevel(totalXP)
  const currentThreshold = LEVEL_THRESHOLDS[level - 1] ?? 0
  const nextThreshold = LEVEL_THRESHOLDS[level] ?? null
  if (nextThreshold === null) return { current: currentThreshold, next: null, percent: 100 }
  const percent = Math.round(((totalXP - currentThreshold) / (nextThreshold - currentThreshold)) * 100)
  return { current: currentThreshold, next: nextThreshold, percent }
}

export function getLevelTitle(level: number): string {
  const titles = [
    'Beginner', 'Focused', 'Determined', 'Consistent', 'Disciplined',
    'Expert', 'Master', 'Elite', 'Legend', 'Transcendent', 'Infinite'
  ]
  return titles[Math.min(level - 1, titles.length - 1)]
}

export function calcStreak(sessions: FocusSessionRecord[]): number {
  if (sessions.length === 0) return 0
  const days = new Set(sessions.map(s => s.created_at.slice(0, 10)))
  const sorted = Array.from(days).sort().reverse()
  const today = new Date().toISOString().slice(0, 10)
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10)
  if (sorted[0] !== today && sorted[0] !== yesterday) return 0
  let streak = 1
  for (let i = 1; i < sorted.length; i++) {
    const prev = new Date(sorted[i - 1])
    const curr = new Date(sorted[i])
    const diff = (prev.getTime() - curr.getTime()) / 86400000
    if (Math.round(diff) === 1) streak++
    else break
  }
  return streak
}

export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  if (h > 0) return `${h}h ${m}m`
  return `${m}m`
}
