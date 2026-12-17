import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { socials, site } from '../data/site'
import { scrollToElement, startScroll, stopScroll } from '../lib/smoothScroll'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ThemeToggle from './ThemeToggle'
import AvailabilityBadge from './AvailabilityBadge'

const desktopLinks = [
  { label: 'About', to: '/#about', sectionId: 'about' },
  { label: 'Work', to: '/work', sectionId: 'work' },
  { label: 'Contact', to: '/#contact', sectionId: 'contact' },
  { label: ':D', to: '/#lab', sectionId: 'lab' }
]

const menuLinks = [
  { label: 'About', to: '/#about', index: '01', sectionId: 'about' },
  { label: 'Work', to: '/work', index: '02', sectionId: 'work' },
  { label: 'Contact', to: '/#contact', index: '03', sectionId: 'contact' },
  { label: ':D', to: '/#lab', index: '04', sectionId: 'lab' }
]

const spyIds = ['about', 'work', 'contact', 'lab']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('about')
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    if (open) stopScroll()
    else startScroll()

    return () => {
      document.body.classList.remove('menu-open')
      startScroll()
    }
  }, [open])

  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px)')
    const onChange = (event) => {
      if (event.matches) setOpen(false)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection(null)
      return undefined
    }

    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1))
      if (spyIds.includes(id)) setActiveSection(id)
    }

    let frame = 0
    const update = () => {
      frame = 0
      const header = document.querySelector('.site-header')
      const line = (header?.offsetHeight ?? 72) + 1
      let current = null
      for (const id of spyIds) {
        const element = document.getElementById(id)
        if (!element) continue
        const rect = element.getBoundingClientRect()
        if (rect.top <= line && rect.bottom > line) {
          current = id
          break
        }
      }
      setActiveSection(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    const t1 = setTimeout(update, 120)
    const t2 = setTimeout(update, 600)

    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(t1)
      clearTimeout(t2)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [location.pathname, location.hash])

  const routeSection = location.pathname.startsWith('/work')
    ? 'work'
    : location.pathname === '/'
      ? activeSection
      : null

  const getAriaCurrent = (link) => (link.sectionId === routeSection ? 'page' : undefined)

  const handleLinkClick = (link, event) => {
    setOpen(false)

    if (link.sectionId) setActiveSection(link.sectionId)
    if (link.to === '/work') return

    const hash = link.to.slice(1)
    if (location.pathname === '/' && location.hash === hash) {
      event.preventDefault()
      document.body.classList.remove('menu-open')
      startScroll()
      const target = document.getElementById(link.sectionId)
      if (!target) return
      const header = document.querySelector('.site-header')
      const offset = -((header?.offsetHeight ?? 68) + 16)
      ScrollTrigger.refresh()
      scrollToElement(target, offset)
    }
  }

  return (
    <>
      <header className="site-header">
        <nav className="site-nav container" aria-label="Primary">
          <div className="brand-group">
            <Link to="/#top" className="brand" aria-label={`${site.name}, home`}>
              <span className="brand-dot" aria-hidden="true" />
              <span className="brand-name">{site.name}</span>
            </Link>
            <span className="brand-sub">AI student &amp; visual designer</span>
          </div>

          <div className="nav-links">
            {desktopLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                aria-current={getAriaCurrent(link)}
                onClick={(event) => handleLinkClick(link, event)}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="nav-controls">
            <div className="nav-avail-wrap">
              <AvailabilityBadge compact />
            </div>
            <ThemeToggle className="nav-theme-toggle" />
            <button
              type="button"
              className="menu-toggle"
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              <span />
              <span />
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
      >
        <div className="mobile-menu-inner container">
          <div className="mobile-menu-top">
            <AvailabilityBadge />
            <ThemeToggle />
          </div>

          <nav className="mobile-menu-links" aria-label="Mobile">
            {menuLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                aria-current={getAriaCurrent(link)}
                onClick={(event) => handleLinkClick(link, event)}
              >
                <span className="mobile-link-text">{link.label}</span>
                <span className="mobile-link-idx">{link.index}</span>
              </Link>
            ))}
          </nav>

          <div className="mobile-menu-foot">
            <div>
              <p className="eyebrow">Direct contact</p>
              <a className="link-line" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </div>
            <div className="mobile-menu-socials">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
