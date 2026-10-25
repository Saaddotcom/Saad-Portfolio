import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { site, socials } from '../data/site'
import { ArrowUp } from './Icons'

function useLocalTime(timeZone) {
  const [time, setTime] = useState('')

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    })

    const update = () => setTime(formatter.format(new Date()))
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
          <div>
            <p className="footer-brand">{site.name}</p>
            <p className="footer-tag">
              AI student and creative designer. Building visual work with intent.
            </p>
          </div>

          <div className="footer-cols">
            <div className="footer-col">
              <p className="eyebrow">Navigate</p>
              <Link to="/#top">Home</Link>
              <Link to="/work">Work</Link>
              <Link to="/#about">About</Link>
              <Link to="/#contact">Contact</Link>
            </div>

            <div className="footer-col">
              <p className="eyebrow">Elsewhere</p>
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

            <div className="footer-col">
              <p className="eyebrow">Contact</p>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <a href={site.phoneHref}>{site.phone}</a>
              <a href={site.resume} download>
                Résumé
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <span className="footer-clock">Karachi — {time}</span>
          <button type="button" className="to-top" onClick={backToTop}>
            Back to top
            <ArrowUp />
          </button>
        </div>
      </div>
    </footer>
  )
}
