import { Link, useParams } from 'react-router-dom'
import {
  getAdjacentProjects,
  getProject,
  projects
} from '../data/projects'
import { usePageMeta } from '../hooks/usePageMeta'
import Reveal from '../components/Reveal'
import { ArrowLeft, ArrowUpRight } from '../components/Icons'
import NotFound from './NotFound'

export default function ProjectPage() {
  const { slug } = useParams()
  const project = getProject(slug)

  usePageMeta(
    project ? `${project.title} — Muhammad Saad` : 'Project not found — Muhammad Saad',
    project?.summary
  )

  if (!project) return <NotFound />

  const { previous, next } = getAdjacentProjects(slug)
  const index = projects.findIndex((item) => item.slug === slug) + 1

  return (
    <article className="page project-page">
      <div className="container">
        <div className="project-top">
          <Link className="back-link" to="/work">
            <ArrowLeft />
            All work
          </Link>
          <span className="project-index">
            {String(index).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          </span>
        </div>

        <header className="project-head">
          <div>
            <h1 className="project-title">{project.title}</h1>
            <p className="project-tagline">{project.summary}</p>
          </div>
          <div className="project-head-meta">
            <span>{project.category}</span>
            <span>{project.year}</span>
            <span>Designed in Canva</span>
          </div>
        </header>

        <Reveal className="project-cover">
          <img
            src={project.image}
            alt={`${project.title} — ${project.category} poster by Muhammad Saad`}
            width={project.width}
            height={project.height}
          />
        </Reveal>

        <div className="project-body">
          <Reveal>
            <h2>Overview</h2>
            <p className="project-overview">{project.overview}</p>
          </Reveal>

          <Reveal delay={80}>
            <dl className="project-facts">
              <div className="project-fact">
                <dt>Role</dt>
                <dd>{project.role}</dd>
              </div>
              <div className="project-fact">
                <dt>Tools</dt>
                <dd>{project.tools.join(', ')}</dd>
              </div>
              <div className="project-fact">
                <dt>Deliverables</dt>
                <dd>{project.deliverables.join(', ')}</dd>
              </div>
              <div className="project-fact">
                <dt>Year</dt>
                <dd>{project.year}</dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <section className="project-approach">
          <Reveal>
            <h2>Approach</h2>
            <ol>
              {project.approach.map((step, stepIndex) => (
                <li key={step}>
                  <span>{String(stepIndex + 1).padStart(2, '0')}</span>
                  {step}
                </li>
              ))}
            </ol>
          </Reveal>
        </section>

        <section className="project-outcome">
          <Reveal>
            <h2>Outcome</h2>
            <blockquote>{project.outcome}</blockquote>
          </Reveal>
        </section>

        <nav className="project-nav" aria-label="Project navigation">
          {previous ? (
            <Link to={`/work/${previous.slug}`}>
              <span className="eyebrow">Previous project</span>
              <span className="project-nav-title">{previous.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link to={`/work/${next.slug}`}>
              <span className="eyebrow">Next project</span>
              <span className="project-nav-title">{next.title}</span>
            </Link>
          ) : (
            <span />
          )}
        </nav>

        <div className="work-list-foot">
          <Link className="btn btn-ghost btn-small" to="/work">
            Back to all work
            <ArrowUpRight />
          </Link>
        </div>
      </div>
    </article>
  )
}
