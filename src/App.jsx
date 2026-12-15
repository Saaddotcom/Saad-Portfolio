import { useCallback, useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { ThemeProvider, useTheme } from './context/ThemeContext'
import SmoothScroll from './components/SmoothScroll'
import CursorOverlay from './components/CursorOverlay'
import Masthead from './components/originkit/ui/masthead-reveal'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import WorkPage from './pages/WorkPage'
import ProjectPage from './pages/ProjectPage'
import NotFound from './pages/NotFound'
import { scrollToElement, scrollToTop, startScroll, stopScroll } from './lib/smoothScroll'

const INTRO_STORAGE_KEY = 'saad_portfolio_intro_seen'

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

function AppContent() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === 'undefined') return false
    try {
      return !sessionStorage.getItem(INTRO_STORAGE_KEY)
    } catch {
      return false
    }
  })

  const dismissIntro = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_STORAGE_KEY, 'true')
    } catch {
      // Ignore sessionStorage exceptions
    }
    setShowIntro(false)
  }, [])

  useEffect(() => {
    if (showIntro) return undefined

    const frame = requestAnimationFrame(() => {
      window.dispatchEvent(new Event('intro:done'))
    })

    return () => cancelAnimationFrame(frame)
  }, [showIntro])

  useEffect(() => {
    if (showIntro) {
      stopScroll()
      document.body.classList.add('intro-lock')

      // Hard safety timer: guarantees intro dismisses and unlocks scroll quickly
      const safetyTimer = setTimeout(() => {
        dismissIntro()
      }, 1500)

      // Allow instant dismissal on click, keypress, wheel, or touch
      const handleUserEvent = () => dismissIntro()
      window.addEventListener('keydown', handleUserEvent, { passive: true })
      window.addEventListener('wheel', handleUserEvent, { passive: true })
      window.addEventListener('pointerdown', handleUserEvent, { passive: true })

      return () => {
        clearTimeout(safetyTimer)
        window.removeEventListener('keydown', handleUserEvent)
        window.removeEventListener('wheel', handleUserEvent)
        window.removeEventListener('pointerdown', handleUserEvent)
        startScroll()
        document.body.classList.remove('intro-lock')
      }
    }

    startScroll()
    document.body.classList.remove('intro-lock')
    return undefined
  }, [showIntro, dismissIntro])

  return (
    <BrowserRouter>
      {showIntro && (
        <div
          className="intro-layer"
          role="dialog"
          aria-label="Welcome intro"
          onClick={dismissIntro}
        >
          <div className="intro-chrome">
            <span className="intro-brand">
              Muhammad Saad <em>Portfolio 2026</em>
            </span>
            <span className="intro-mode">
              {isDark ? 'Midnight Studio' : 'Periwinkle Print'}
            </span>
          </div>

          <Masthead
            text="Saad — AI & Visuals"
            minTime={0.4}
            background={isDark ? '#0A0C12' : '#E8EBF7'}
            textColor={isDark ? '#F2F4F8' : '#11132B'}
            font={{
              fontFamily: 'var(--display)',
              fontWeight: 700,
              letterSpacing: '-0.03em'
            }}
            style={{ minWidth: 0, minHeight: 0, width: '100%', height: '100%' }}
            onComplete={dismissIntro}
          />

          <div className="intro-foot" aria-hidden="true">
            <span>Loading visual system</span>
            <span className="intro-progress">
              <span />
            </span>
            <span className="intro-hint">Click or press any key to skip</span>
          </div>

          <button
            type="button"
            className="intro-skip-pill"
            onClick={dismissIntro}
            aria-label="Skip intro reveal"
          >
            Skip Intro
          </button>
        </div>
      )}

      <div className="site-bg" aria-hidden="true">
        <div className="site-bg-grid" />
        <div className="site-bg-glow" />
        <div className="site-bg-orbit" />
      </div>

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <CursorOverlay />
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
