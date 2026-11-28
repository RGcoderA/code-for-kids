import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Illustration } from '@/components/ui/Illustration'
import { useAuth } from '@/context/AuthContext'
import type { AgeGroup } from '@/types'

export function RegisterPage() {
  const { register, demoMode } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [ageGroup, setAgeGroup] = useState<AgeGroup>('10-12')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError(null)
    const result = await register({ username, email, password, age_group: ageGroup })
    setBusy(false)
    if (result.error) {
      setError(result.error)
      return
    }
    navigate('/dashboard')
  }

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <Card className="p-8 animate-pop">
        <Illustration name="kidCoder" alt="" decorative className="h-24 w-auto mx-auto mb-3" />
        <h1 className="font-display text-3xl text-navy text-center">Join Code for Kids</h1>
        <p className="mt-2 text-slate-600 font-semibold">Create a student account to save progress.</p>
        {demoMode && (
          <p className="mt-3 rounded-2xl bg-amber-50 border border-amber-200 px-3 py-2 text-sm font-semibold text-amber-800">
            Running in local demo mode — progress is saved in this browser.
          </p>
        )}
        <form className="mt-6 space-y-4" onSubmit={(e) => void onSubmit(e)}>
          <label className="block">
            <span className="text-sm font-bold text-slate-700">Username</span>
            <input
              className="mt-1 w-full rounded-2xl border-2 border-sky-100 px-4 py-3 font-semibold outline-none focus:border-sky-400"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </label>
          <label className="block">
            <span className="text-sm font-bold text-slate-700">Email</span>
            <input
              type="email"
              className="mt-1 w-full rounded-2xl border-2 border-sky-100 px-4 py-3 font-semibold outline-none focus:border-sky-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label className="block">
            <span className="text-sm font-bold text-slate-700">Password</span>
            <input
              type="password"
              className="mt-1 w-full rounded-2xl border-2 border-sky-100 px-4 py-3 font-semibold outline-none focus:border-sky-400"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>
          <label className="block">
            <span className="text-sm font-bold text-slate-700">Age group</span>
            <select
              className="mt-1 w-full rounded-2xl border-2 border-sky-100 px-4 py-3 font-semibold outline-none focus:border-sky-400"
              value={ageGroup}
              onChange={(e) => setAgeGroup(e.target.value as AgeGroup)}
            >
              <option value="7-9">7–9</option>
              <option value="10-12">10–12</option>
              <option value="13-15">13–15</option>
            </select>
          </label>
          {error && <p className="text-rose-600 font-bold text-sm">{error}</p>}
          <Button className="w-full" disabled={busy} type="submit">
            {busy ? 'Creating…' : 'Create account'}
          </Button>
        </form>
        <p className="mt-4 text-center text-sm font-semibold text-slate-600">
          Already learning?{' '}
          <Link className="text-sky-600" to="/login">
            Log in
          </Link>
        </p>
      </Card>
    </div>
  )
}
