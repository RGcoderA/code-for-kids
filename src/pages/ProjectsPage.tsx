import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FolderPlus, Pencil, Trash2 } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/context/AuthContext'
import {
  createProject,
  deleteProject,
  getProjects,
  renameProject,
} from '@/lib/storage'
import { awardAchievement } from '@/lib/storage'

export function ProjectsPage() {
  const { user, refreshUser } = useAuth()
  const navigate = useNavigate()
  const [tick, setTick] = useState(0)
  const projects = user ? getProjects(user.id) : []

  if (!user) return null

  const refresh = () => setTick((t) => t + 1)
  void tick

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="font-display text-4xl text-sky-800 mr-auto">My projects</h1>
        <Button
          variant="accent"
          onClick={() => {
            const project = createProject(user.id, `Project ${projects.length + 1}`)
            awardAchievement(user.id, 'project_saver')
            refreshUser()
            navigate(`/studio?project=${project.id}`)
          }}
        >
          <FolderPlus className="h-4 w-4" /> New project
        </Button>
      </div>
      <p className="mt-2 text-slate-600 font-semibold">
        Save Blockly workspaces and reopen them anytime.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {projects.length === 0 && (
          <Card className="p-6 sm:col-span-2">
            <p className="font-semibold text-slate-600">
              No saved projects yet. Open the studio and click Save, or create one here.
            </p>
          </Card>
        )}
        {projects.map((project) => (
          <Card key={project.id} hover className="p-5">
            <h2 className="font-display text-xl text-slate-900">{project.title}</h2>
            <p className="mt-1 text-xs font-bold text-slate-500">
              Updated {new Date(project.updated_at).toLocaleString()}
            </p>
            <pre className="mt-3 max-h-24 overflow-hidden rounded-xl bg-slate-900 p-3 text-xs text-emerald-300 font-mono">
              {project.python_code || '# empty'}
            </pre>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link to={`/studio?project=${project.id}`}>
                <Button size="sm">Open</Button>
              </Link>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  const title = window.prompt('Rename project', project.title)
                  if (title?.trim()) {
                    renameProject(project.id, title.trim())
                    refresh()
                  }
                }}
              >
                <Pencil className="h-4 w-4" /> Rename
              </Button>
              <Button
                size="sm"
                variant="danger"
                onClick={() => {
                  if (window.confirm(`Delete “${project.title}”?`)) {
                    deleteProject(project.id)
                    refresh()
                  }
                }}
              >
                <Trash2 className="h-4 w-4" /> Delete
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
