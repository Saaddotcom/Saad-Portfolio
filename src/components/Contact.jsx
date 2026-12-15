import { useEffect, useRef, useState } from 'react'
import { site, socials } from '../data/site'
import Reveal from './Reveal'
import AvailabilityBadge from './AvailabilityBadge'
import { ArrowUpRight, CheckIcon, CopyIcon } from './Icons'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }

  return (
    <section id="contact" className="contact-section section">
      <div className="container">
        <Reveal>
          <div className="contact-head-meta">
            <p className="section-index">05. Inquiries &amp; Collaborations</p>
            <AvailabilityBadge />
          </div>
          <h2 className="contact-title">
            Let&apos;s build something <em>worth stopping for.</em>
          </h2>
        </Reveal>

        <div className="contact-grid">
          <Reveal delay={80}>
            <a className="contact-email" href={`mailto:${site.email}`}>
              {site.email}
              <ArrowUpRight />
            </a>
            <p className="contact-note">
              Open for freelance commissions, poster art direction, automotive projects,
              and AI-driven creative collaborations. Based in Karachi, working worldwide.
            </p>

            <div className="contact-actions">
              <a
                className="btn btn-primary"
                href={`mailto:${site.email}?subject=Project%20Inquiry%20%E2%80%94%20Muhammad%20Saad`}
              >
                Start an Inquiry
                <ArrowUpRight />
              </a>
              <a className="btn btn-ghost" href={site.resume} download>
                Download Resume
              </a>
            </div>

            <button type="button" className="copy-email" onClick={copyEmail}>
              {copied ? <CheckIcon /> : <CopyIcon />}
              <span>{copied ? 'Copied to clipboard!' : 'Copy email address'}</span>
            </button>
          </Reveal>

          <Reveal delay={160}>
            <dl className="contact-details">
              <div className="contact-detail">
                <dt>Location</dt>
                <dd>{site.location} (PKT, UTC+5)</dd>
              </div>
              <div className="contact-detail">
                <dt>University</dt>
                <dd>{site.university}</dd>
              </div>
              <div className="contact-detail">
                <dt>Phone / WhatsApp</dt>
                <dd>
                  <a className="link-line" href={site.phoneHref}>
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div className="contact-detail">
                <dt>Availability</dt>
                <dd>Active &amp; Open for Commissions</dd>
              </div>
            </dl>

            <div className="contact-socials">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={
                    social.href.startsWith('http') ? 'noopener noreferrer' : undefined
                  }
                  className="contact-social-pill"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
