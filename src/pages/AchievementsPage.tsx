import { Card } from '@/components/ui/Card'
import { Illustration } from '@/components/ui/Illustration'
import { ACHIEVEMENTS } from '@/data/achievements'
import { useAuth } from '@/context/AuthContext'
import { getEarnedAchievementIds } from '@/lib/gamification'
import { getUserAchievements, getXpTransactions } from '@/lib/storage'
import type { IllustrationKey } from '@/assets/illustrations'

const BADGE_ART: Record<string, IllustrationKey> = {
  first_steps: 'gradCap',
  python_explorer: 'pythonLogo',
  logic_master: 'blocks',
  loop_champion: 'rocket',
  game_creator: 'controller',
  python_hero: 'trophy',
  hello_runner: 'laptopStudio',
  project_saver: 'book',
}

export function AchievementsPage() {
  const { user } = useAuth()
  if (!user) return null

  const earnedIds = new Set(getEarnedAchievementIds(user.id))
  const earnedMeta = getUserAchievements(user.id)
  const xpTx = getXpTransactions(user.id).slice(0, 12)

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <Illustration name="trophy" alt="" decorative className="h-24 w-24" />
        <div>
          <h1 className="font-display text-4xl text-navy">Achievements</h1>
          <p className="mt-2 text-steel font-semibold">
            Collect badges, XP, and keep your daily streak glowing.
          </p>
        </div>
        <Illustration name="stars" alt="" decorative className="h-20 w-auto sm:ml-auto hidden sm:block" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ACHIEVEMENTS.map((a) => {
          const earned = earnedIds.has(a.id)
          const when = earnedMeta.find((e) => e.achievement_id === a.id)?.earned_at
          const art = BADGE_ART[a.id] ?? 'badge'
          return (
            <Card
              key={a.id}
              className={`p-5 text-center ${earned ? 'border-teal bg-aqua/10 animate-pop' : 'opacity-70'}`}
            >
              <Illustration
                name={earned ? art : 'badge'}
                alt=""
                decorative
                className={`mx-auto h-20 w-auto ${earned ? '' : 'grayscale opacity-60'}`}
              />
              <h2 className="font-display text-xl mt-3 text-navy">{a.name}</h2>
              <p className="mt-1 text-sm font-semibold text-steel">{a.description}</p>
              <p className="mt-3 text-xs font-bold text-teal">+{a.xp_reward} XP</p>
              {earned && when && (
                <p className="mt-1 text-xs font-bold text-midnight">
                  Earned {new Date(when).toLocaleDateString()}
                </p>
              )}
            </Card>
          )
        })}
      </div>

      <Card className="p-6">
        <div className="flex items-center gap-3 mb-3">
          <Illustration name="stars" alt="" decorative className="h-12 w-12" />
          <h2 className="font-display text-xl text-navy">Recent XP</h2>
        </div>
        {xpTx.length === 0 ? (
          <p className="mt-2 font-semibold text-steel">Complete a lesson or challenge to earn XP.</p>
        ) : (
          <ul className="mt-3 space-y-2">
            {xpTx.map((tx) => (
              <li
                key={tx.id}
                className="flex items-center justify-between rounded-xl bg-sky-50 px-3 py-2 text-sm font-bold text-slate-700"
              >
                <span>{tx.reason}</span>
                <span className="text-teal">+{tx.points}</span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  )
}
