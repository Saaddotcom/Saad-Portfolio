import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ThemeProvider } from './context/ThemeContext'
import SmoothScroll from './components/SmoothScroll'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import WorkPage from './pages/WorkPage'
import ProjectPage from './pages/ProjectPage'
import NotFound from './pages/NotFound'
import { scrollToElement, scrollToTop } from './lib/smoothScroll'

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const header = document.querySelector('.site-header')
    const offset = -((header?.offsetHeight ?? 68) + 16)
    let timeout
    let frame

    if (hash) {
      const id = decodeURIComponent(hash.slice(1))

      if (id === 'top') {
        scrollToTop(true)
        ScrollTrigger.refresh()
        return undefined
      }

      let tries = 0
      const attempt = () => {
        const target = document.getElementById(id)
        if (target) {
          ScrollTrigger.refresh()
          scrollToElement(target, offset)
        } else if (tries < 20) {
          tries += 1
          frame = requestAnimationFrame(attempt)
        }
      }
      timeout = setTimeout(attempt, 100)
      return () => {
        clearTimeout(timeout)
        cancelAnimationFrame(frame)
      }
    }

    scrollToTop(true)
    frame = requestAnimationFrame(() => ScrollTrigger.refresh())

    return () => cancelAnimationFrame(frame)
  }, [pathname, hash])

  return null
}

function AppContent() {
  return (
    <BrowserRouter>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <SmoothScroll />
      <ScrollManager />
      <Navbar />

      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/work/:slug" element={<ProjectPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}
