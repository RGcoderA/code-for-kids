import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from '@/context/AuthContext'
import { AppLayout } from '@/components/layout/AppLayout'
import { RequireAuth } from '@/components/RequireAuth'
import { LandingPage } from '@/pages/LandingPage'
import { LoginPage } from '@/pages/LoginPage'
import { RegisterPage } from '@/pages/RegisterPage'
import { DashboardPage } from '@/pages/DashboardPage'
import { CoursesPage } from '@/pages/CoursesPage'
import { LessonPage } from '@/pages/LessonPage'
import { StudioPage } from '@/pages/StudioPage'
import { ChallengesPage } from '@/pages/ChallengesPage'
import { ChallengePage } from '@/pages/ChallengePage'
import { ProjectsPage } from '@/pages/ProjectsPage'
import { AchievementsPage } from '@/pages/AchievementsPage'
import { HelpKatWidget } from '@/components/help/HelpKatWidget'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<LandingPage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />
            <Route path="courses" element={<CoursesPage />} />
            <Route path="lessons/:lessonId" element={<LessonPage />} />
            <Route path="studio" element={<StudioPage />} />
            <Route path="challenges" element={<ChallengesPage />} />
            <Route path="challenges/:challengeId" element={<ChallengePage />} />
            <Route
              path="dashboard"
              element={
                <RequireAuth>
                  <DashboardPage />
                </RequireAuth>
              }
            />
            <Route
              path="projects"
              element={
                <RequireAuth>
                  <ProjectsPage />
                </RequireAuth>
              }
            />
            <Route
              path="achievements"
              element={
                <RequireAuth>
                  <AchievementsPage />
                </RequireAuth>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
        <HelpKatWidget />
      </BrowserRouter>
    </AuthProvider>
  )
}
