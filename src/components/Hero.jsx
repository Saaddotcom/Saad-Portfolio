import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { site, socials } from '../data/site'
import { ArrowDown, ArrowUpRight, CheckIcon, CopyIcon, ExternalIcon } from './Icons'
import DeckStack from './DeckStack'
import AvailabilityBadge from './AvailabilityBadge'

export default function Hero() {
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
    <section id="hero" className="hero container">
      <div className="hero-meta">
        <div className="hero-meta-left">
          <p className="eyebrow">
            {site.name} — {site.role}
          </p>
          <span className="hero-meta-divider" aria-hidden="true">•</span>
          <p className="eyebrow">{site.university}</p>
        </div>
        <div className="hero-meta-right">
          <AvailabilityBadge compact />
        </div>
      </div>

      <div className="hero-grid hero-grid--redesign">
        {/* Left Column: Sharp Positioning & Action Hub */}
          <div className="hero-content">
            <h1 className="hero-title">
              Visual intensity <em>engineered</em> with craft.
            </h1>

          <p className="hero-sub">
            I&apos;m <strong>Saad</strong>, an AI student at UBIT (University of Karachi) and visual designer.
            I direct high-contrast dark anime and automotive poster systems, explore generative AI synthesis pipelines,
            and build tactile web projects like{' '}
            <a
              href={site.subdeckUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link"
            >
              SUBDECK
              <ExternalIcon />
            </a>.
          </p>

          <div className="hero-actions-redesign">
            <a className="btn btn-primary btn-hero" href="#work">
              Explore Work
              <ArrowDown />
            </a>

            <button
              type="button"
              className="btn btn-ghost btn-copy-hero"
              onClick={copyEmail}
              title="Copy email to clipboard"
            >
              {copied ? <CheckIcon /> : <CopyIcon />}
              <span>{copied ? 'Copied Email!' : 'Copy Email'}</span>
            </button>
          </div>

          <div className="hero-quick-hubs">
            <span className="quick-hubs-label">Direct hubs:</span>
            <div className="quick-hubs-links">
              <a
                href={site.subdeckUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hub-chip"
              >
                <span>SUBDECK</span>
                <ExternalIcon />
              </a>
              <a
                href={site.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hub-chip"
              >
                <span>GitHub</span>
                <ExternalIcon />
              </a>
              <a
                href={site.resume}
                download
                className="hub-chip"
              >
                <span>Resume (PDF)</span>
                <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Tactile Deck Stack */}
        <div className="hero-deck-col">
          <DeckStack />
        </div>
      </div>

      <div className="hero-foot">
        <a className="hero-scroll" href="#work">
          <span>Scroll to explore catalog</span>
          <ArrowDown />
        </a>
        <div className="hero-foot-links">
          {socials.map((social) => (
            <a
              key={social.label}
              className="link-line"
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
