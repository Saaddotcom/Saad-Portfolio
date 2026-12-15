import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  getAdjacentProjects,
  getProject,
  projects
} from '../data/projects'
import { usePageMeta } from '../hooks/usePageMeta'
import Reveal from '../components/Reveal'
import ColorSwatches from '../components/ColorSwatches'
import LightboxModal from '../components/LightboxModal'
import { ArrowLeft, ArrowUpRight, ExternalIcon, ZoomInIcon } from '../components/Icons'
import NotFound from './NotFound'

export default function ProjectPage() {
  const { slug } = useParams()
  const project = getProject(slug)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  usePageMeta(
    project ? `${project.title} — Muhammad Saad` : 'Project Not Found — Muhammad Saad',
    project?.summary
  )

  if (!project) return <NotFound />

  const { previous, next } = getAdjacentProjects(slug)
  const index = projects.findIndex((item) => item.slug === slug) + 1

  return (
    <article className="page project-page">
      <div className="container">
        {/* Navigation Bar */}
        <div className="project-top">
          <Link className="back-link" to="/work">
            <ArrowLeft />
            <span>All Catalog ({projects.length})</span>
          </Link>
          <div className="project-top-right">
            <span className="project-index">
              {String(index).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* Header Block */}
        <header className="project-head">
          <div className="project-head-main">
            <div className="project-badges-row">
              <span className="project-category-badge">{project.category}</span>
              {project.badge && <span className="project-spec-badge">{project.badge}</span>}
              <span className="project-year-badge">{project.year}</span>
            </div>
            <h1 className="project-title">{project.title}</h1>
            <p className="project-tagline">{project.summary}</p>
          </div>

          <div className="project-head-meta">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-small"
              >
                Launch Live App
                <ExternalIcon />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-small"
              >
                View Repository
                <ExternalIcon />
              </a>
            )}
          </div>
        </header>

        {/* Artwork Showcase & Lightbox Trigger */}
        <Reveal className="project-cover-wrap">
          <div
            className="project-cover"
            onClick={() => setLightboxOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setLightboxOpen(true)
              }
            }}
            aria-label="Click to inspect high-resolution artwork"
          >
            <img
              src={project.image}
              alt={`${project.title}, ${project.category} by Muhammad Saad`}
              width={project.width}
              height={project.height}
            />
            <div className="project-cover-hover-cue">
              <ZoomInIcon />
              <span>Click to inspect full resolution</span>
            </div>
          </div>
        </Reveal>

        {/* Color Palette Swatches */}
        <Reveal delay={60}>
          <ColorSwatches swatches={project.swatches} />
        </Reveal>

        {/* Overview & Facts Grid */}
        <div className="project-body">
          <Reveal className="project-overview-block">
            <h2 className="project-section-heading">Overview &amp; Concept</h2>
            <p className="project-overview">{project.overview}</p>
          </Reveal>

          <Reveal delay={80} className="project-facts-block">
            <h2 className="project-section-heading">Specifications</h2>
            <dl className="project-facts">
              <div className="project-fact">
                <dt>Role</dt>
                <dd>{project.role}</dd>
              </div>
              <div className="project-fact">
                <dt>Aspect Ratio</dt>
                <dd>{project.aspectRatio || 'Custom'}</dd>
              </div>
              <div className="project-fact">
                <dt>Tools &amp; Tech</dt>
                <dd>{project.tools.join(', ')}</dd>
              </div>
              <div className="project-fact">
                <dt>Deliverables</dt>
                <dd>{project.deliverables.join(', ')}</dd>
              </div>
            </dl>
          </Reveal>
        </div>

        {/* Approach Section */}
        {project.approach && project.approach.length > 0 && (
          <section className="project-approach">
            <Reveal>
              <h2 className="project-section-heading">Design Execution &amp; Approach</h2>
              <ol className="approach-list">
                {project.approach.map((step, stepIndex) => (
                  <li key={step} className="approach-item">
                    <span className="approach-num">{String(stepIndex + 1).padStart(2, '0')}</span>
                    <p className="approach-text">{step}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </section>
        )}

        {/* Outcome Section */}
        {project.outcome && (
          <section className="project-outcome">
            <Reveal>
              <h2 className="project-section-heading">Result</h2>
              <blockquote className="outcome-quote">{project.outcome}</blockquote>
            </Reveal>
          </section>
        )}

        {/* Adjacent Navigation */}
        <nav className="project-nav" aria-label="Project navigation">
          {previous ? (
            <Link to={`/work/${previous.slug}`} className="project-nav-item project-nav-item--prev">
              <span className="project-nav-cue">← Previous Piece</span>
              <span className="project-nav-title">{previous.title}</span>
              <span className="project-nav-cat">{previous.category}</span>
            </Link>
          ) : (
            <div />
          )}

          {next ? (
            <Link to={`/work/${next.slug}`} className="project-nav-item project-nav-item--next">
              <span className="project-nav-cue">Next Piece →</span>
              <span className="project-nav-title">{next.title}</span>
              <span className="project-nav-cat">{next.category}</span>
            </Link>
          ) : (
            <div />
          )}
        </nav>

        <div className="project-back-foot">
          <Link className="btn btn-ghost btn-small" to="/work">
            <ArrowLeft />
            Back to All Works
          </Link>
        </div>
      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        imageSrc={project.image}
        title={project.title}
        subtitle={`${project.category} • ${project.year}`}
      />
    </article>
  )
}
