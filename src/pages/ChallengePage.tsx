import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Lightbulb } from 'lucide-react'
import { getChallenge } from '@/data/challenges'
import { CodingStudio } from '@/components/studio/CodingStudio'
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/context/AuthContext'
import {
  addXp,
  markChallengeComplete,
  getProfile,
  saveProfile,
} from '@/lib/storage'
import { checkAndAwardAchievements } from '@/lib/gamification'
import type { RunResult } from '@/types'

export function ChallengePage() {
  const { challengeId } = useParams()
  const challenge = getChallenge(challengeId || '')
  const { user, refreshUser } = useAuth()
  const [hintIndex, setHintIndex] = useState(0)
  const [passed, setPassed] = useState(false)
  const [rewardMsg, setRewardMsg] = useState<string | null>(null)

  if (!challenge) {
    return (
      <div className="p-8">
        Challenge not found. <Link to="/challenges">Back</Link>
      </div>
    )
  }

  const onPass = (_result: RunResult) => {
    if (!user || passed) {
      setPassed(true)
      return
    }
    const first = markChallengeComplete(user.id, challenge.id)
    if (first) {
      addXp(user.id, challenge.xpReward, `Challenge: ${challenge.title}`)
      const profile = getProfile()
      if (profile) {
        saveProfile({ ...profile, coins: profile.coins + challenge.coinReward })
      }
      const badges = checkAndAwardAchievements(user.id)
      refreshUser()
      setRewardMsg(
        `You did it! +${challenge.xpReward} XP, +${challenge.coinReward} coins` +
          (badges.length ? ` · Badge: ${badges.map((b) => b.name).join(', ')}` : ''),
      )
    } else {
      setRewardMsg('Challenge already completed — still awesome!')
    }
    setPassed(true)
  }

  return (
    <div className="studio-route flex flex-col">
      <div className="shrink-0 px-3 sm:px-4 pt-2 pb-1 flex flex-wrap items-center gap-2 sm:gap-3">
        <Link to="/challenges" className="text-sm font-bold text-sky-600">
          ← Challenges
        </Link>
        {challenge.hints[hintIndex] && (
          <Button
            size="sm"
            variant="secondary"
            onClick={() => setHintIndex((i) => Math.min(i + 1, challenge.hints.length - 1))}
          >
            <Lightbulb className="h-4 w-4" />
            <span className="max-w-[50vw] sm:max-w-none truncate">
              Hint: {challenge.hints[Math.min(hintIndex, challenge.hints.length - 1)]}
            </span>
          </Button>
        )}
        {rewardMsg && (
          <span className={`font-bold text-emerald-700 text-sm ${passed ? 'animate-celebrate' : ''}`}>
            {rewardMsg}
          </span>
        )}
      </div>
      <div className="min-h-0 flex-1 flex flex-col overflow-hidden">
        <CodingStudio
          title={challenge.title}
          challenge={challenge}
          onChallengePass={onPass}
        />
      </div>
    </div>
  )
}
