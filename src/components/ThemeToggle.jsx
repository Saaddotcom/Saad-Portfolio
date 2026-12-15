import { useTheme } from '../context/ThemeContext'
import { MoonIcon, SunIcon } from './Icons'

export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      className={`theme-toggle ${className}`}
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'Periwinkle Print' : 'Midnight Studio'} mode`}
      title={`Switch to ${isDark ? 'Periwinkle Print (Light)' : 'Midnight Studio (Dark)'}`}
    >
      <span className="theme-toggle-icon" aria-hidden="true">
        {isDark ? <SunIcon /> : <MoonIcon />}
      </span>
      <span className="theme-toggle-label">
        {isDark ? 'Light' : 'Studio'}
      </span>
    </button>
  )
}
