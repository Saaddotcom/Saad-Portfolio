import { facts, site } from '../data/site'
import Reveal from './Reveal'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal className="section-head">
          <div>
            <p className="section-index">02 — About</p>
            <h2 className="section-title">
              A designer who <em>builds systems.</em>
            </h2>
          </div>
        </Reveal>

        <div className="about-grid">
          <Reveal as="figure" className="about-figure" delay={80}>
            <img
              src="/portrait.webp"
              alt={`${site.name} in Karachi`}
              width="896"
              height="1200"
              loading="lazy"
            />
            <figcaption>
              <span>Karachi, PK</span>
              <span>Portrait — 2026</span>
            </figcaption>
          </Reveal>

          <Reveal className="about-copy" delay={160}>
            <p className="lead">
              I study artificial intelligence at UBIT, University of Karachi, and spend the
              rest of my time designing posters, character art, and content systems.
            </p>
            <p className="copy">
              My work lives between two disciplines: the logic of AI-powered workflows and the
              instinct of visual storytelling. I use both to take an idea from a rough thought
              to a finished frame without losing what made it interesting in the first place.
            </p>
            <p className="copy">
              Every project in this portfolio was designed by me in Canva — composition, type,
              colour, and pacing. The tools help with production; the decisions are mine.
            </p>

            <blockquote className="about-quote">
              “A strong image isn&apos;t decorated. It&apos;s edited down until only the
              important part is left.”
            </blockquote>

            <dl className="facts">
              {facts.map((fact) => (
                <div className="fact" key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
