import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { ArrowUpRight, ExternalIcon, ShuffleIcon } from './Icons'

// Curate 5 diverse standout pieces for the deck
const DECK_SLUGS = ['subdeck', 'ryomen-sukuna', 'supra', 'ascension', 'toji']
const deckItems = DECK_SLUGS.map((slug) => projects.find((p) => p.slug === slug)).filter(Boolean)

export default function DeckStack() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const [isHovered, setIsHovered] = useState(false)
  const deckRef = useRef(null)

  const activeProject = deckItems[activeIndex]

  const nextCard = () => {
    setActiveIndex((prev) => (prev + 1) % deckItems.length)
    setTilt({ rx: 0, ry: 0 })
  }

  const prevCard = () => {
    setActiveIndex((prev) => (prev - 1 + deckItems.length) % deckItems.length)
    setTilt({ rx: 0, ry: 0 })
  }

  const shuffleCard = () => {
    let next = activeIndex
    while (next === activeIndex && deckItems.length > 1) {
      next = Math.floor(Math.random() * deckItems.length)
    }
    setActiveIndex(next)
    setTilt({ rx: 0, ry: 0 })
  }

  const handlePointerMove = (e) => {
    if (!deckRef.current) return
    const rect = deckRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    // Limit tilt angles for subtle tactile feel
    const rx = -(y / (rect.height / 2)) * 7
    const ry = (x / (rect.width / 2)) * 7
    setTilt({ rx, ry })
  }

  const handlePointerLeave = () => {
    setIsHovered(false)
    setTilt({ rx: 0, ry: 0 })
  }

  // Keyboard navigation when deck is focused
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault()
      nextCard()
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault()
      prevCard()
    } else if (e.key === ' ') {
      e.preventDefault()
      shuffleCard()
    }
  }

  return (
    <div
      className="deck-wrapper"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-label="Interactive portfolio card stack. Use arrow keys to cycle cards."
    >
      <div className="deck-header">
        <div className="deck-tag-group">
          <span className="deck-badge">Interactive Stack</span>
          <span className="deck-count">
            {String(activeIndex + 1).padStart(2, '0')} / {String(deckItems.length).padStart(2, '0')}
          </span>
        </div>
        <button
          type="button"
          className="deck-shuffle-btn"
          onClick={shuffleCard}
          title="Shuffle featured work"
          aria-label="Shuffle featured work"
        >
          <ShuffleIcon />
          <span>Shuffle</span>
        </button>
      </div>

      <div
        ref={deckRef}
        className="deck-stage"
        onPointerEnter={() => setIsHovered(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={nextCard}
      >
        {deckItems.map((project, i) => {
          // Calculate relative position in stack
          const offset = (i - activeIndex + deckItems.length) % deckItems.length
          const isTop = offset === 0
          const isSecond = offset === 1
          const isThird = offset === 2

          // Only render top 3 cards in DOM for performance
          if (offset > 2) return null

          const transformStyle = isTop
            ? {
                transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(0)`,
                transition: isHovered ? 'transform 0.08s ease-out' : 'transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)',
                zIndex: 30
              }
            : isSecond
              ? {
                  transform: 'perspective(1000px) translateY(14px) scale(0.95) rotate(-2deg)',
                  zIndex: 20,
                  opacity: 0.85
                }
              : {
                  transform: 'perspective(1000px) translateY(26px) scale(0.9) rotate(2.5deg)',
                  zIndex: 10,
                  opacity: 0.55
                }

          return (
            <div
              key={project.slug}
              className={`deck-card ${isTop ? 'deck-card--active' : 'deck-card--behind'}${project.imageFit === 'contain' ? ' deck-card--contain' : ''}`}
              style={transformStyle}
            >
              <div className="deck-card-media">
                <img
                  src={project.image}
                  alt={project.title}
                  className={project.imageFit === 'contain' ? 'fit-contain' : undefined}
                  width={project.width}
                  height={project.height}
                  loading={isTop ? 'eager' : 'lazy'}
                />
                <div className="deck-card-gradient" />
              </div>

              <div className="deck-card-body">
                <div className="deck-card-meta">
                  <span className="deck-category">{project.category}</span>
                  <span className="deck-badge-chip">{project.badge || project.year}</span>
                </div>
                <h3 className="deck-card-title">{project.title}</h3>
                <p className="deck-card-desc">{project.summary}</p>
              </div>

              {isTop && (
                <div className="deck-card-cue" aria-hidden="true">
                  <span>Click card to cycle</span>
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="deck-controls">
        <div className="deck-dots">
          {deckItems.map((project, idx) => (
            <button
              key={project.slug}
              type="button"
              className={`deck-dot ${idx === activeIndex ? 'is-active' : ''}`}
              onClick={(e) => {
                e.stopPropagation()
                setActiveIndex(idx)
              }}
              aria-label={`Go to ${project.title}`}
            />
          ))}
        </div>

        <div className="deck-actions">
          {activeProject.liveUrl && (
            <a
              href={activeProject.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="deck-btn deck-btn--live"
              onClick={(e) => e.stopPropagation()}
            >
              Live App
              <ExternalIcon />
            </a>
          )}
          <Link
            to={`/work/${activeProject.slug}`}
            className="deck-btn deck-btn--primary"
            onClick={(e) => e.stopPropagation()}
          >
            Inspect Piece
            <ArrowUpRight />
          </Link>
        </div>
      </div>
    </div>
  )
}
