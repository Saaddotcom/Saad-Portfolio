import { useEffect, useRef } from 'react'

const INTERACTIVE = 'a, button, [role="button"], [data-cursor]'

export default function CustomCursor() {
  const cursorRef = useRef(null)
  const ringRef = useRef(null)
  const dotRef = useRef(null)
  const labelRef = useRef(null)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reducedMotion.matches) return undefined

    const root = cursorRef.current
    const ring = ringRef.current
    const dot = dotRef.current
    const label = labelRef.current
    const background = document.querySelector('.site-bg')

    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let ringX = x
    let ringY = y
    let glowX = x
    let glowY = y
    let visible = false
    let active = false
    let hoverKey = ''
    let raf = 0

    const setHover = (target) => {
      const el = target instanceof Element ? target.closest(INTERACTIVE) : null

      if (!el) {
        if (hoverKey) {
          root.classList.remove('is-link', 'is-labeled')
          label.textContent = ''
          hoverKey = ''
        }
        return
      }

      const inWork =
        el.matches('.work-row') ||
        Boolean(el.closest('.work-card')) ||
        Boolean(el.closest('.work-card-media'))
      const text = el.dataset.cursor || (inWork ? 'view' : el.matches('a[target="_blank"]') ? 'open' : '')
      const key = `${inWork ? 'work' : 'link'}:${text}`

      if (key === hoverKey) return

      hoverKey = key
      root.classList.add('is-link')
      root.classList.toggle('is-labeled', Boolean(text))
      label.textContent = text.toUpperCase()
    }

    const show = () => {
      if (visible) return
      visible = true
      ringX = x
      ringY = y
      root.classList.add('is-visible')
    }

    const hide = () => {
      visible = false
      root.classList.remove('is-visible', 'is-down')
    }

    const onMove = (event) => {
      if (event.pointerType === 'touch') return

      if (!active) {
        active = true
        document.documentElement.classList.add('has-custom-cursor')
        raf = requestAnimationFrame(tick)
      }

      x = event.clientX
      y = event.clientY
      show()
      setHover(event.target)
    }

    const onDown = () => root.classList.add('is-down')
    const onUp = () => root.classList.remove('is-down')
    const onOut = (event) => {
      if (!event.relatedTarget) hide()
    }

    const tick = () => {
      ringX += (x - ringX) * 0.16
      ringY += (y - ringY) * 0.16
      glowX += (x - glowX) * 0.045
      glowY += (y - glowY) * 0.045

      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`

      if (
        background &&
        visible &&
        (Math.abs(x - glowX) > 0.05 || Math.abs(y - glowY) > 0.05)
      ) {
        background.style.setProperty('--mx', `${glowX}px`)
        background.style.setProperty('--my', `${glowY}px`)
      }

      raf = requestAnimationFrame(tick)
    }

    document.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('pointerup', onUp)
    document.addEventListener('mouseout', onOut)
    window.addEventListener('blur', hide)

    return () => {
      if (active) cancelAnimationFrame(raf)
      document.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('pointerup', onUp)
      document.removeEventListener('mouseout', onOut)
      window.removeEventListener('blur', hide)
      document.documentElement.classList.remove('has-custom-cursor')
      background?.style.removeProperty('--mx')
      background?.style.removeProperty('--my')
    }
  }, [])

  return (
    <div className="cursor" ref={cursorRef} aria-hidden="true">
      <div className="cursor-ring" ref={ringRef}>
        <span className="cursor-label" ref={labelRef} />
      </div>
      <div className="cursor-dot" ref={dotRef} />
    </div>
  )
}
