import { Routes, Route, useLocation } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { LangProvider } from './i18n'
import { ProgressProvider } from './contexts/ProgressContext'
import { ContentProvider } from './contexts/ContentContext'
import AdminPage from './pages/AdminPage'
import ExamPage from './pages/ExamPage'
import AchievementsPage from './pages/AchievementsPage'
import TeamPage from './pages/TeamPage'
import { AchievementsProvider } from './contexts/AchievementsContext'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import SubjectPage from './pages/SubjectPage'
import LessonPage from './pages/LessonPage'
import PostsPage from './pages/PostsPage'
import Leaderboard from './pages/Leaderboard'
import PlayPage from './pages/PlayPage'
import AuthPage from './pages/AuthPage'
import Navbar from './components/Navbar'

function Page({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation()
  return <div key={pathname} className="page-in">{children}</div>
}

function App() {
  return (
    <LangProvider>
    <AuthProvider>
      <ProgressProvider>
      <ContentProvider>
      <AchievementsProvider>
        <div className="min-h-screen flex flex-col">
          <Routes>
            <Route path="/lesson/:subject/:lessonId" element={<LessonPage />} />
            <Route path="/exam/:subject/:grade" element={<ExamPage />} />
            <Route path="/quiz/:subject/:grade" element={<ExamPage practice />} />
            <Route path="*" element={
              <>
                <Navbar />
                <main className="flex-1 pb-28 md:pb-0">
                  <Page><Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/subject/:id" element={<SubjectPage />} />
                    <Route path="/posts" element={<PostsPage />} />
                    <Route path="/leaderboard" element={<Leaderboard />} />
                    <Route path="/play" element={<PlayPage />} />
                    <Route path="/play/:game" element={<PlayPage />} />
                    <Route path="/auth" element={<AuthPage />} />
                    <Route path="/admin" element={<AdminPage />} />
                    <Route path="/achievements" element={<AchievementsPage />} />
                    <Route path="/team" element={<TeamPage />} />
                  </Routes></Page>
                </main>
              </>
            } />
          </Routes>
        </div>
      </AchievementsProvider>
      </ContentProvider>
      </ProgressProvider>
    </AuthProvider>
    </LangProvider>
  )
}

export default App
