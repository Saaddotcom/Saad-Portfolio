import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { categories, projects } from '../data/projects'
import { usePageMeta } from '../hooks/usePageMeta'
import Reveal from '../components/Reveal'
import { ArrowUpRight, ExternalIcon } from '../components/Icons'

export default function WorkPage() {
  const [filter, setFilter] = useState('All')

  usePageMeta(
    'Catalog & Visual Archive — Muhammad Saad',
    'Selected dark anime, automotive, interactive web builds, and art direction projects by Muhammad Saad.'
  )

  const filtered = useMemo(
    () => (filter === 'All' ? projects : projects.filter((project) => project.category === filter)),
    [filter]
  )

  return (
    <div className="page">
      <section className="work-head container">
        <div className="work-head-top">
          <div>
            <p className="section-index">Visual Archive &amp; Builds (2025–2026)</p>
            <h1>
              Complete
              <br />
              <em>collection.</em>
            </h1>
          </div>
          <p className="work-count">{projects.length} Works Cataloged</p>
        </div>
        <p className="work-intro">
          Dark anime character studies, high-octane automotive posters, and interactive web tools.
          Each work begins with a strong thesis, refined through generative synthesis and meticulous
          typography and layout passes.
        </p>
      </section>

      <div className="container">
        <div className="filters-bar" role="group" aria-label="Filter projects by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-pill ${filter === category ? 'is-active' : ''}`}
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              <span>{category}</span>
              <span className="filter-pill-count">
                {category === 'All' ? projects.length : projects.filter((p) => p.category === category).length}
              </span>
            </button>
          ))}
        </div>

        <div className="work-grid">
          {filtered.map((project, index) => (
            <Reveal className="work-card" key={project.slug} delay={(index % 3) * 60}>
              <Link to={`/work/${project.slug}`}>
                <div className="work-card-media">
                  <img
                    src={project.image}
                    alt={`${project.title}, ${project.category} by Muhammad Saad`}
                    className={project.imageFit === 'contain' ? 'fit-contain' : undefined}
                    width={project.width}
                    height={project.height}
                    loading="lazy"
                  />
                  {project.badge && (
                    <span className="work-card-badge-tag">{project.badge}</span>
                  )}
                  <span className="work-card-view">
                    {project.liveUrl ? 'Launch / Inspect' : 'Inspect Piece'}
                    {project.liveUrl ? <ExternalIcon /> : <ArrowUpRight />}
                  </span>
                </div>
                <div className="work-card-meta">
                  <div className="work-card-title-row">
                    <h2 className="work-card-title">{project.title}</h2>
                    <span className="work-card-year">{project.year}</span>
                  </div>
                  <div className="work-card-sub-row">
                    <span className="work-card-cat">{project.category}</span>
                    {project.aspectRatio && (
                      <span className="work-card-aspect">{project.aspectRatio}</span>
                    )}
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  )
}
