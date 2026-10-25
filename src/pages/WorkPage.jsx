import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { categories, projects } from '../data/projects'
import { usePageMeta } from '../hooks/usePageMeta'
import Reveal from '../components/Reveal'
import { ArrowUpRight } from '../components/Icons'

export default function WorkPage() {
  const [filter, setFilter] = useState('All')

  usePageMeta(
    'Work — Muhammad Saad',
    'Selected poster, character, automotive, and art direction projects by Muhammad Saad.'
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
            <p className="section-index">Work — 2025/26</p>
            <h1>
              Selected
              <br />
              <em>projects.</em>
            </h1>
          </div>
          <p className="work-count">{projects.length} projects</p>
        </div>
        <p className="work-intro">
          A collection of self-initiated poster, character, and automotive work designed in
          Canva. Each piece is built around a single idea — then edited until only that idea
          remains.
        </p>
      </section>

      <div className="container">
        <div className="filters" role="group" aria-label="Filter projects by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-btn ${filter === category ? 'is-active' : ''}`}
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              {category}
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
                    alt={`${project.title} — ${project.category} poster by Muhammad Saad`}
                    width={project.width}
                    height={project.height}
                    loading="lazy"
                  />
                  <span className="work-card-view">
                    View project
                    <ArrowUpRight />
                  </span>
                </div>
                <div className="work-card-meta">
                  <h2 className="work-card-title">{project.title}</h2>
                  <p className="work-card-cat">
                    {project.category}
                    <br />
                    {project.year}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  )
}
