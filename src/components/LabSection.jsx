import { useState } from 'react'
import { Link } from 'react-router-dom'
import { site, vibeTags } from '../data/site'
import Reveal from './Reveal'
import EmberGame from './EmberGame'
import { ArrowUpRight, ExternalIcon, SparkleIcon } from './Icons'

export default function LabSection() {
  const [activeVibe, setActiveVibe] = useState(null)

  const jumpToGame = () => {
    const game = document.getElementById('ember-game')
    if (!game) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    game.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' })
    window.setTimeout(() => game.focus({ preventScroll: true }), reduced ? 0 : 480)
  }

  return (
    <section id="lab" className="section lab-section">
      <div className="container">
        <Reveal className="section-head">
          <div>
            <p className="section-index">06. The Lab &amp; Experiments</p>
            <h2 className="section-title">
              Tactile builds &amp; <em>creative playground.</em>
            </h2>
          </div>
          <div className="section-head-side">
            <button
              type="button"
              className="btn btn-primary btn-small lab-game-jump-btn"
              onClick={jumpToGame}
            >
              <SparkleIcon />
              <span>Play Ember Sync</span>
            </button>
          </div>
        </Reveal>

        <EmberGame />

        {/* 2-Column Lab Grid: Left = SUBDECK featured build, Right = Interactive Vibes & Workflow */}
        <div className="lab-grid">
          {/* Featured Web Build Card: SUBDECK */}
          <div className="lab-card lab-card--subdeck">
            <div className="lab-card-top">
              <div className="lab-pill-badge">
                <span className="live-dot" />
                <span>Featured Interactive Build</span>
              </div>
              <span className="lab-year">2026</span>
            </div>

            <div className="subdeck-preview">
              <div className="subdeck-mockup-bar">
                <div className="subdeck-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="subdeck-url-pill">subdeck-tau.vercel.app</span>
              </div>
              <div className="subdeck-screen">
                <img
                  src="/SUBDECK.png"
                  alt="SUBDECK browser groovebox cover art"
                  width="1280"
                  height="800"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="lab-card-content">
              <div className="lab-card-title-group">
                <h3 className="lab-card-title">SUBDECK</h3>
                <span className="lab-tag">Web Audio / Vanilla JS</span>
              </div>
              <p className="lab-card-text">
                A browser-based 8-voice groovebox and live loop station with 16-bit stereo .WAV recording.
                Sequence voices, layer loops, and capture takes directly in the browser.
              </p>

              <div className="lab-subdeck-links">
                <a
                  href={site.subdeckUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-small"
                >
                  Launch App
                  <ExternalIcon />
                </a>
                <a
                  href={site.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost btn-small"
                >
                  GitHub
                  <ExternalIcon />
                </a>
                <Link
                  to="/work/subdeck"
                  className="btn btn-ghost btn-small"
                >
                  Read Build Notes
                  <ArrowUpRight />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Vibe Matrix & Craft Metrics */}
          <div className="lab-side-col">
            <div className="lab-card lab-card--vibes">
              <h3 className="lab-card-subheading">Interactive Vibe Matrix</h3>
              <p className="lab-card-hint">
                Click any discipline tag to highlight the craft philosophy:
              </p>
              <div className="vibe-tags-grid">
                {vibeTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    className={`vibe-tag-btn ${activeVibe === tag ? 'is-active' : ''}`}
                    onClick={() => setActiveVibe(activeVibe === tag ? null : tag)}
                  >
                    {tag}
                  </button>
                ))}
              </div>

              {activeVibe && (
                <div className="vibe-tag-detail">
                  <span className="vibe-tag-detail-title">Focus: {activeVibe}</span>
                  <p className="vibe-tag-detail-copy">
                    Every piece in this category is crafted with strict hierarchy, disciplined color gamuts, and zero corporate agency jargon.
                  </p>
                </div>
              )}
            </div>

            <div className="lab-card lab-card--metrics">
              <h3 className="lab-card-subheading">Workflow &amp; Standards</h3>
              <div className="metrics-grid">
                <div className="metric-box">
                  <span className="metric-num">UBIT</span>
                  <span className="metric-label">University of Karachi • BS AI</span>
                </div>
                <div className="metric-box">
                  <span className="metric-num">100%</span>
                  <span className="metric-label">Manual Typography &amp; Layout Pass</span>
                </div>
                <div className="metric-box">
                  <span className="metric-num">10+</span>
                  <span className="metric-label">Curated Posters &amp; Web Systems</span>
                </div>
                <div className="metric-box">
                  <span className="metric-num">0</span>
                  <span className="metric-label">Buzzwords or Fluff</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
