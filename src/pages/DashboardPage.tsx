import { Link } from 'react-router-dom'
import { ArrowRight, Flame, Star, Coins } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Illustration } from '@/components/ui/Illustration'
import { useAuth } from '@/context/AuthContext'
import { COURSES } from '@/data/curriculum'
import { ACHIEVEMENTS } from '@/data/achievements'
import { getRecommendedLesson } from '@/data/curriculum'
import { completedLessonIds, currentLevel, getEarnedAchievementIds } from '@/lib/gamification'
import { getProjects } from '@/lib/storage'

export function DashboardPage() {
  const { user } = useAuth()
  if (!user) return null

  const done = completedLessonIds(user.id)
  const level = currentLevel(user.id)
  const recommended = getRecommendedLesson(done)
  const projects = getProjects(user.id).slice(0, 3)
  const earned = new Set(getEarnedAchievementIds(user.id))
  const course = COURSES.find((c) => c.level === Math.min(level, 8))
  const progressPct = Math.round((done.length / Math.max(1, COURSES.length * 2)) * 100)

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 space-y-6">
      <section className="animate-pop relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-navy via-midnight to-steel p-8 text-white shadow-lg">
        <Illustration
          name="stars"
          alt=""
          decorative
          className="absolute right-4 top-3 w-24 opacity-90 hidden sm:block"
        />
        <div className="relative grid gap-6 md:grid-cols-[1fr_auto] items-center">
          <div>
            <p className="font-display text-3xl md:text-4xl text-aqua">Hi, {user.username}!</p>
            <p className="mt-2 text-lg font-semibold text-teal">
              You are on Level {level}
              {course ? ` · ${course.title}` : ''}. Keep the streak going!
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-aqua/15 text-aqua px-4 py-2 font-bold">
                <Star className="h-4 w-4" /> {user.xp} XP
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-teal/20 text-teal px-4 py-2 font-bold">
                <Coins className="h-4 w-4" /> {user.coins} coins
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 text-white px-4 py-2 font-bold">
                <Flame className="h-4 w-4" /> {user.streak} day streak
              </span>
            </div>
          </div>
          <Illustration name="kidCoder" alt="" decorative className="w-36 md:w-44 justify-self-end" />
        </div>
      </section>

      <div className="grid gap-5 md:grid-cols-3">
        <Card className="p-6 md:col-span-2">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-xl text-navy">Learning progress</h2>
            <span className="text-sm font-bold text-teal">{done.length} lessons done</span>
          </div>
          <div className="mt-4 h-4 rounded-full bg-sky-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-teal to-aqua transition-all"
              style={{ width: `${Math.min(100, progressPct)}%` }}
            />
          </div>
          <div className="mt-6 rounded-2xl bg-sky-50 border-2 border-teal/20 p-4 flex gap-4 items-center">
            <Illustration name="book" alt="" decorative className="w-16 shrink-0 hidden sm:block" />
            <div>
              <p className="text-sm font-bold text-teal">Recommended next</p>
              <p className="font-display text-lg text-navy mt-1">{recommended.title}</p>
              <p className="text-steel font-semibold text-sm mt-1">{recommended.summary}</p>
              <Link to={`/lessons/${recommended.id}`} className="inline-block mt-3">
                <Button size="sm">
                  Continue <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </Card>

        <Card className="p-6 space-y-3">
          <h2 className="font-display text-xl text-navy">Quick start</h2>
          <Link to="/studio" className="block">
            <Button className="w-full justify-start gap-3" variant="accent">
              <Illustration name="laptopStudio" alt="" decorative className="h-8 w-8" />
              Coding Studio
            </Button>
          </Link>
          <Link to="/courses" className="block">
            <Button className="w-full justify-start gap-3" variant="secondary">
              <Illustration name="book" alt="" decorative className="h-8 w-8" />
              All courses
            </Button>
          </Link>
          <Link to="/achievements" className="block">
            <Button className="w-full justify-start gap-3" variant="mint">
              <Illustration name="trophy" alt="" decorative className="h-8 w-8" />
              Badges
            </Button>
          </Link>
          <Link to="/challenges" className="block">
            <Button className="w-full justify-start gap-3" variant="secondary">
              <Illustration name="controller" alt="" decorative className="h-8 w-8" />
              Challenges
            </Button>
          </Link>
        </Card>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <Illustration name="rocket" alt="" decorative className="h-12 w-12" />
            <h2 className="font-display text-xl text-navy">Recent projects</h2>
          </div>
          {projects.length === 0 ? (
            <p className="text-steel font-semibold">
              No projects yet.{' '}
              <Link className="text-teal" to="/studio">
                Create one in the studio
              </Link>
              .
            </p>
          ) : (
            <ul className="space-y-2">
              {projects.map((p) => (
                <li key={p.id}>
                  <Link
                    to={`/studio?project=${p.id}`}
                    className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 font-bold text-slate-700 hover:bg-sky-50"
                  >
                    {p.title}
                    <ArrowRight className="h-4 w-4 text-teal" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <Illustration name="badge" alt="" decorative className="h-12 w-12" />
            <h2 className="font-display text-xl text-navy">Badges</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {ACHIEVEMENTS.slice(0, 6).map((a) => (
              <span
                key={a.id}
                className={`rounded-2xl px-3 py-2 text-sm font-bold border-2 ${
                  earned.has(a.id)
                    ? 'bg-aqua/20 border-teal text-navy'
                    : 'bg-slate-50 border-slate-200 text-slate-400'
                }`}
                title={a.description}
              >
                {a.name}
              </span>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
