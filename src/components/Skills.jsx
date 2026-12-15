import { capabilities, tools, vibeTags } from '../data/site'
import Marquee from './Marquee'
import Reveal from './Reveal'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal className="section-head">
          <div>
            <p className="section-index">04. Capabilities &amp; Stack</p>
            <h2 className="section-title">
              Craft systems &amp; <em>creative toolkit.</em>
            </h2>
          </div>
        </Reveal>

        {/* Structured Capability Cards */}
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

        {/* Kinetic Marquees */}
        <Reveal className="skills-marquees" delay={80}>
          <Marquee items={capabilities.map((item) => item.title)} duration={38} />
          <Marquee items={tools} reverse duration={28} />
          <Marquee items={vibeTags} duration={42} />
        </Reveal>

        <Reveal className="skills-foot" delay={120}>
          <div>
            <p className="eyebrow">Visual Focus</p>
            <p>
              Dark anime aesthetics, automotive precision, and high-contrast poster typography,
              from rough generative prompt to final print-grade vector asset.
            </p>
          </div>
          <div>
            <p className="eyebrow">Technical Foundation</p>
            <p>
              BS Artificial Intelligence at UBIT, studying algorithmic foundations, Python,
              and data structures while deploying front-end builds on Vercel.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
