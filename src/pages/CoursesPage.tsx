import { Link } from 'react-router-dom'
import { Card } from '@/components/ui/Card'
import { Illustration } from '@/components/ui/Illustration'
import { COURSES, getLessonsForCourse } from '@/data/curriculum'
import { useAuth } from '@/context/AuthContext'
import { completedLessonIds, currentLevel } from '@/lib/gamification'
import { Lock, CheckCircle2 } from 'lucide-react'
import type { IllustrationKey } from '@/assets/illustrations'

const COURSE_ART: IllustrationKey[] = [
  'pythonLogo',
  'book',
  'blocks',
  'laptopStudio',
  'controller',
  'rocket',
  'badge',
  'gradCap',
]

export function CoursesPage() {
  const { user } = useAuth()
  const level = user ? currentLevel(user.id) : 1
  const done = new Set(user ? completedLessonIds(user.id) : [])

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-end gap-4 mb-2">
        <div className="flex-1">
          <h1 className="font-display text-4xl text-navy">Python courses</h1>
          <p className="mt-2 text-steel font-semibold max-w-2xl">
            Eight levels from Hello World to mini projects. Complete lessons to unlock the next
            adventures.
          </p>
        </div>
        <Illustration name="gradCap" alt="" decorative className="h-24 w-auto self-start sm:self-auto" />
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {COURSES.map((course, idx) => {
          const lessons = getLessonsForCourse(course.id)
          const completedCount = lessons.filter((l) => done.has(l.id)).length
          const unlocked = course.level <= level || completedCount > 0
          const art = COURSE_ART[idx] ?? 'book'
          return (
            <Card
              key={course.id}
              hover={unlocked}
              className={`p-6 ${unlocked ? '' : 'opacity-70'}`}
              style={{ borderColor: course.color }}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <Illustration name={art} alt="" decorative className="h-16 w-16" />
                <div
                  className="inline-flex h-10 w-10 items-center justify-center rounded-2xl text-white font-display text-base shrink-0"
                  style={{ background: course.color }}
                >
                  {course.level}
                </div>
              </div>
              <h2 className="font-display text-xl text-navy">{course.title}</h2>
              <p className="mt-2 text-sm font-semibold text-steel">{course.description}</p>
              <p className="mt-3 text-xs font-bold uppercase tracking-wide text-slate-500">
                {completedCount}/{lessons.length} lessons
                {!unlocked && (
                  <span className="ml-2 inline-flex items-center gap-1 text-slate-400">
                    <Lock className="h-3 w-3" /> Locked
                  </span>
                )}
                {completedCount === lessons.length && lessons.length > 0 && (
                  <span className="ml-2 inline-flex items-center gap-1 text-teal">
                    <CheckCircle2 className="h-3 w-3" /> Done
                  </span>
                )}
              </p>
              <ul className="mt-4 space-y-2">
                {lessons.map((lesson) => (
                  <li key={lesson.id}>
                    {unlocked ? (
                      <Link
                        to={`/lessons/${lesson.id}`}
                        className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-sm font-bold text-slate-700 hover:bg-sky-50"
                      >
                        {lesson.title}
                        {done.has(lesson.id) && <CheckCircle2 className="h-4 w-4 text-teal" />}
                      </Link>
                    ) : (
                      <span className="block rounded-xl bg-slate-50 px-3 py-2 text-sm font-bold text-slate-400">
                        {lesson.title}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
