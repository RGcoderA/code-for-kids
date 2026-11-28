import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Illustration } from '@/components/ui/Illustration'
import { useAuth } from '@/context/AuthContext'
import { DEMO_ACCOUNT } from '@/lib/demoAccount'

export function LoginPage() {
  const { login, continueAsGuest, loginAsDemoTester, demoMode } = useAuth()
  const navigate = useNavigate()
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError(null)
    const result = await login(identifier, password)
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
        <Illustration name="brandLogo" alt="Code for Kids" className="h-16 w-auto mx-auto mb-4" />
        <h1 className="font-display text-3xl text-navy text-center">Welcome back!</h1>
        <p className="mt-2 text-slate-600 font-semibold">
          Log in to continue your Python adventure.
        </p>
        {demoMode && (
          <p className="mt-3 rounded-2xl bg-amber-50 border border-amber-200 px-3 py-2 text-sm font-semibold text-amber-800">
            Demo mode: any username/password works locally. Connect Supabase for real accounts.
          </p>
        )}
        <div className="mt-3 rounded-2xl border border-teal/30 bg-sky-50 px-3 py-2 text-sm font-semibold text-navy">
          Full-access tester: username <code className="font-mono">{DEMO_ACCOUNT.username}</code> ·
          password <code className="font-mono">{DEMO_ACCOUNT.password}</code>
          <br />
          Unlocks every course, challenge, and badge.
        </div>
        <form className="mt-6 space-y-4" onSubmit={(e) => void onSubmit(e)}>
          <label className="block">
            <span className="text-sm font-bold text-slate-700">Username or email</span>
            <input
              className="mt-1 w-full rounded-2xl border-2 border-sky-100 px-4 py-3 font-semibold outline-none focus:border-sky-400"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              required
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
          {error && <p className="text-rose-600 font-bold text-sm">{error}</p>}
          <Button className="w-full" disabled={busy} type="submit">
            {busy ? 'Logging in…' : 'Log in'}
          </Button>
        </form>
        <Button
          className="w-full mt-3"
          variant="mint"
          onClick={() => {
            loginAsDemoTester()
            navigate('/dashboard')
          }}
        >
          Sign in as demo tester (full access)
        </Button>
        <Button
          className="w-full mt-3"
          variant="secondary"
          onClick={() => {
            continueAsGuest()
            navigate('/dashboard')
          }}
        >
          Continue as guest
        </Button>
        <p className="mt-4 text-center text-sm font-semibold text-slate-600">
          New here?{' '}
          <Link className="text-sky-600" to="/register">
            Create a student account
          </Link>
        </p>
      </Card>
    </div>
  )
}
