import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { CodingStudio } from '@/components/studio/CodingStudio'
import { Illustration } from '@/components/ui/Illustration'
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/context/AuthContext'
import {
  awardAchievement,
  createProject,
  getProject,
  saveProject,
} from '@/lib/storage'
import { checkAndAwardAchievements } from '@/lib/gamification'

export function StudioPage() {
  const { user, refreshUser, continueAsGuest } = useAuth()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const projectId = params.get('project')
  const project = projectId ? getProject(projectId) : null
  const [savedFlash, setSavedFlash] = useState<string | null>(null)

  const effectiveUser = useMemo(() => {
    if (user) return user
    return null
  }, [user])

  if (!effectiveUser) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <Illustration name="laptopStudio" alt="" decorative className="mx-auto h-40 w-auto mb-4" />
        <h1 className="font-display text-3xl text-navy">Jump into the studio</h1>
        <p className="mt-2 font-semibold text-steel">
          Continue as a guest to try blocks and Python right away.
        </p>
        <Button className="mt-6" variant="accent" onClick={() => continueAsGuest('Explorer')}>
          Continue as guest
        </Button>
      </div>
    )
  }

  return (
    <div className="studio-route relative">
      {savedFlash && (
        <div className="absolute top-3 right-4 z-20 rounded-2xl bg-emerald-500 px-4 py-2 text-sm font-bold text-white shadow-lg animate-pop">
          {savedFlash}
        </div>
      )}
      <CodingStudio
        title={project?.title || 'Coding Studio'}
        projectTitle={project?.title || 'My Project'}
        initialWorkspace={project?.workspace_json || null}
        initialCode={project?.python_code}
        onSave={({ title, workspace_json, python_code }) => {
          const now = new Date().toISOString()
          if (project) {
            saveProject({
              ...project,
              title,
              workspace_json,
              python_code,
              updated_at: now,
            })
            setSavedFlash('Project saved!')
          } else {
            const created = createProject(effectiveUser.id, title, workspace_json, python_code)
            awardAchievement(effectiveUser.id, 'project_saver')
            checkAndAwardAchievements(effectiveUser.id)
            refreshUser()
            setSavedFlash('Project created!')
            navigate(`/studio?project=${created.id}`, { replace: true })
          }
          setTimeout(() => setSavedFlash(null), 2000)
        }}
      />
    </div>
  )
}
