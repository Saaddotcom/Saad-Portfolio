import { site } from '../data/site'

export default function AvailabilityBadge({ compact = false }) {
  return (
    <div className={`avail-badge ${compact ? 'avail-badge--compact' : ''}`}>
      <span className="avail-pulse" aria-hidden="true">
        <span className="avail-dot" />
        <span className="avail-wave" />
      </span>
      <span className="avail-text">
        {compact ? 'Available' : site.statusTag || 'Open for Projects'}
      </span>
    </div>
  )
}
