import { useEffect, useRef } from 'react'
import { timeline } from '../data/projects'
import { initPageAnimations } from '../animations/gsap'
import VisualHeader from '../components/VisualHeader'
import RenaatusImage from '../components/RenaatusImage'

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
        copy="From a railway station in Erode to the Supreme Court Complex in Mauritius — the projects, plants and recognition that brought Renaatus to today."
        image="/images/journey/erode-junction.jpg"
        alt="Erode railway station"
      />
      <section className="journey-gallery" data-reveal>
        <RenaatusImage src="/images/journey/erode-junction.jpg" alt="Erode railway station" />
        <RenaatusImage src="/images/about/record-vishwakarma.jpg" alt="Vishwakarma Award presentation" />
        <RenaatusImage src="/images/portfolio/supreme-court-mauritius.jpg" alt="Supreme Court Complex, Mauritius" />
      </section>
      <section>
        {timeline.map(([year, title, copy], index) => (
          <article key={`${year}-${title}`} data-timeline>
            <p>{String(index + 1).padStart(2, '0')}</p>
            <time>{year}</time>
            <h2>{title}</h2>
            <p>{copy}</p>
          </article>
        ))}
      </section>
    </main>
  )
}
