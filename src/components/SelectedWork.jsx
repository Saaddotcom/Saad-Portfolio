import { useState } from 'react'
import { Link } from 'react-router-dom'
import { featuredProjects, projects } from '../data/projects'
import Reveal from './Reveal'
import { ArrowUpRight } from './Icons'

const initialPreview = { project: null, x: 0, y: 0, visible: false }

export default function SelectedWork() {
  const [preview, setPreview] = useState(initialPreview)

  const showPreview = (project, event) => {
    setPreview({ project, x: event.clientX, y: event.clientY, visible: true })
  }

  const movePreview = (event) => {
    setPreview((current) =>
      current.visible
        ? { ...current, x: event.clientX, y: event.clientY }
        : current
    )
  }

  const hidePreview = () => {
    setPreview((current) => ({ ...current, visible: false }))
  }

  return (
    <section id="work" className="section">
      <div className="container">
        <Reveal className="section-head">
          <div>
            <p className="section-index">01 — Selected work</p>
            <h2 className="section-title">
              Work that holds a <em>second look.</em>
            </h2>
          </div>
          <Link className="btn btn-ghost btn-small" to="/work">
            All projects
            <ArrowUpRight />
          </Link>
        </Reveal>

        <div className="work-list" onPointerLeave={hidePreview}>
          {featuredProjects.map((project, index) => (
            <Link
              key={project.slug}
              to={`/work/${project.slug}`}
              className="work-row"
              onPointerEnter={(event) => showPreview(project, event)}
              onPointerMove={movePreview}
            >
              <span className="work-row-index">{String(index + 1).padStart(2, '0')}</span>
              <span className="work-row-media">
                <img
                  src={project.image}
                  alt=""
                  width={project.width}
                  height={project.height}
                  loading="lazy"
                />
              </span>
              <span className="work-row-title">{project.title}</span>
              <span className="work-row-cat">{project.category}</span>
              <span className="work-row-year">{project.year}</span>
              <span className="work-row-arrow" aria-hidden="true">
                <ArrowUpRight />
              </span>
            </Link>
          ))}
        </div>

        <div className="work-list-foot">
          <Link className="btn btn-ghost btn-small" to="/work">
            View all {projects.length} projects
            <ArrowUpRight />
          </Link>
        </div>
      </div>

      {preview.project && (
        <div
          className={`work-preview ${preview.visible ? 'is-active' : ''}`}
          style={{ left: preview.x, top: preview.y }}
          aria-hidden="true"
        >
          <img src={preview.project.image} alt="" />
        </div>
      )}
    </section>
  )
}
