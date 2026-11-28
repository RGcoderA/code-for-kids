import { Link } from 'react-router-dom'
import { Card } from '@/components/ui/Card'
import { Illustration } from '@/components/ui/Illustration'
import { CHALLENGES } from '@/data/challenges'
import { useAuth } from '@/context/AuthContext'
import { unlockChallengeIds } from '@/lib/gamification'
import { getChallengeCompletions } from '@/lib/storage'
import { Lock } from 'lucide-react'

const difficultyColor = {
  easy: 'bg-aqua/25 text-navy',
  medium: 'bg-teal/25 text-midnight',
  hard: 'bg-steel/20 text-navy',
}

export function ChallengesPage() {
  const { user } = useAuth()
  const unlocked = user ? unlockChallengeIds(user.id) : new Set(CHALLENGES.map((c) => c.id))
  const completed = new Set(user ? getChallengeCompletions(user.id) : [])

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-end gap-4">
        <div className="flex-1">
          <h1 className="font-display text-4xl text-navy">Coding challenges</h1>
          <p className="mt-2 text-steel font-semibold">
            Solve puzzles by building programs. We check your output — many block arrangements can
            pass!
          </p>
        </div>
        <Illustration name="controller" alt="" decorative className="h-24 w-auto" />
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CHALLENGES.map((chal, idx) => {
          const isUnlocked = unlocked.has(chal.id)
          const isDone = completed.has(chal.id)
          const art = idx % 3 === 0 ? 'rocket' : idx % 3 === 1 ? 'blocks' : 'stars'
          return (
            <Card key={chal.id} hover={isUnlocked} className={`p-5 ${isUnlocked ? '' : 'opacity-60'}`}>
              <div className="flex items-start justify-between gap-3">
                <Illustration name={art} alt="" decorative className="h-14 w-14" />
                <div className="flex flex-col items-end gap-2">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-bold uppercase ${difficultyColor[chal.difficulty]}`}
                  >
                    {chal.difficulty}
                  </span>
                  {isDone && (
                    <Illustration name="stars" alt="Completed" className="h-8 w-auto" />
                  )}
                </div>
              </div>
              <h2 className="font-display text-xl text-navy mt-3">{chal.title}</h2>
              <p className="mt-2 text-sm font-semibold text-steel line-clamp-3">{chal.instructions}</p>
              <p className="mt-3 text-xs font-bold text-teal">
                +{chal.xpReward} XP · {chal.coinReward} coins
              </p>
              {isUnlocked ? (
                <Link
                  to={`/challenges/${chal.id}`}
                  className="mt-4 inline-block rounded-2xl bg-teal px-4 py-2 text-sm font-bold text-navy hover:brightness-95"
                >
                  Start challenge
                </Link>
              ) : (
                <p className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-slate-400">
                  <Lock className="h-4 w-4" /> Reach level {chal.unlockLevel}
                </p>
              )}
            </Card>
          )
        })}
      </div>
    </div>
  )
}
