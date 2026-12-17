import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState
} from 'react'

const THEME_STORAGE_KEY = 'saad_portfolio_theme'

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

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(readInitialTheme)
  const themeRef = useRef(theme)
  themeRef.current = theme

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
    if (next === themeRef.current) return
    themeRef.current = next
    setTheme(next)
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

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme: setThemeExplicit }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}
