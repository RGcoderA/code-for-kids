import { Outlet, useLocation } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import { Navbar } from './Navbar'

export function AppLayout() {
  const location = useLocation()
  const headerWrapRef = useRef<HTMLDivElement>(null)
  const isStudio =
    location.pathname.startsWith('/studio') || location.pathname.startsWith('/challenges/')

  useEffect(() => {
    const el = headerWrapRef.current
    if (!el) return
    const apply = () => {
      const h = Math.ceil(el.getBoundingClientRect().height)
      document.documentElement.style.setProperty('--cfk-nav-height', `${h}px`)
    }
    apply()
    const ro = new ResizeObserver(apply)
    ro.observe(el)
    window.addEventListener('resize', apply)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', apply)
    }
  }, [location.pathname])

  return (
    <div className={`min-h-dvh flex flex-col ${isStudio ? 'h-dvh overflow-hidden' : ''}`}>
      <div ref={headerWrapRef} className="shrink-0">
        <Navbar />
      </div>
      <main className={`flex-1 min-h-0 ${isStudio ? 'flex flex-col overflow-hidden' : ''}`}>
        <Outlet />
      </main>
    </div>
  )
}
