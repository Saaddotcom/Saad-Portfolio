import { timeline } from '../data/site'
import Reveal from './Reveal'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <Reveal className="section-head">
          <div>
            <p className="section-index">03. Background &amp; Path</p>
            <h2 className="section-title">
              Education &amp; <em>independent practice.</em>
            </h2>
          </div>
          <p className="eyebrow">2025 to Present</p>
        </Reveal>

        <div className="timeline">
          {timeline.map((item, index) => (
            <Reveal className="timeline-row" key={item.title} delay={index * 70}>
              <span className="timeline-period">{item.period}</span>
              <div>
                <h3 className="timeline-title">{item.title}</h3>
                <p className="timeline-place">{item.place}</p>
              </div>
              <p className="timeline-desc">{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
