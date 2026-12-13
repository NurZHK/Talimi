import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { ProgressProvider } from './contexts/ProgressContext'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import SubjectPage from './pages/SubjectPage'
import LessonPage from './pages/LessonPage'
import PostsPage from './pages/PostsPage'
import Leaderboard from './pages/Leaderboard'
import AuthPage from './pages/AuthPage'
import Navbar from './components/Navbar'

function App() {
  return (
    <AuthProvider>
      <ProgressProvider>
        <div className="min-h-screen flex flex-col">
          <Routes>
            <Route path="/lesson/:subject/:lessonId" element={<LessonPage />} />
            <Route path="*" element={
              <>
                <Navbar />
                <main className="flex-1">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/subject/:id" element={<SubjectPage />} />
                    <Route path="/posts" element={<PostsPage />} />
                    <Route path="/leaderboard" element={<Leaderboard />} />
                    <Route path="/auth" element={<AuthPage />} />
                  </Routes>
                </main>
              </>
            } />
          </Routes>
        </div>
      </ProgressProvider>
    </AuthProvider>
  )
}

export default App
