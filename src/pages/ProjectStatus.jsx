import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { renaatusImage } from '../data/projects'
import RenaatusImage from '../components/RenaatusImage'
import { initPageAnimations } from '../animations/gsap'
import VisualHeader from '../components/VisualHeader'

export default function ProjectStatus() {
  const ref = useRef(null)
  useEffect(() => {
    const ctx = initPageAnimations(ref.current)
    return () => ctx?.revert()
  }, [])

  return (
    <main ref={ref} className="inner-page status-page">
      <VisualHeader
        eyebrow="Project status"
        title="Delivered, under way and next."
        copy="Every Renaatus project by status, with stage-by-stage construction progress for the developments we are building now."
        image="/images/varam/brochure/gatehouse-dusk.jpg"
        alt="Renaatus Varam construction"
      />
      <section className="status-stats" data-reveal>
        <div><strong data-counter="20" data-suffix="">20</strong><span>Completed projects</span></div>
        <div><strong data-counter="3" data-suffix="">3</strong><span>Ongoing developments</span></div>
        <div><strong data-counter="4" data-suffix="">4</strong><span>Manufacturing plants</span></div>
      </section>
      <section className="status-page__grid">
        <article className="status-card" data-reveal>
          <RenaatusImage src={renaatusImage('/images/varam/brochure/gatehouse-dusk.jpg')} alt="Renaatus Varam under construction" />
          <p>Under construction · 2026</p>
          <h2>Renaatus Varam</h2>
          <p>Kalapatti, Coimbatore · 144 homes</p>
          <p>1 of 4 stages complete · Site update April 2026</p>
          <div className="status-progress" aria-label="Renaatus Varam construction progress">
            <span data-progress style={{ '--progress': '25%' }} />
          </div>
          <ol><li>Foundation — Complete</li><li>Structure — In progress</li><li>Blockwork — In progress</li><li>Finishes — Upcoming</li></ol>
          <Link className="button button--gold" to="/projects/renaatus-varam">Project details</Link>
        </article>
        <article className="status-card" data-reveal>
          <RenaatusImage src="/images/portfolio/irumathi.jpg" alt="Renaatus Irumathi" />
          <p>Under construction</p><h2>Renaatus Irumathi</h2><p>Maldives</p><p>Luxury residential project for local families.</p>
          <Link className="button button--gold" to="/projects/renaatus-irumathi">Project details</Link>
        </article>
        <article className="status-card" data-reveal>
          <RenaatusImage src="/images/portfolio/hulhumale-apartments.jpg" alt="Renaatus Jawahiru" />
          <p>Under construction</p><h2>Renaatus Jawahiru</h2><p>Maldives</p><p>The third Renaatus real estate project in the Maldives.</p>
          <Link className="button button--gold" to="/projects/renaatus-jawahiru">Project details</Link>
        </article>
      </section>
    </main>
  )
}
