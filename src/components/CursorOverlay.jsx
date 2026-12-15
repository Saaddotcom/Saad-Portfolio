import { useEffect, useRef, useState } from 'react'
import SpinCursor from './originkit/ui/spin-cursor'
import { useTheme } from '../context/ThemeContext'

export default function CursorOverlay() {
  const [enabled, setEnabled] = useState(false)
  const frameRef = useRef(null)
  const { theme } = useTheme()

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches
    const anyCoarse = window.matchMedia('(hover: none)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setEnabled(fine && !coarse && !anyCoarse && !reduced)
  }, [])

  if (!enabled) return null

  const isDark = theme === 'dark'
  const accentColor = isDark ? '#3B52FF' : '#3346E8'
  const glowColor = isDark ? '#8B5CF6' : '#3346E8'

  return (
    <div
      ref={frameRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        pointerEvents: 'none'
      }}
      aria-hidden="true"
    >
      <SpinCursor
        label={false}
        fillColor={accentColor}
        cursorSize={36}
        enableGlow
        glowColor={glowColor}
        glowIntensity={isDark ? 55 : 45}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  )
}
