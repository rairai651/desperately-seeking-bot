
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import SubmitProblem from './pages/SubmitProblem'
import Result from './pages/Result'
import ProblemArchives from './pages/ProblemArchives'
import Auth from './pages/Auth'
import AdminDashboard from './pages/AdminDashboard'

function AppLayout() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-[#071d20] text-[#e7eee5]">
      <Navbar />

      <main className="flex-1">
        <div key={location.pathname} className="page-transition">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/submit" element={<SubmitProblem />} />
            <Route path="/result" element={<Result />} />
            <Route path="/archives" element={<ProblemArchives />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </div>
      </main>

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
