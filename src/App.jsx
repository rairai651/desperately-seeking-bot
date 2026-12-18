import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import PublicLayout from './components/layout/PublicLayout'
import Home from './pages/Home'
import SubmitProblem from './pages/SubmitProblem'
import Result from './pages/Result'
import ProblemArchives from './pages/ProblemArchives'
import UserProfile from './pages/UserProfile'
import Auth from './pages/Auth'

// The admin console is only for the support team, so keep it out of the public bundle.
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'))

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/submit" element={<SubmitProblem />} />
          <Route path="/result" element={<Result />} />
          <Route path="/archives" element={<ProblemArchives />} />
          <Route path="/profile" element={<UserProfile />} />
          <Route path="/auth" element={<Auth />} />
        </Route>
        {/* The admin console has its own shell (sidebar + top bar). */}
        <Route
          path="/admin/*"
          element={
            <Suspense fallback={null}>
              <AdminDashboard />
            </Suspense>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}
