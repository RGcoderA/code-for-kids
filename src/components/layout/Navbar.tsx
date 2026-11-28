import { Link, NavLink } from 'react-router-dom'
import {
  BookOpen,
  Code2,
  Home,
  LogOut,
  Trophy,
  FolderOpen,
  Target,
  Coins,
  Flame,
  Star,
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/Button'
import { Illustration } from '@/components/ui/Illustration'

const links = [
  { to: '/dashboard', label: 'Home', icon: Home },
  { to: '/courses', label: 'Courses', icon: BookOpen },
  { to: '/studio', label: 'Studio', icon: Code2 },
  { to: '/challenges', label: 'Challenges', icon: Target },
  { to: '/projects', label: 'Projects', icon: FolderOpen },
  { to: '/achievements', label: 'Badges', icon: Trophy },
]

export function Navbar() {
  const { user, logout } = useAuth()

  return (
    <header className="sticky top-0 z-40 border-b-2 border-teal/20 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
        <Link to={user ? '/dashboard' : '/'} className="flex items-center shrink-0">
          <Illustration name="brandLogo" alt="Code for Kids" className="h-11 w-auto sm:h-12" />
        </Link>

        {user && (
          <nav className="hidden md:flex items-center gap-1 ml-4">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-bold transition ${
                    isActive ? 'bg-sky-100 text-sky-800' : 'text-slate-600 hover:bg-sky-50'
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </nav>
        )}

        <div className="ml-auto flex items-center gap-2">
          {user ? (
            <>
              <div className="hidden sm:flex items-center gap-2 text-sm font-bold">
                <span className="inline-flex items-center gap-1 rounded-full bg-aqua/20 px-2.5 py-1 text-navy">
                  <Star className="h-3.5 w-3.5" /> {user.xp} XP
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-teal/20 px-2.5 py-1 text-midnight">
                  <Coins className="h-3.5 w-3.5" /> {user.coins}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-steel/15 px-2.5 py-1 text-steel">
                  <Flame className="h-3.5 w-3.5" /> {user.streak}
                </span>
              </div>
              <span className="rounded-full bg-navy px-3 py-1 text-sm font-bold text-aqua">
                {user.username}
              </span>
              <Button variant="ghost" size="sm" onClick={() => void logout()} aria-label="Log out">
                <LogOut className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="secondary" size="sm">
                  Log in
                </Button>
              </Link>
              <Link to="/register">
                <Button size="sm">Join</Button>
              </Link>
            </>
          )}
        </div>
      </div>

      {user && (
        <nav className="flex md:hidden gap-1 overflow-x-auto px-3 pb-3">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex shrink-0 items-center gap-1 rounded-xl px-3 py-2 text-xs font-bold ${
                  isActive ? 'bg-sky-100 text-sky-800' : 'bg-white text-slate-600'
                }`
              }
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}
