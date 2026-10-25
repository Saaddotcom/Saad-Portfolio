import { Link } from 'react-router-dom'
import { socials, site } from '../data/site'
import { ArrowDown, ArrowRight, ArrowUpRight } from './Icons'

export default function Hero() {
  return (
    <section id="hero" className="hero container">
      <div className="hero-meta">
        <p className="eyebrow">
          {site.name} — {site.role}
        </p>
        <p className="eyebrow">{site.location} · 2026</p>
      </div>

      <div className="hero-grid">
        <div>
          <h1 className="hero-title">
            Visual stories, <em>engineered</em> with intent.
          </h1>
          <p className="hero-sub">
            I&apos;m Saad — a first-year artificial intelligence student and designer in
            Karachi. I build smarter creative workflows and make images that are worth
            stopping for.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/work">
              Selected work
              <ArrowUpRight />
            </Link>
            <Link className="btn btn-ghost" to="/#contact">
              Get in touch
              <ArrowRight />
            </Link>
          </div>
        </div>

        <figure className="hero-figure">
          <div className="hero-portrait">
            <img
              src="/portrait.webp"
              alt={`${site.name}, AI student and creative designer based in Karachi`}
              width="896"
              height="1200"
              fetchpriority="high"
            />
          </div>
          <figcaption>
            <span>{site.name}</span>
            <span>Karachi, PK</span>
          </figcaption>
        </figure>
      </div>

      <div className="hero-foot">
        <Link className="hero-scroll" to="/#work">
          Scroll for selected work
          <ArrowDown />
        </Link>
        <div className="hero-foot-links">
          <a className="link-line" href={site.resume} download>
            Resume
          </a>
          {socials.slice(0, 2).map((social) => (
            <a
              key={social.label}
              className="link-line"
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
