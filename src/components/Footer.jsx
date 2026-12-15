import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { site, socials } from '../data/site'
import { ArrowUp, ExternalIcon } from './Icons'

function useLocalTime(timeZone) {
  const [time, setTime] = useState('')

  useEffect(() => {
    let formatter = null

    try {
      formatter = new Intl.DateTimeFormat('en-GB', {
        timeZone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      })
    } catch {
      // Invalid/unsupported IANA zone: fall back to the visitor's local clock below
    }

    const update = () => {
      try {
        setTime(
          formatter
            ? formatter.format(new Date())
            : new Date().toLocaleTimeString('en-GB', {
                hour: '2-digit',
                minute: '2-digit',
                hour12: false
              })
        )
      } catch {
        setTime('')
      }
    }

    update()
    const interval = setInterval(update, 30000)
    return () => clearInterval(interval)
  }, [timeZone])

  return time
}

export default function Footer() {
  const time = useLocalTime(site.timeZone)

  const backToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand-wrap">
            <p className="footer-brand">{site.name}</p>
            <p className="footer-tag">
              AI Student at UBIT (University of Karachi) &amp; Visual Designer. Dark anime, automotive poster systems &amp; interactive builds.
            </p>
            <div className="footer-status-pill">
              <span className="live-dot" />
              <span>{site.statusTag}</span>
            </div>
          </div>

          <div className="footer-cols">
            <div className="footer-col">
              <p className="eyebrow">Explore</p>
              <Link to="/#top">Home</Link>
              <Link to="/#work">Selected Works</Link>
              <Link to="/#lab">The Lab</Link>
              <Link to="/work">Complete Archive</Link>
              <Link to="/#about">About</Link>
              <Link to="/#contact">Contact</Link>
            </div>

            <div className="footer-col">
              <p className="eyebrow">Projects &amp; Code</p>
              <a
                href={site.subdeckUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-external-link"
              >
                <span>SUBDECK App</span>
                <ExternalIcon />
              </a>
              <a
                href={site.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-external-link"
              >
                <span>GitHub Profile</span>
                <ExternalIcon />
              </a>
              <a
                href={site.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-external-link"
              >
                <span>LinkedIn</span>
                <ExternalIcon />
              </a>
            </div>

            <div className="footer-col">
              <p className="eyebrow">Direct Contact</p>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href={site.phoneHref}>{site.phone}</a>
              <a href={site.resume} download>
                Resume (PDF)
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            Copyright {new Date().getFullYear()} {site.name} • Karachi, Pakistan
          </span>
          <span className="footer-clock">Studio Time: Karachi {time || 'PKT'}</span>
          <button type="button" className="to-top" onClick={backToTop} aria-label="Back to top of page">
            Back to top
            <ArrowUp />
          </button>
        </div>
      </div>
    </footer>
  )
}
