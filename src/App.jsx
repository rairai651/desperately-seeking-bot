import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { lazy, Suspense, useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import SubmitProblem from './pages/SubmitProblem'
import Result from './pages/Result'
import ProblemArchives from './pages/ProblemArchives'
import UserProfile from './pages/UserProfile'
import Auth from './pages/Auth'
// Keep the admin console out of the public bundle and isolated on /admin/*
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'))

function AppLayout() {
  const location = useLocation()
  const pathname = location.pathname.replace(/\/+$/, '') || '/'
  const isSubmit = pathname === '/submit'
  const isAdmin = pathname === '/admin' || pathname.startsWith('/admin/')

  useEffect(() => {
    if (isSubmit) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [isSubmit])

  if (isAdmin) {
    return (
      <Routes>
        <Route
          path="/admin/*"
          element={
            <Suspense fallback={null}>
              <AdminDashboard />
            </Suspense>
          }
        />
      </Routes>
    )
  }

  const routes = (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/submit" element={<SubmitProblem />} />
      <Route path="/result" element={<Result />} />
      <Route path="/archives" element={<ProblemArchives />} />
      <Route path="/profile" element={<UserProfile />} />
      <Route path="/auth" element={<Auth />} />
    </Routes>
  )

  if (isSubmit) {
    return (
      <div className="min-h-screen flex flex-col overflow-x-hidden bg-[#071d20] text-[#e7eee5]">
        <Navbar />
        <main className="flex-1">
          <div key={location.pathname} className="page-transition">
            {routes}
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#041316] text-slate-900">
      <Navbar />
      <main className="flex-1">{routes}</main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  )
}
