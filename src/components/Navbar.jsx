import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { socials, site } from '../data/site'
import { startScroll, stopScroll } from '../lib/smoothScroll'
import ThemeToggle from './ThemeToggle'
import AvailabilityBadge from './AvailabilityBadge'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const desktopLinks = [
  { label: 'About', to: '/#about', sectionId: 'about' },
  { label: 'Work', to: '/work', sectionId: 'work' },
  { label: 'Contact', to: '/#contact', sectionId: 'contact' },
  { label: ' :D ', to: '/#lab', sectionId: 'lab' }
]

const menuLinks = [
  { label: 'About', to: '/#about', index: '01', sectionId: 'about' },
  { label: 'Work', to: '/work', index: '02', sectionId: 'work' },
  { label: 'Contact', to: '/#contact', index: '03', sectionId: 'contact' },
  { label: ' :D ', to: '/#lab', index: '04', sectionId: 'lab' }
]

function isActivePath(to, location) {
  if (to === '/work') return location.pathname.startsWith('/work')
  if (to === '/#work') return location.pathname === '/' && location.hash === '#work'
  if (to === '/#lab') return location.pathname === '/' && location.hash === '#lab'
  if (to === '/#about') return location.pathname === '/' && location.hash === '#about'
  if (to === '/#contact') return location.pathname === '/' && location.hash === '#contact'
  return false
}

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
    if (location.pathname !== '/') return

    const sectionIds = ['about', 'work', 'experience', 'skills', 'contact', 'lab']
    const triggers = []

    sectionIds.forEach((id) => {
      const element = document.getElementById(id)
      if (!element) return

      const st = ScrollTrigger.create({
        trigger: element,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveSection(id),
        onEnterBack: () => setActiveSection(id),
        onLeave: () => {},
        onLeaveBack: () => {}
      })
      triggers.push(st)
    })

    return () => {
      triggers.forEach((st) => st.kill())
    }
  }, [location.pathname])

  const getAriaCurrent = (link) => {
    if (location.pathname !== '/') {
      return isActivePath(link.to, location) ? 'page' : undefined
    }
    return link.sectionId === activeSection ? 'page' : undefined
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
            <span className="brand-sub">AI &amp; Visual Design</span>
          </div>

          <div className="nav-links">
            {desktopLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                aria-current={getAriaCurrent(link)}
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
                onClick={() => {
                  setOpen(false)
                  document.body.classList.remove('menu-open')
                  startScroll()
                }}
              >
                <span className="mobile-link-text">{link.label}</span>
                <span className="mobile-link-idx">{link.index}</span>
              </Link>
            ))}
          </nav>

          <div className="mobile-menu-foot">
            <div>
              <p className="eyebrow">Direct Contact</p>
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