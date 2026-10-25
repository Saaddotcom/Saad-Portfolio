import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { socials, site } from '../data/site'
import { startScroll, stopScroll } from '../lib/smoothScroll'

const desktopLinks = [
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/#about' },
  { label: 'Contact', to: '/#contact' }
]

const menuLinks = [
  { label: 'Home', to: '/#top', index: '01' },
  { label: 'Work', to: '/work', index: '02' },
  { label: 'About', to: '/#about', index: '03' },
  { label: 'Contact', to: '/#contact', index: '04' }
]

function isActivePath(to, location) {
  if (to === '/work') return location.pathname.startsWith('/work')
  if (to === '/#about') return location.pathname === '/' && location.hash === '#about'
  if (to === '/#contact') return location.pathname === '/' && location.hash === '#contact'
  if (to === '/#top') return location.pathname === '/' && (!location.hash || location.hash === '#top')
  return false
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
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
    const mq = window.matchMedia('(min-width: 861px)')
    const onChange = (event) => {
      if (event.matches) setOpen(false)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <>
      <header className="site-header">
        <nav className="site-nav container" aria-label="Primary">
          <Link to="/#top" className="brand" aria-label={`${site.name} — home`}>
            {site.name}
          </Link>

          <div className="nav-links">
            {desktopLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                aria-current={isActivePath(link.to, location) ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <span className="nav-status">
            <span className="status-dot" aria-hidden="true" />
            Available for work
          </span>

          <button
            type="button"
            className="menu-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </nav>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
        inert={open ? undefined : ''}
      >
        <nav className="mobile-menu-links" aria-label="Mobile">
          {menuLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              aria-current={isActivePath(link.to, location) ? 'page' : undefined}
              onClick={() => {
                setOpen(false)
                document.body.classList.remove('menu-open')
                startScroll()
              }}
            >
              {link.label}
              <span>{link.index}</span>
            </Link>
          ))}
        </nav>

        <div className="mobile-menu-foot">
          <div>
            <p className="eyebrow">Get in touch</p>
            <a className="link-line" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </div>
          <div className="mobile-menu-socials">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
