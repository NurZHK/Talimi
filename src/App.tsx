import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { LangProvider } from './i18n'
import { ProgressProvider } from './contexts/ProgressContext'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import SubjectPage from './pages/SubjectPage'
import LessonPage from './pages/LessonPage'
import PostsPage from './pages/PostsPage'
import Leaderboard from './pages/Leaderboard'
import PlayPage from './pages/PlayPage'
import AuthPage from './pages/AuthPage'
import Navbar from './components/Navbar'

function App() {
  return (
    <LangProvider>
    <AuthProvider>
      <ProgressProvider>
        <div className="min-h-screen flex flex-col">
          <Routes>
            <Route path="/lesson/:subject/:lessonId" element={<LessonPage />} />
            <Route path="*" element={
              <>
                <Navbar />
                <main className="flex-1 pb-28 md:pb-0">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/subject/:id" element={<SubjectPage />} />
                    <Route path="/posts" element={<PostsPage />} />
                    <Route path="/leaderboard" element={<Leaderboard />} />
                    <Route path="/play" element={<PlayPage />} />
                    <Route path="/auth" element={<AuthPage />} />
                  </Routes>
                </main>
              </>
            } />
          </Routes>
        </div>
      </ProgressProvider>
    </AuthProvider>
    </LangProvider>
  )
}

export default App
