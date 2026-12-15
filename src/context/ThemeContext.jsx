import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState
} from 'react'
import { flushSync } from 'react-dom'

const THEME_STORAGE_KEY = 'saad_portfolio_theme'
const BURN_MS = 760

const ThemeContext = createContext({
  theme: 'dark',
  toggleTheme: () => {},
  setTheme: () => {}
})

function readInitialTheme() {
  if (typeof window === 'undefined') return 'dark'
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY)
    if (saved === 'dark' || saved === 'light') return saved
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      return 'light'
    }
  } catch {
    // fallback
  }
  return 'dark'
}

function paperFor(theme) {
  return theme === 'dark' ? '#0a0c12' : '#e8ebf7'
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(readInitialTheme)
  const [fallbackBurn, setFallbackBurn] = useState(null)
  const themeRef = useRef(theme)
  themeRef.current = theme
  const transitionRef = useRef(null)
  const burnTimerRef = useRef(0)

  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-theme', theme)
    root.style.colorScheme = theme
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme])

  const applyTheme = useCallback((next) => {
    const current = themeRef.current
    if (next === current) return
    themeRef.current = next

    const reduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced) {
      try {
        transitionRef.current?.skipTransition?.()
      } catch {
        // Ignore stale transition handles
      }
      transitionRef.current = null
      setFallbackBurn(null)
      setTheme(next)
      return
    }

    if (typeof document !== 'undefined' && typeof document.startViewTransition === 'function') {
      try {
        transitionRef.current?.skipTransition?.()
      } catch {
        // Ignore stale transition handles
      }

      try {
        const transition = document.startViewTransition(() => {
          flushSync(() => setTheme(next))
        })
        transitionRef.current = transition
        transition.ready.catch(() => {})
        transition.updateCallbackDone.catch(() => {})
        transition.finished
          .catch(() => {})
          .finally(() => {
            if (transitionRef.current === transition) transitionRef.current = null
          })
        return
      } catch {
        // Fall through to the lightweight overlay fallback
      }
    }

    window.clearTimeout(burnTimerRef.current)
    flushSync(() => {
      setFallbackBurn({ id: Date.now(), from: current })
      setTheme(next)
    })
    burnTimerRef.current = window.setTimeout(() => setFallbackBurn(null), BURN_MS)
  }, [])

  const toggleTheme = useCallback(() => {
    applyTheme(themeRef.current === 'dark' ? 'light' : 'dark')
  }, [applyTheme])

  const setThemeExplicit = useCallback(
    (next) => {
      if (next === 'dark' || next === 'light') applyTheme(next)
    },
    [applyTheme]
  )

  useEffect(
    () => () => {
      window.clearTimeout(burnTimerRef.current)
      try {
        transitionRef.current?.skipTransition?.()
      } catch {
        // Ignore teardown races
      }
    },
    []
  )

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme: setThemeExplicit }}>
      {children}
      {fallbackBurn && (
        <div
          key={fallbackBurn.id}
          className="theme-burn-fallback"
          style={{ '--burn-paper': paperFor(fallbackBurn.from) }}
          aria-hidden="true"
        >
          <span className="theme-burn-ring" />
        </div>
      )}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}
