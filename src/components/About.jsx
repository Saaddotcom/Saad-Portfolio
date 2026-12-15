import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { site } from '../data/site'
import { ArrowUpRight } from './Icons'
import TechText from './TechText'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

const beats = [
  {
    id: 'visual',
    className: 'about-h-beat about-h-beat--ember',
    label: '02. Visual Tension',
    title: (
      <>
        Poster craft.
        <br />
        <em>Dark anime &amp; automotive.</em>
      </>
    ),
    line: 'Silhouette, lighting vectors, and uncompromising type.',
    tags: ['Sukuna Studies', 'Porsche 911', 'Editorial Grids']
  },
  {
    id: 'builds',
    className: 'about-h-beat',
    label: '03. Tactile Builds',
    title: (
      <>
        Browser instruments.
        <br />
        <em>SUBDECK.</em>
      </>
    ),
    line: '8-voice groovebox. Live loop station. 16-bit stereo WAV.',
    tags: ['Web Audio API', 'Vanilla JS', 'Interactive Web'],
    link: { label: 'View SUBDECK', href: site.subdeckUrl }
  },
  {
    id: 'available',
    className: 'about-h-beat about-h-beat--ember',
    label: '04. Available',
    title: (
      <>
        Open for
        <br />
        <em>commissions.</em>
      </>
    ),
    line: 'Freelance, internships, and collaborations.',
    tags: ['Freelance', 'Internships', 'Collabs'],
    link: { label: 'Download Resume', href: site.resume, download: true }
  }
]

