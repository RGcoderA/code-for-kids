import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { AgeGroup, Profile } from '@/types'
import {
  clearSession,
  createDemoProfile,
  getProfile,
  saveProfile,
  touchStreak,
} from '@/lib/storage'
import { isDemoCredentials, seedDemoTesterAccount } from '@/lib/demoAccount'
import { isSupabaseConfigured, supabase } from '@/lib/supabase'

interface AuthContextValue {
  user: Profile | null
  loading: boolean
  demoMode: boolean
  login: (usernameOrEmail: string, password: string) => Promise<{ error?: string }>
  register: (input: {
    username: string
    email: string
    password: string
    age_group: AgeGroup
  }) => Promise<{ error?: string }>
  logout: () => Promise<void>
  continueAsGuest: (username?: string) => void
  loginAsDemoTester: () => void
  refreshUser: () => void
  updateUser: (patch: Partial<Profile>) => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)

  const refreshUser = useCallback(() => {
    const profile = getProfile()
    setUser(profile ? touchStreak(profile) : null)
  }, [])

  useEffect(() => {
    refreshUser()
    setLoading(false)
  }, [refreshUser])

  const continueAsGuest = useCallback((username = 'Explorer') => {
    const profile = createDemoProfile({
      username,
      age_group: '10-12',
      email: 'guest@local.dev',
    })
    setUser(profile)
  }, [])

  const loginAsDemoTester = useCallback(() => {
    const profile = seedDemoTesterAccount()
    setUser(touchStreak(profile))
  }, [])

  const register = useCallback(
    async (input: {
      username: string
      email: string
      password: string
      age_group: AgeGroup
    }) => {
      if (isSupabaseConfigured && supabase) {
        const { data, error } = await supabase.auth.signUp({
          email: input.email,
          password: input.password,
          options: {
            data: { username: input.username, age_group: input.age_group, role: 'student' },
          },
        })
        if (error) return { error: error.message }
        const profile = createDemoProfile({
          username: input.username,
          age_group: input.age_group,
          email: input.email,
        })
        if (data.user) {
          profile.id = data.user.id
          saveProfile(profile)
        }
        setUser(profile)
        return {}
      }

      if (!input.username.trim()) return { error: 'Please choose a username.' }
      if (input.password.length < 4) return { error: 'Password should be at least 4 characters.' }
      const profile = createDemoProfile({
        username: input.username.trim(),
        age_group: input.age_group,
        email: input.email.trim() || undefined,
      })
      setUser(profile)
      return {}
    },
    [],
  )

  const login = useCallback(async (usernameOrEmail: string, password: string) => {
    // Always allow the built-in full-access demo tester (even if Supabase is configured).
    if (isDemoCredentials(usernameOrEmail, password)) {
      const profile = seedDemoTesterAccount()
      setUser(touchStreak(profile))
      return {}
    }

    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: usernameOrEmail,
        password,
      })
      if (error) return { error: error.message }
      const existing = getProfile()
      if (existing) {
        setUser(touchStreak(existing))
        return {}
      }
      const profile = createDemoProfile({
        username: data.user?.user_metadata?.username || usernameOrEmail.split('@')[0] || 'Student',
        age_group: data.user?.user_metadata?.age_group || '10-12',
        email: usernameOrEmail,
      })
      if (data.user) {
        profile.id = data.user.id
        saveProfile(profile)
      }
      setUser(profile)
      return {}
    }

    const existing = getProfile()
    if (existing && (existing.username === usernameOrEmail || existing.email === usernameOrEmail)) {
      setUser(touchStreak(existing))
      return {}
    }
    if (!usernameOrEmail.trim()) return { error: 'Enter your username or email.' }
    if (!password) return { error: 'Enter your password.' }
    // Demo login: create / resume a local student
    const profile =
      existing ??
      createDemoProfile({
        username: usernameOrEmail.includes('@')
          ? usernameOrEmail.split('@')[0] || 'Student'
          : usernameOrEmail.trim(),
        age_group: '10-12',
        email: usernameOrEmail.includes('@') ? usernameOrEmail : undefined,
      })
    setUser(touchStreak(profile))
    return {}
  }, [])

  const logout = useCallback(async () => {
    if (supabase) await supabase.auth.signOut()
    clearSession()
    setUser(null)
  }, [])

  const updateUser = useCallback((patch: Partial<Profile>) => {
    const current = getProfile()
    if (!current) return
    const next = { ...current, ...patch }
    saveProfile(next)
    setUser(next)
  }, [])

  const value = useMemo(
    () => ({
      user,
      loading,
      demoMode: !isSupabaseConfigured,
      login,
      register,
      logout,
      continueAsGuest,
      loginAsDemoTester,
      refreshUser,
      updateUser,
    }),
    [
      user,
      loading,
      login,
      register,
      logout,
      continueAsGuest,
      loginAsDemoTester,
      refreshUser,
      updateUser,
    ],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
