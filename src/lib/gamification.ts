import { ACHIEVEMENTS } from '@/data/achievements'
import { CHALLENGES } from '@/data/challenges'
import { COURSES, LESSONS, getLessonsForCourse } from '@/data/curriculum'
import {
  awardAchievement,
  getChallengeCompletions,
  getProgress,
  getProfile,
  getUserAchievements,
  saveProfile,
} from '@/lib/storage'
import type { Achievement, Profile } from '@/types'

export function completedLessonIds(userId: string): string[] {
  return getProgress(userId)
    .filter((p) => p.status === 'completed')
    .map((p) => p.lesson_id)
}

export function currentLevel(userId: string): number {
  const done = new Set(completedLessonIds(userId))
  let level = 1
  for (const course of COURSES) {
    const lessons = getLessonsForCourse(course.id)
    if (lessons.length && lessons.every((l) => done.has(l.id))) {
      level = Math.max(level, course.level + 1)
    } else if (lessons.some((l) => done.has(l.id))) {
      level = Math.max(level, course.level)
    }
  }
  return Math.min(level, 8)
}

export function checkAndAwardAchievements(userId: string): Achievement[] {
  const newly: Achievement[] = []
  const lessonsDone = completedLessonIds(userId).length
  const challengeDone = getChallengeCompletions(userId)
  const loopLessons = getLessonsForCourse('course_6')
  const allLessonsDone = LESSONS.every((l) => completedLessonIds(userId).includes(l.id))
  const projectLessonDone = completedLessonIds(userId).some((id) => id.startsWith('lesson_8'))

  const candidates: Array<[string, boolean]> = [
    ['first_steps', lessonsDone >= 1],
    ['python_explorer', lessonsDone >= 5],
    ['logic_master', challengeDone.filter((id) => id.includes('if') || id.includes('logic') || id === 'chal_if_positive').length >= 1 && challengeDone.length >= 3],
    ['loop_champion', loopLessons.every((l) => completedLessonIds(userId).includes(l.id))],
    ['game_creator', projectLessonDone],
    ['python_hero', allLessonsDone],
  ]

  // Broader logic master: 10 challenge completions counting logic-ish ones
  const logicish = challengeDone.filter((id) =>
    [
      'chal_if_positive',
      'chal_loop_hi',
      'chal_math_sum',
      'chal_math_product',
      'chal_hello',
      'chal_variable_greet',
      'chal_list_first',
      'chal_calculator',
      'chal_quiz_score',
    ].includes(id),
  )
  if (logicish.length >= 10 || challengeDone.length >= 10) {
    candidates.push(['logic_master', true])
  }

  for (const [id, ok] of candidates) {
    if (!ok) continue
    const { awarded, achievement } = awardAchievement(userId, id)
    if (awarded && achievement) newly.push(achievement)
  }

  // Ensure we don't miss static list references
  void ACHIEVEMENTS
  return newly
}

export function refreshProfile(): Profile | null {
  return getProfile()
}

export function unlockChallengeIds(userId: string): Set<string> {
  const level = currentLevel(userId)
  const completed = new Set(getChallengeCompletions(userId))
  return new Set(
    CHALLENGES.filter((c) => c.unlockLevel <= level || completed.has(c.id)).map((c) => c.id),
  )
}

export function applyProfilePatch(patch: Partial<Profile>): Profile | null {
  const profile = getProfile()
  if (!profile) return null
  const next = { ...profile, ...patch }
  saveProfile(next)
  return next
}

export function getEarnedAchievementIds(userId: string): string[] {
  return getUserAchievements(userId).map((a) => a.achievement_id)
}
