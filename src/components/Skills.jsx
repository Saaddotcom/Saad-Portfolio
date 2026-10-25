import { capabilities, skillKeywords, tools } from '../data/site'
import Marquee from './Marquee'
import Reveal from './Reveal'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal className="section-head">
          <div>
            <p className="section-index">04 — Capabilities</p>
            <h2 className="section-title">
              A focused <em>skill set.</em>
            </h2>
          </div>
        </Reveal>

        <Reveal className="skills-marquees" delay={80}>
          <Marquee items={capabilities.map((item) => item.title)} duration={40} />
          <Marquee items={tools} reverse duration={30} />
          <Marquee items={skillKeywords} duration={46} />
        </Reveal>

        <Reveal className="skills-foot" delay={120}>
          <div>
            <p className="eyebrow">Focus</p>
            <p>
              AI-powered workflows and visual storytelling — from first concept to final
              frame, with a bias for restraint.
            </p>
          </div>
          <div>
            <p className="eyebrow">Currently</p>
            <p>
              Deepening Python and machine-learning fundamentals while testing repeatable
              AI-assisted workflows.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
