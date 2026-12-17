import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { categories, projects } from '../data/projects'
import { usePageMeta } from '../hooks/usePageMeta'
import CircularCarousel from '../components/CircularCarousel'

export default function WorkPage() {
  const [filter, setFilter] = useState('All')
  const navigate = useNavigate()

  usePageMeta(
    'Work — Muhammad Saad',
    'Dark anime posters, automotive studies, interactive web builds, and art direction by Muhammad Saad.'
  )

  const filtered = useMemo(
    () => (filter === 'All' ? projects : projects.filter((project) => project.category === filter)),
    [filter]
  )

  const carouselItems = useMemo(
    () =>
      filtered.map((project) => ({
        slug: project.slug,
        src: project.image,
        alt: `${project.title}, ${project.category} by Muhammad Saad`,
        title: project.title,
        subtitle: `${project.category} — ${project.year}`,
        aspectRatio: project.width > 0 && project.height > 0 ? project.width / project.height : 0.8
      })),
    [filtered]
  )

  return (
    <div className="page">
      <section className="work-head container">
        <div className="work-head-top">
          <div>
            <p className="section-index">Visual archive &amp; builds (2025–2026)</p>
            <h1>
              Complete
              <br />
              <em>collection</em>
            </h1>
          </div>
          <p className="work-count">{projects.length} works in archive</p>
        </div>
        <p className="work-intro">
          Dark anime character studies, automotive posters, and interactive web tools.
          Each piece starts with a rough idea and goes through image tests, layout, type, and color passes.
        </p>
      </section>

      <div className="container">
        <div className="filters-bar" role="group" aria-label="Filter projects by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-pill ${filter === category ? 'is-active' : ''}`}
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              <span>{category}</span>
              <span className="filter-pill-count">
                {category === 'All' ? projects.length : projects.filter((p) => p.category === category).length}
              </span>
            </button>
          ))}
        </div>

        <div className="work-circle-gallery">
          <CircularCarousel
            key={filter}
            items={carouselItems}
            preset="cylinder"
            intro="rise"
            cardWidth={380}
            maxCardHeight={280}
            aspectRatio={0.8}
            gap={48}
            cornerRadius={14}
            speed={10}
            autoplay={carouselItems.length > 1 ? 'drift' : 'off'}
            draggable
            snap
            captions
            fadeColor="var(--paper)"
            ariaLabel={`${filter === 'All' ? 'All works' : filter} gallery`}
            onItemClick={(item) => {
              if (item?.slug) navigate(`/work/${item.slug}`)
            }}
          />
        </div>
      </div>
    </div>
  )
}
