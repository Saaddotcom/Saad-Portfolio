import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import SmoothScroll from './components/SmoothScroll'
import CustomCursor from './components/CustomCursor'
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
        return undefined
      }

      timeout = setTimeout(() => {
        const attempt = (tries = 0) => {
          const target = document.getElementById(id)
          if (target) {
            scrollToElement(target, offset)
          } else if (tries < 8) {
            frame = requestAnimationFrame(() => attempt(tries + 1))
          }
        }
        attempt()
      }, 80)
    } else {
      scrollToTop(true)
    }

    return () => {
      clearTimeout(timeout)
      cancelAnimationFrame(frame)
    }
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="site-bg" aria-hidden="true">
        <div className="site-bg-grid" />
        <div className="site-bg-glow" />
        <div className="site-bg-orbit" />
      </div>

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <CustomCursor />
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
