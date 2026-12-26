import { useEffect, useRef } from 'react'
import { timeline } from '../data/projects'
import { initPageAnimations } from '../animations/gsap'
import VisualHeader from '../components/VisualHeader'
import RenaatusImage from '../components/RenaatusImage'

const timelineImages = [
  '/images/journey/erode-junction.jpg',
  '/images/portfolio/roads.jpg',
  '/images/portfolio/tnhb-erode.jpg',
  '/images/portfolio/erode-rob.jpg',
  '/images/portfolio/irumathi.jpg',
  '/images/film/factory-line.jpg',
  '/images/portfolio/ithaa-muiy.jpg',
  '/images/portfolio/supreme-court-mauritius.jpg',
  '/images/film/factory-aerial.jpg',
  '/images/varam/brochure/gatehouse-dusk.jpg',
]

export default function Journey() {
  const ref = useRef(null)
  useEffect(() => {
    const ctx = initPageAnimations(ref.current)
    return () => ctx?.revert()
  }, [])

  return (
    <main ref={ref} className="inner-page timeline-page">
      <VisualHeader
        eyebrow="Our journey"
        title="Four generations of building."
        copy="From a railway station in Erode to the Supreme Court Complex in Mauritius — the projects, plants and milestones that brought Renaatus to today."
        image="/images/journey/erode-junction.jpg"
        alt="Erode railway station"
      />
      <section className="journey-layout" data-reveal>
        <div className="journey-layout__copy">
          <p className="eyebrow">The Renaatus story</p>
          <h2>Built across generations.</h2>
          <p>From Erode Railway Station to the Supreme Court Complex in Mauritius, Renaatus has grown through landmark construction, manufacturing and international execution.</p>
        </div>
        <div className="journey-gallery">
          <RenaatusImage src="/images/journey/erode-junction.jpg" alt="Erode railway station" />
          <RenaatusImage src="/images/portfolio/supreme-court-mauritius.jpg" alt="Supreme Court Complex, Mauritius" />
        </div>
      </section>
      <section className="timeline-page__section">
        <span className="timeline-page__line" data-timeline-line />
        {timeline.map(([year, title, copy], index) => (
          <article key={`${year}-${title}`} data-timeline>
            <p>{String(index + 1).padStart(2, '0')}</p>
            <time>{year}</time>
            <h2>{title}</h2>
            <p>{copy}</p>
            <RenaatusImage
              className="timeline-page__image"
              src={timelineImages[index]}
              alt={`${title} milestone`}
            />
          </article>
        ))}
      </section>
    </main>
  )
}
