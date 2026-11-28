import type {
  Achievement,
  Profile,
  Project,
  StudentProgress,
  UserAchievement,
  XpTransaction,
} from '@/types'
import { createId } from '@/lib/id'
import { ACHIEVEMENTS } from '@/data/achievements'

const KEYS = {
  profile: 'cfk_profile',
  progress: 'cfk_progress',
  projects: 'cfk_projects',
  achievements: 'cfk_user_achievements',
  xp: 'cfk_xp_transactions',
  challengeCompletions: 'cfk_challenge_completions',
} as const

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function write<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value))
}

export function getProfile(): Profile | null {
  return read<Profile | null>(KEYS.profile, null)
}

export function saveProfile(profile: Profile): void {
  write(KEYS.profile, profile)
}

export function clearSession(): void {
  localStorage.removeItem(KEYS.profile)
}

export function createDemoProfile( partial: {
  username: string
  age_group: Profile['age_group']
  email?: string
}): Profile {
  const today = new Date().toISOString().slice(0, 10)
  const profile: Profile = {
    id: createId('user'),
    username: partial.username,
    email: partial.email,
    role: 'student',
    age_group: partial.age_group,
    xp: 0,
    coins: 10,
    streak: 1,
    last_active_date: today,
    created_at: new Date().toISOString(),
  }
  saveProfile(profile)
  return profile
}

export function touchStreak(profile: Profile): Profile {
  const today = new Date().toISOString().slice(0, 10)
  if (profile.last_active_date === today) return profile

  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  const y = yesterday.toISOString().slice(0, 10)

  const next: Profile = {
    ...profile,
    streak: profile.last_active_date === y ? profile.streak + 1 : 1,
    last_active_date: today,
  }
  saveProfile(next)
  return next
}

export function getProgress(userId: string): StudentProgress[] {
  return read<StudentProgress[]>(KEYS.progress, []).filter((p) => p.user_id === userId)
}

export function upsertProgress(entry: Omit<StudentProgress, 'id'> & { id?: string }): StudentProgress {
  const all = read<StudentProgress[]>(KEYS.progress, [])
  const existing = all.find((p) => p.user_id === entry.user_id && p.lesson_id === entry.lesson_id)
  if (existing) {
    const updated: StudentProgress = {
      ...existing,
      status: entry.status,
      score: Math.max(existing.score, entry.score),
      completed_at: entry.completed_at ?? existing.completed_at,
    }
    write(
      KEYS.progress,
      all.map((p) => (p.id === existing.id ? updated : p)),
    )
    return updated
  }
  const created: StudentProgress = {
    id: createId('prog'),
    user_id: entry.user_id,
    lesson_id: entry.lesson_id,
    status: entry.status,
    score: entry.score,
    completed_at: entry.completed_at,
  }
  write(KEYS.progress, [...all, created])
  return created
}

export function getProjects(userId: string): Project[] {
  return read<Project[]>(KEYS.projects, [])
    .filter((p) => p.user_id === userId)
    .sort((a, b) => b.updated_at.localeCompare(a.updated_at))
}

export function getProject(id: string): Project | null {
  return read<Project[]>(KEYS.projects, []).find((p) => p.id === id) ?? null
}

export function saveProject(project: Project): Project {
  const all = read<Project[]>(KEYS.projects, [])
  const idx = all.findIndex((p) => p.id === project.id)
  if (idx >= 0) {
    all[idx] = project
  } else {
    all.push(project)
  }
  write(KEYS.projects, all)
  return project
}

export function createProject(
  userId: string,
  title: string,
  workspace_json: object = { blocks: { languageVersion: 0, blocks: [] } },
  python_code = '',
): Project {
  const now = new Date().toISOString()
  const project: Project = {
    id: createId('proj'),
    user_id: userId,
    title,
    workspace_json,
    python_code,
    created_at: now,
    updated_at: now,
  }
  return saveProject(project)
}

export function renameProject(id: string, title: string): Project | null {
  const project = getProject(id)
  if (!project) return null
  return saveProject({ ...project, title, updated_at: new Date().toISOString() })
}

export function deleteProject(id: string): void {
  const all = read<Project[]>(KEYS.projects, []).filter((p) => p.id !== id)
  write(KEYS.projects, all)
}

export function getUserAchievements(userId: string): UserAchievement[] {
  return read<UserAchievement[]>(KEYS.achievements, []).filter((a) => a.user_id === userId)
}

export function awardAchievement(
  userId: string,
  achievementId: string,
): { awarded: boolean; achievement: Achievement | null } {
  const existing = getUserAchievements(userId)
  if (existing.some((a) => a.achievement_id === achievementId)) {
    return { awarded: false, achievement: null }
  }
  const achievement = ACHIEVEMENTS.find((a) => a.id === achievementId) ?? null
  if (!achievement) return { awarded: false, achievement: null }

  const entry: UserAchievement = {
    id: createId('ua'),
    user_id: userId,
    achievement_id: achievementId,
    earned_at: new Date().toISOString(),
  }
  write(KEYS.achievements, [...read(KEYS.achievements, []), entry])
  addXp(userId, achievement.xp_reward, `Badge: ${achievement.name}`)
  return { awarded: true, achievement }
}

export function getXpTransactions(userId: string): XpTransaction[] {
  return read<XpTransaction[]>(KEYS.xp, [])
    .filter((t) => t.user_id === userId)
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
}

export function addXp(userId: string, points: number, reason: string): Profile | null {
  const profile = getProfile()
  if (!profile || profile.id !== userId) return profile
  // Wrong answers / failed runs must never award XP or coins.
  if (!Number.isFinite(points) || points <= 0) return profile
  const tx: XpTransaction = {
    id: createId('xp'),
    user_id: userId,
    points,
    reason,
    created_at: new Date().toISOString(),
  }
  write(KEYS.xp, [...read(KEYS.xp, []), tx])
  const coinBonus = Math.max(1, Math.floor(points / 10))
  const next = { ...profile, xp: profile.xp + points, coins: profile.coins + coinBonus }
  saveProfile(next)
  return next
}

export function getChallengeCompletions(userId: string): string[] {
  const map = read<Record<string, string[]>>(KEYS.challengeCompletions, {})
  return map[userId] ?? []
}

export function markChallengeComplete(userId: string, challengeId: string): boolean {
  const map = read<Record<string, string[]>>(KEYS.challengeCompletions, {})
  const list = map[userId] ?? []
  if (list.includes(challengeId)) return false
  map[userId] = [...list, challengeId]
  write(KEYS.challengeCompletions, map)
  return true
}
