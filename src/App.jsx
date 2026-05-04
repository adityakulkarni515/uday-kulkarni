import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import Layout from './components/layout/Layout'
import LoadingScreen from './components/ui/LoadingScreen'
import ScrollToTop from './components/ui/ScrollToTop'
import Home from './pages/Home'
import About from './pages/About'
import Videos from './pages/Videos'
import Gallery from './pages/Gallery'
import LearnTabla from './pages/LearnTabla'
import Contact from './pages/Contact'

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/"            element={<Home />} />
        <Route path="/about"       element={<About />} />
        <Route path="/videos"      element={<Videos />} />
        <Route path="/gallery"     element={<Gallery />} />
        <Route path="/learn-tabla" element={<LearnTabla />} />
        <Route path="/contact"     element={<Contact />} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2200)
    return () => clearTimeout(t)
  }, [])

  return (
    <BrowserRouter>
      <AnimatePresence>{loading && <LoadingScreen key="loader" />}</AnimatePresence>
      {!loading && (
        <Layout>
          <ScrollToTop />
          <AnimatedRoutes />
        </Layout>
      )}
    </BrowserRouter>
  )
}
