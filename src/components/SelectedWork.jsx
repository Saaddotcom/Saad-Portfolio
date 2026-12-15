import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { ArrowUpRight } from './Icons'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

const topProjects = ['perspective', 'lost-embrace', 'toji']

export default function SelectedWork() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const ctaRef = useRef(null)
  const slidesRef = useRef([])

  useGSAP(
    () => {
      const media = gsap.matchMedia()

      media.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
        const section = sectionRef.current
        const track = trackRef.current
        const ctaSlide = ctaRef.current
        const slides = slidesRef.current.filter(Boolean)

        if (!section || !track || !slides.length) return

        const travel = () => Math.max(0, track.scrollWidth - window.innerWidth)

        // Derive each layer's offset from its real rendered position instead of
        // from ScrollTrigger progress. This stays correct on refresh, resize,
        // and if more than one trigger updates the same frame.
        const apply = () => {
          const vw = window.innerWidth || 1
          const viewCenter = vw / 2

          slides.forEach((slide) => {
            const rect = slide.getBoundingClientRect()
            const relative = (rect.left + rect.width / 2 - viewCenter) / vw
            const title = slide.querySelector('.sw-title-back')
            const art = slide.querySelector('.sw-art')

            if (title) gsap.set(title, { xPercent: relative * 7 })
            if (art) {
              gsap.set(art, {
                xPercent: relative * -3,
                rotation: relative * -0.5
              })
            }
          })

          if (ctaSlide) {
            const ctaWrap = ctaSlide.querySelector('.sw-cta-wrap')
            const rect = ctaSlide.getBoundingClientRect()
            const relative = (rect.left + rect.width / 2 - viewCenter) / vw
            const proximity = Math.max(0, Math.min(1, 1 - Math.abs(relative)))
            if (ctaWrap) {
              gsap.set(ctaWrap, {
                opacity: proximity,
                scale: 0.85 + 0.15 * proximity,
                y: (1 - proximity) * 40
              })
            }
          }
        }

        let frame = requestAnimationFrame(apply)

        const pinTween = gsap.to(track, {
          x: () => -travel(),
          ease: 'none',
          onUpdate: apply,
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${travel()}`,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            scrub: 1,
            invalidateOnRefresh: true,
            onRefresh: () => {
              cancelAnimationFrame(frame)
              frame = requestAnimationFrame(apply)
            }
          }
        })

        return () => {
          cancelAnimationFrame(frame)
          pinTween.scrollTrigger?.kill()
          pinTween.kill()
          gsap.killTweensOf(track)
          gsap.set(track, { clearProps: 'transform' })
          slides.forEach((slide) => {
            const title = slide.querySelector('.sw-title-back')
            const art = slide.querySelector('.sw-art')
            if (title) gsap.set(title, { clearProps: 'transform' })
            if (art) gsap.set(art, { clearProps: 'transform' })
          })
          if (ctaSlide) {
            const ctaWrap = ctaSlide.querySelector('.sw-cta-wrap')
            if (ctaWrap) gsap.set(ctaWrap, { clearProps: 'opacity,transform' })
          }
        }
      })

      media.add('(max-width: 900px), (prefers-reduced-motion: reduce)', () => {
        if (trackRef.current) {
          gsap.killTweensOf(trackRef.current)
          gsap.set(trackRef.current, { clearProps: 'transform' })
        }
        if (ctaRef.current) {
          const ctaWrap = ctaRef.current.querySelector('.sw-cta-wrap')
          if (ctaWrap) gsap.set(ctaWrap, { clearProps: 'opacity,transform' })
        }
        slidesRef.current.forEach((slide) => {
          if (!slide) return
          const title = slide.querySelector('.sw-title-back')
          const art = slide.querySelector('.sw-art')
          if (title) gsap.set(title, { clearProps: 'transform' })
          if (art) gsap.set(art, { clearProps: 'transform' })
        })
      })

      return () => media.revert()
    },
    { scope: sectionRef }
  )

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    let cancelled = false

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) refresh()
      })
    }

    window.addEventListener('intro:done', refresh)
    window.addEventListener('load', refresh)

    return () => {
      cancelled = true
      window.removeEventListener('intro:done', refresh)
      window.removeEventListener('load', refresh)
    }
  }, [])

  const filteredProjects = topProjects
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter(Boolean)

  return (
    <section id="work" className="selected-work-section">
      <div className="container">
        <div className="section-head sw-head">
          <div>
            <p className="section-index">02. Selected Works</p>
            <h2 className="section-title">
              Visuals that hold a <em>second look.</em>
            </h2>
          </div>
          <div className="section-head-side">
            <Link className="btn btn-ghost btn-small" to="/work">
              Full Gallery ({projects.length})
              <ArrowUpRight />
            </Link>
          </div>
        </div>
      </div>

      <div className="sw-pin" ref={sectionRef}>
        <div className="sw-viewport">
          <div className="sw-track" ref={trackRef}>
            {filteredProjects.map((project, index) => {
              const ratio = project.width / project.height
              const isWide = ratio > 1.4

              return (
                <div
                  className="sw-slide"
                  key={project.slug}
                  ref={(el) => { slidesRef.current[index] = el }}
                >
                  <div className="sw-stage">
                    <h3 className="sw-title-back">{project.title}</h3>

                    <Link
                      className="sw-art-link"
                      to={`/work/${project.slug}`}
                      aria-label={`View ${project.title} project`}
                    >
                      <figure
                        className={`sw-art ${isWide ? 'sw-art--wide' : ''}`}
                        style={{ '--sw-ratio': `${project.width} / ${project.height}` }}
                      >
                        <img
                          src={project.image}
                          alt={`${project.title}, ${project.category} by Muhammad Saad`}
                          width={project.width}
                          height={project.height}
                          loading="eager"
                        />
                        {project.badge && (
                          <span className="sw-art-badge">{project.badge}</span>
                        )}
                      </figure>
                    </Link>

                    <div className="sw-caption">
                      <span>{project.category}</span>
                      <span className="sw-caption-dot" aria-hidden="true" />
                      <span>{project.year}</span>
                    </div>
                  </div>
                </div>
              )
            })}

            <div className="sw-slide sw-slide--cta" ref={ctaRef}>
              <div className="sw-cta-wrap">
                <p className="sw-cta-eyebrow">Selected Works 01 &mdash; 03</p>
                <h3 className="sw-cta-title">See the full archive.</h3>
                <Link className="m3-btn" to="/work">
                  View All Work
                  <ArrowUpRight />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}