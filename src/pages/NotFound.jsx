import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import { ArrowRight, ArrowUpRight } from '../components/Icons'

export default function NotFound() {
  usePageMeta(
    'Page not found — Muhammad Saad',
    'The page you were looking for does not exist.'
  )

  return (
    <div className="page container not-found">
      <p className="section-index">404</p>
      <h1>
        Lost the <em>frame.</em>
      </h1>
      <p>
        This page doesn&apos;t exist — or it was edited out. Head back to the work and pick up
        the thread.
      </p>
      <div className="hero-actions">
        <Link className="btn btn-primary" to="/">
          Back to home
          <ArrowRight />
        </Link>
        <Link className="btn btn-ghost" to="/work">
          View work
          <ArrowUpRight />
        </Link>
      </div>
    </div>
  )
}
