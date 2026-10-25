import { useEffect, useRef, useState } from 'react'
import { site, socials } from '../data/site'
import Reveal from './Reveal'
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
      timer.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <Reveal>
          <p className="section-index">05 — Contact</p>
          <h2 className="contact-title">
            Let&apos;s make something <em>worth looking at.</em>
          </h2>
        </Reveal>

        <div className="contact-grid">
          <Reveal delay={80}>
            <a className="contact-email" href={`mailto:${site.email}`}>
              {site.email}
              <ArrowUpRight />
            </a>
            <p className="contact-note">
              Open to freelance projects, collaborations, and creative opportunities across
              AI and design.
            </p>

            <div className="contact-actions">
              <a
                className="btn btn-primary"
                href={`mailto:${site.email}?subject=Project%20enquiry`}
              >
                Start a project
                <ArrowUpRight />
              </a>
              <a className="btn btn-ghost" href={site.resume} download>
                Download CV
              </a>
            </div>

            <button type="button" className="copy-email" onClick={copyEmail}>
              {copied ? <CheckIcon /> : <CopyIcon />}
              {copied ? 'Copied to clipboard' : 'Copy email address'}
            </button>
          </Reveal>

          <Reveal delay={160}>
            <dl className="contact-details">
              <div className="contact-detail">
                <dt>Based in</dt>
                <dd>{site.location}</dd>
              </div>
              <div className="contact-detail">
                <dt>Phone</dt>
                <dd>
                  <a className="link-line" href={site.phoneHref}>
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div className="contact-detail">
                <dt>Status</dt>
                <dd>Open to freelance</dd>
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
                >
                  {social.label}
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
