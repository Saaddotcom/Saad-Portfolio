import { capabilities, tools } from '../data/site'
import Reveal from './Reveal'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal className="section-head">
          <div>
            <p className="section-index">04 / Capabilities</p>
            <h2 className="section-title">
              What I make and <em>what I use</em>
            </h2>
          </div>
        </Reveal>

        <div className="capabilities-grid">
          {capabilities.map((cap, idx) => (
            <Reveal key={cap.title} className="capability-card" delay={idx * 60}>
              <div className="capability-card-top">
                <span className="capability-index">{cap.index}</span>
                <span className="capability-category">{cap.category}</span>
              </div>
              <h3 className="capability-title">{cap.title}</h3>
              <p className="capability-desc">{cap.description}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="skills-tools" delay={80}>
          <p className="eyebrow">Tools</p>
          <ul className="skills-tag-list">
            {tools.map((tool) => (
              <li key={tool} className="skill-tag">{tool}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="skills-foot" delay={120}>
          <div>
            <p className="eyebrow">Visual focus</p>
            <p>
              Dark anime aesthetics, automotive precision, and high-contrast poster type.
              Work starts with rough image tests and ends with a cleaned print or screen asset.
            </p>
          </div>
          <div>
            <p className="eyebrow">Technical foundation</p>
            <p>
              BS Artificial Intelligence at UBIT. I study algorithms, Python, and data structures
              while shipping front-end builds on Vercel.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