export default function About() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const photoRef = useRef(null)
  const [introStep, setIntroStep] = useState(0)

  useGSAP(
    () => {
      const media = gsap.matchMedia()

      media.add('(min-width: 641px) and (prefers-reduced-motion: no-preference)', () => {
        const section = sectionRef.current
        const track = trackRef.current
        const photo = photoRef.current
        if (!section || !track) return

        const travel = () => Math.max(0, track.scrollWidth - window.innerWidth)

        const tween = gsap.to(track, {
          x: () => -travel(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${travel()}`,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            scrub: 1,
            invalidateOnRefresh: true
          }
        })

        const introPanels = Array.from(track.querySelectorAll('.about-h-intro-panel'))

        const introTriggers = introPanels.map((panel, index) =>
          ScrollTrigger.create({
            trigger: panel,
            containerAnimation: tween,
            start: 'left 50%',
            end: 'right 50%',
            onToggle: (self) => {
              if (self.isActive) setIntroStep(index + 1)
            },
            onRefresh: (self) => {
              if (self.isActive) setIntroStep(index + 1)
            }
          })
        )

        if (photo) {
          gsap.fromTo(
            photo,
            { xPercent: -2, yPercent: -3, rotation: -1.25, scale: 0.985 },
            {
              xPercent: 2,
              yPercent: 3,
              rotation: 1.25,
              scale: 1.015,
              ease: 'none',
              transformOrigin: '50% 55%',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
                invalidateOnRefresh: true
              }
            }
          )
        }

        track.querySelectorAll('.about-h-shape').forEach((shape, i) => {
          const direction = i % 2 === 0 ? 1 : -1
          gsap.fromTo(
            shape,
            { xPercent: direction * 8, rotation: direction * -10 },
            {
              xPercent: direction * -8,
              rotation: direction * 10,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.2,
                invalidateOnRefresh: true
              }
            }
          )
        })

        return () => {
          introTriggers.forEach((trigger) => trigger.kill())
          tween.scrollTrigger?.kill()
          tween.kill()
          gsap.killTweensOf(track)
          gsap.set(track, { clearProps: 'transform' })
        }
      })

      media.add('(max-width: 640px), (prefers-reduced-motion: reduce)', () => {
        setIntroStep(0)
        if (trackRef.current) gsap.set(trackRef.current, { x: 0 })
        if (photoRef.current) {
          gsap.set(photoRef.current, {
            xPercent: 0,
            yPercent: 0,
            rotation: 0,
            scale: 1
          })
        }
        trackRef.current?.querySelectorAll('.about-h-shape').forEach((shape) => {
          gsap.set(shape, { xPercent: 0, rotation: 0 })
        })
      })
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

  return (
    <section id="about" className="about-h-section" ref={sectionRef}>
      <div className="about-h-track" ref={trackRef}>
        <div className="about-h-shape about-h-shape-1" aria-hidden="true" />
        <div className="about-h-shape about-h-shape-2" aria-hidden="true" />
        <div className="about-h-shape about-h-shape-3" aria-hidden="true" />
        <div className="about-h-shape about-h-shape-4" aria-hidden="true" />
        <div className="about-h-shape about-h-shape-5" aria-hidden="true" />

        <div className="about-h-intro">
          <div className="about-h-intro-panel">
            <h2 className="about-h-intro-word">Heya!</h2>
          </div>

          <div className="about-h-intro-panel">
            <h2 className="about-h-intro-word about-h-intro-word--accent">I am</h2>
          </div>

          <div className="about-h-intro-panel about-h-intro-panel--names">
            <div className="about-h-intro-name-stack">
              <div className="about-h-intro-name about-h-intro-name--first">
                <TechText
                  text="Muhammad"
                  fontSize={400}
                  fontWeight={800}
                  letterSpacing={-0.06}
                  color="currentColor"
                  accentColor="currentColor"
                  specks={18}
                  selection
                  labels={false}
                  draggable={false}
                  clickKick={false}
                  sweep
                  intro={introStep === 3 ? 'type' : 'none'}
                  introDuration={1.15}
                  className="about-h-tech-text"
                />
              </div>
              <div className="about-h-intro-name about-h-intro-name--last">
                <TechText
                  text="Saad"
                  fontSize={400}
                  fontWeight={800}
                  letterSpacing={-0.06}
                  color="currentColor"
                  accentColor="currentColor"
                  specks={18}
                  selection
                  labels={false}
                  draggable={false}
                  clickKick={false}
                  sweep
                  intro={introStep === 3 ? 'type' : 'none'}
                  introDuration={1.15}
                  className="about-h-tech-text"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="about-h-panel">
          <div className="about-h-panel-inner">
            <div className="about-h-beat">
              <p className="about-h-beat-label">01. AI Student</p>
              <h2 className="about-h-beat-title">
                At UBIT,
                <br />
                <em>Karachi.</em>
              </h2>
              <p className="about-h-beat-line">
                BS Artificial Intelligence, building visual systems across print and screen.
              </p>
              <div className="about-h-beat-tags">
                <span className="about-h-tag">BS Artificial Intelligence</span>
                <span className="about-h-tag">Visual Systems</span>
                <span className="about-h-tag">2025 &mdash; Present</span>
              </div>
            </div>
          </div>
        </div>

        <div className="about-h-panel about-h-photo-panel-wrapper">
          <div className="about-h-panel-inner">
            <figure className="about-h-photo-panel" ref={photoRef}>
              <div className="about-h-photo-inner">
                <img
                  src="/portrait.webp"
                  alt={`${site.name} in Karachi`}
                  width="896"
                  height="1200"
                  loading="lazy"
                />
              </div>
              <figcaption className="about-h-photo-caption">
                <span>{site.name}</span>
                <span>Karachi, PK &bull; 2026</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {beats.map((beat) => (
          <div className="about-h-panel" key={beat.id}>
            <div className="about-h-panel-inner">
              <div className={beat.className}>
                <p className="about-h-beat-label">{beat.label}</p>
                <h2 className="about-h-beat-title">{beat.title}</h2>
                <p className="about-h-beat-line">{beat.line}</p>
                <div className="about-h-beat-tags">
                  {beat.tags.map((tag) => (
                    <span className="about-h-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                {beat.link && (
                  <a
                    href={beat.link.href}
                    className="btn btn-ghost btn-small about-h-link"
                    target={beat.link.download ? undefined : '_blank'}
                    rel={beat.link.download ? undefined : 'noopener noreferrer'}
                    download={beat.link.download || undefined}
                  >
                    {beat.link.label}
                    <ArrowUpRight />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}