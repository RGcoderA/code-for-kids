import { ACHIEVEMENTS } from '@/data/achievements'
import { CHALLENGES } from '@/data/challenges'
import { LESSONS } from '@/data/curriculum'
import { createId } from '@/lib/id'
import type { Profile, StudentProgress, UserAchievement, XpTransaction } from '@/types'

/** Fixed demo tester credentials (local / demo mode). */
export const DEMO_ACCOUNT = {
  id: 'user_demo_tester',
  username: 'demo',
  email: 'demo@codeforkids.local',
  password: 'demo',
} as const

const KEYS = {
  profile: 'cfk_profile',
  progress: 'cfk_progress',
  achievements: 'cfk_user_achievements',
  xp: 'cfk_xp_transactions',
  challengeCompletions: 'cfk_challenge_completions',
} as const

function write(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value))
}

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function isDemoCredentials(identifier: string, password: string): boolean {
  const id = identifier.trim().toLowerCase()
  const pass = password.trim()
  return (
    pass === DEMO_ACCOUNT.password &&
    (id === DEMO_ACCOUNT.username || id === DEMO_ACCOUNT.email)
  )
}

/**
 * Seeds a full-access tester profile: every lesson completed, every challenge
 * unlocked/completed, all badges, high XP/coins.
 */
export function seedDemoTesterAccount(): Profile {
  const today = new Date().toISOString().slice(0, 10)
  const now = new Date().toISOString()
  const userId = DEMO_ACCOUNT.id

  const profile: Profile = {
    id: userId,
    username: DEMO_ACCOUNT.username,
    email: DEMO_ACCOUNT.email,
    role: 'student',
    age_group: '10-12',
    xp: 2500,
    coins: 500,
    streak: 14,
    last_active_date: today,
    created_at: now,
  }
  write(KEYS.profile, profile)

  // Complete every lesson at 100%
  const otherProgress = read<StudentProgress[]>(KEYS.progress, []).filter(
    (p) => p.user_id !== userId,
  )
  const lessonProgress: StudentProgress[] = LESSONS.map((lesson) => ({
    id: createId('prog'),
    user_id: userId,
    lesson_id: lesson.id,
    status: 'completed',
    score: 100,
    completed_at: now,
  }))
  write(KEYS.progress, [...otherProgress, ...lessonProgress])

  // Mark every challenge complete
  const challengeMap = read<Record<string, string[]>>(KEYS.challengeCompletions, {})
  challengeMap[userId] = CHALLENGES.map((c) => c.id)
  write(KEYS.challengeCompletions, challengeMap)

  // Award every badge (without re-running addXp side effects)
  const otherAchievements = read<UserAchievement[]>(KEYS.achievements, []).filter(
    (a) => a.user_id !== userId,
  )
  const badges: UserAchievement[] = ACHIEVEMENTS.map((a) => ({
    id: createId('ua'),
    user_id: userId,
    achievement_id: a.id,
    earned_at: now,
  }))
  write(KEYS.achievements, [...otherAchievements, ...badges])

  // Seed a few XP history rows
  const otherXp = read<XpTransaction[]>(KEYS.xp, []).filter((t) => t.user_id !== userId)
  const xpRows: XpTransaction[] = [
    {
      id: createId('xp'),
      user_id: userId,
      points: 2500,
      reason: 'Demo tester unlock — full curriculum',
      created_at: now,
    },
    ...ACHIEVEMENTS.slice(0, 4).map((a) => ({
      id: createId('xp'),
      user_id: userId,
      points: a.xp_reward,
      reason: `Badge: ${a.name}`,
      created_at: now,
    })),
  ]
  write(KEYS.xp, [...otherXp, ...xpRows])

  return profile
}
