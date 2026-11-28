import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { CheckCircle2, Code2, Target, XCircle } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { ReadAloudButton } from '@/components/help/ReadAloudButton'
import { Illustration } from '@/components/ui/Illustration'
import { getLesson, getCourse } from '@/data/curriculum'
import { getChallenge } from '@/data/challenges'
import { useAuth } from '@/context/AuthContext'
import { addXp, upsertProgress, getProgress } from '@/lib/storage'
import { checkAndAwardAchievements } from '@/lib/gamification'
import { buildLessonNarration } from '@/lib/speech'

export function LessonPage() {
  const { lessonId } = useParams()
  const lesson = getLesson(lessonId || '')
  const course = lesson ? getCourse(lesson.course_id) : undefined
  const challenge = lesson?.practiceChallengeId
    ? getChallenge(lesson.practiceChallengeId)
    : undefined
  const { user, refreshUser } = useAuth()
  const navigate = useNavigate()
  const [quizIndex, setQuizIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [revealed, setRevealed] = useState(false)
  const [lastCorrect, setLastCorrect] = useState(false)
  const [quizDone, setQuizDone] = useState(false)
  const [celebrate, setCelebrate] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  const alreadyComplete = useMemo(() => {
    if (!user || !lesson) return false
    return getProgress(user.id).some(
      (p) => p.lesson_id === lesson.id && p.status === 'completed',
    )
  }, [user, lesson])

  if (!lesson || !course) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <p className="font-bold">Lesson not found.</p>
        <Link to="/courses" className="text-sky-600 font-bold">
          Back to courses
        </Link>
      </div>
    )
  }

  const question = lesson.quiz[quizIndex]
  const correctAnswer =
    question && question.correctIndex >= 0
      ? question.options[question.correctIndex]
      : ''

  const completeLesson = () => {
    if (!user) {
      navigate('/login')
      return
    }
    upsertProgress({
      user_id: user.id,
      lesson_id: lesson.id,
      status: 'completed',
      score: 100,
      completed_at: new Date().toISOString(),
    })
    if (!alreadyComplete) {
      addXp(user.id, lesson.xpReward, `Completed: ${lesson.title}`)
    }
    const badges = checkAndAwardAchievements(user.id)
    refreshUser()
    setCelebrate(true)
    setMessage(
      badges.length
        ? `Lesson complete! +${lesson.xpReward} XP · Badge: ${badges.map((b) => b.name).join(', ')}`
        : `Lesson complete! +${lesson.xpReward} XP`,
    )
  }

  const checkAnswer = () => {
    if (selected === null || !question || revealed) return
    const correct = selected === question.correctIndex
    setLastCorrect(correct)
    setRevealed(true)
    if (correct) {
      setMessage('Nice! That is the right answer.')
    } else {
      setMessage(
        `Not quite — 0 XP for this try. The right answer is “${correctAnswer}”. ${question.explanation}`,
      )
    }
  }

  const continueAfterFeedback = () => {
    if (!revealed) return

    // Wrong answer: no points, stay on this question and try again.
    if (!lastCorrect) {
      setRevealed(false)
      setSelected(null)
      setMessage('Try again — pick the correct answer. Wrong answers give 0 XP.')
      return
    }

    if (quizIndex < lesson.quiz.length - 1) {
      setQuizIndex((i) => i + 1)
      setSelected(null)
      setRevealed(false)
      setLastCorrect(false)
      setMessage(null)
      return
    }

    setQuizDone(true)
    completeLesson()
  }

  const narration = buildLessonNarration({
    title: lesson.title,
    summary: lesson.summary,
    content: lesson.content,
    activity: lesson.activity,
  })

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
        <div className="flex-1">
          <p className="text-sm font-bold uppercase tracking-wide text-teal">
            Level {course.level} · {course.title}
          </p>
          <h1 className="font-display text-4xl text-navy mt-1">{lesson.title}</h1>
          <p className="mt-2 text-steel font-semibold">{lesson.summary}</p>
          <div className="mt-4">
            <ReadAloudButton text={narration} label="Read this lesson aloud" />
          </div>
        </div>
        <Illustration name="helpKat" alt="Help Kat" className="h-28 w-auto self-center sm:self-start" />
      </div>

      <Card className="p-4 flex flex-col sm:flex-row gap-3 items-center bg-sky-50/80 border-teal/25">
        <Illustration name="helpKat" alt="" decorative className="h-16 w-16" />
        <div className="flex-1 text-center sm:text-left">
          <p className="font-display text-lg text-navy">Stuck? Ask Help Kat</p>
          <p className="text-sm font-semibold text-steel">
            Tap the Help Kat button in the corner — Kat can explain this lesson in simple words (and
            read answers aloud).
          </p>
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-xl text-navy">Explanation</h2>
          <ReadAloudButton text={`${lesson.title}. ${lesson.content}`} label="Read explanation" />
        </div>
        <p className="mt-3 text-slate-700 font-semibold leading-relaxed whitespace-pre-wrap">
          {lesson.content}
        </p>
      </Card>

      <Card className="p-6">
        <h2 className="font-display text-xl text-sky-800">Example Python</h2>
        <pre className="mt-3 overflow-auto rounded-2xl bg-slate-900 text-emerald-300 p-4 text-sm font-mono">
          {lesson.exampleCode}
        </pre>
      </Card>

      <Card className="p-6">
        <h2 className="font-display text-xl text-sky-800">Interactive activity</h2>
        <p className="mt-2 font-semibold text-slate-700">{lesson.activity}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link to="/studio">
            <Button variant="accent">
              <Code2 className="h-4 w-4" /> Open studio
            </Button>
          </Link>
          {challenge && (
            <Link to={`/challenges/${challenge.id}`}>
              <Button variant="mint">
                <Target className="h-4 w-4" /> Practice challenge
              </Button>
            </Link>
          )}
        </div>
      </Card>

      <Card className={`p-6 ${celebrate ? 'animate-celebrate' : ''}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-xl text-sky-800">Knowledge quiz</h2>
          <p className="text-xs font-bold uppercase tracking-wide text-steel">
            Question {Math.min(quizIndex + 1, lesson.quiz.length)} of {lesson.quiz.length}
          </p>
        </div>
        <p className="mt-1 text-sm font-semibold text-steel">
          Wrong answers give 0 XP. You must pick the right answer to finish and earn XP.
        </p>

        {!quizDone && question ? (
          <div className="mt-4 space-y-3">
            <p className="font-bold text-slate-800">{question.question}</p>
            {question.options.map((opt, idx) => {
              let optionClass =
                'border-slate-200 bg-white hover:border-sky-200'
              if (revealed) {
                if (idx === question.correctIndex) {
                  optionClass = 'border-emerald-500 bg-emerald-50 text-emerald-900'
                } else if (selected === idx) {
                  optionClass = 'border-rose-400 bg-rose-50 text-rose-900'
                } else {
                  optionClass = 'border-slate-200 bg-slate-50 text-slate-500'
                }
              } else if (selected === idx) {
                optionClass = 'border-sky-500 bg-sky-50 text-sky-900'
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={revealed}
                  onClick={() => setSelected(idx)}
                  className={`block w-full rounded-2xl border-2 px-4 py-3 text-left font-semibold transition ${optionClass}`}
                >
                  {opt}
                </button>
              )
            })}

            {!revealed ? (
              <Button onClick={checkAnswer} disabled={selected === null}>
                Check answer
              </Button>
            ) : (
              <div className="space-y-3">
                <div
                  className={`flex items-start gap-2 rounded-2xl border-2 px-4 py-3 ${
                    lastCorrect
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                      : 'border-rose-300 bg-rose-50 text-rose-900'
                  }`}
                >
                  {lastCorrect ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="h-5 w-5 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="font-bold">
                      {lastCorrect ? 'Correct!' : 'Incorrect — 0 XP'}
                    </p>
                    {!lastCorrect && (
                      <p className="mt-1 font-semibold">
                        Right answer: <span className="underline">{correctAnswer}</span>
                      </p>
                    )}
                    <p className="mt-1 text-sm font-semibold opacity-90">{question.explanation}</p>
                  </div>
                </div>
                <Button onClick={continueAfterFeedback} variant={lastCorrect ? 'accent' : 'secondary'}>
                  {lastCorrect
                    ? quizIndex < lesson.quiz.length - 1
                      ? 'Next question'
                      : 'Finish lesson & earn XP'
                    : 'Try again'}
                </Button>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-4 flex items-center gap-2 text-emerald-700 font-bold">
            <CheckCircle2 className="h-5 w-5" />
            Quiz complete — all answers correct
          </div>
        )}
        {message && <p className="mt-3 font-bold text-sky-700">{message}</p>}
        {alreadyComplete && !celebrate && (
          <p className="mt-3 text-sm font-bold text-emerald-600">You already completed this lesson.</p>
        )}
      </Card>
    </div>
  )
}
