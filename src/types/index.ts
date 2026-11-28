export type UserRole = 'student' | 'parent' | 'teacher'

export type AgeGroup = '7-9' | '10-12' | '13-15'

export interface Profile {
  id: string
  username: string
  email?: string
  role: UserRole
  age_group: AgeGroup
  xp: number
  coins: number
  streak: number
  last_active_date: string | null
  created_at: string
}

export type LessonStatus = 'locked' | 'available' | 'in_progress' | 'completed'

export interface Course {
  id: string
  title: string
  description: string
  level: number
  color: string
  icon: string
}

export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

export interface Lesson {
  id: string
  course_id: string
  title: string
  summary: string
  content: string
  exampleCode: string
  demoWorkspace: object | null
  activity: string
  practiceChallengeId: string | null
  quiz: QuizQuestion[]
  lesson_order: number
  xpReward: number
}

export type ChallengeDifficulty = 'easy' | 'medium' | 'hard'

export type EvaluationConfig =
  | { type: 'stdout_equals'; expected: string; trim?: boolean }
  | { type: 'stdout_contains'; expected: string[] }
  | { type: 'stdout_matches'; pattern: string }
  | { type: 'custom'; description: string }

export interface Challenge {
  id: string
  lesson_id: string | null
  title: string
  instructions: string
  learningObjective: string
  difficulty: ChallengeDifficulty
  startingWorkspace: object | null
  evaluation: EvaluationConfig
  hints: string[]
  xpReward: number
  coinReward: number
  unlockLevel: number
}

export interface StudentProgress {
  id: string
  user_id: string
  lesson_id: string
  status: LessonStatus
  score: number
  completed_at: string | null
}

export interface Project {
  id: string
  user_id: string
  title: string
  workspace_json: object
  python_code: string
  created_at: string
  updated_at: string
}

export interface Achievement {
  id: string
  name: string
  description: string
  xp_reward: number
  icon: string
}

export interface UserAchievement {
  id: string
  user_id: string
  achievement_id: string
  earned_at: string
}

export interface XpTransaction {
  id: string
  user_id: string
  points: number
  reason: string
  created_at: string
}

export type ExecutionStatus = 'idle' | 'loading' | 'running' | 'done' | 'error' | 'stopped'

export interface ConsoleLine {
  id: string
  type: 'stdout' | 'stderr' | 'system' | 'input'
  text: string
}

export interface RunResult {
  stdout: string
  stderr: string
  timedOut: boolean
  stopped: boolean
}
