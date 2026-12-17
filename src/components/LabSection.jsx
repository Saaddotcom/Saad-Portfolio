import { Link } from 'react-router-dom'
import { site } from '../data/site'
import Reveal from './Reveal'
import EmberGame from './EmberGame'
import { ArrowDown, ArrowUpRight, ExternalIcon } from './Icons'

export default function LabSection() {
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
            <p className="section-index">06 / Lab</p>
            <h2 className="section-title">
              <span className="lab-joke">:D</span> a minigame
            </h2>
          </div>
          <div className="section-head-side">
            <button
              type="button"
              className="btn btn-ghost btn-small lab-game-jump-btn"
              onClick={jumpToGame}
            >
              <ArrowDown />
              <span>Play Ember Sync</span>
            </button>
          </div>
        </Reveal>

        <EmberGame />

        <div className="lab-build-head">
          <h3 className="lab-card-subheading lab-groovebox-label">My website groovebox</h3>
          <span className="lab-year">2026</span>
        </div>

        <div className="lab-card lab-card--subdeck">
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
            <div className="lab-card-top">
              <div className="lab-pill-badge">
                <span className="live-dot" />
                <span>Featured build</span>
              </div>
              <span className="lab-tag">Web Audio / Vanilla JS</span>
            </div>

            <div className="lab-card-title-group">
              <h3 className="lab-card-title">SUBDECK</h3>
            </div>
            <p className="lab-card-text">
              A browser-based 8-voice groovebox and live loop station with 16-bit stereo WAV recording.
              Sequence voices, layer loops, and record takes without opening a DAW.
            </p>

            <div className="lab-subdeck-links">
              <a
                href={site.subdeckUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-small"
              >
                Launch app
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
              <Link to="/work/subdeck" className="btn btn-ghost btn-small">
                Build notes
                <ArrowUpRight />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
