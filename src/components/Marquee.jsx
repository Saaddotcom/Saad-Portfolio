import { Fragment } from 'react'

export default function Marquee({ items, reverse = false, duration = 38 }) {
  return (
    <div className="marquee" style={{ '--marquee-duration': `${duration}s` }}>
      <div className={`marquee-track ${reverse ? 'is-reverse' : ''}`}>
        {[0, 1].map((copy) => (
          <div
            className="marquee-group"
            key={copy}
            aria-hidden={copy === 1 ? 'true' : undefined}
          >
            {items.map((item) => (
              <Fragment key={`${copy}-${item}`}>
                <span className="skill-tag">{item}</span>
                <span className="marquee-sep" aria-hidden="true" />
              </Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
