import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { renaatusImage } from '../data/projects'
import RenaatusImage from '../components/RenaatusImage'
import { initPageAnimations } from '../animations/gsap'
import VisualHeader from '../components/VisualHeader'

export default function Manufacturing() {
  const ref = useRef(null)
  useEffect(() => {
    const ctx = initPageAnimations(ref.current)
    return () => ctx?.revert()
  }, [])

  return (
    <main ref={ref} className="inner-page">
      <VisualHeader
        eyebrow="House of Renacon"
        title="We make what we build with."
        copy="Renacon began making AAC blocks in 2012 — among the earliest in India — and every Renaatus home is built with them."
        image="/images/film/factory-aerial.jpg"
        alt="Renacon manufacturing facility"
      />
      <section className="inner-page__feature">
        <p>Renacon AAC</p>
        <h2>Built for quality, consistency and scale.</h2>
        <p>Four manufacturing plants supply South India with AAC blocks and a growing range of building materials.</p>
        <dl><div><dt>Capacity</dt><dd>1,500 m³ / day</dd></div><div><dt>Plants</dt><dd>4 locations</dd></div></dl>
        <RenaatusImage src={renaatusImage('/images/film/factory-line.jpg')} alt="Renacon plant production line" data-image-reveal />
      </section>
      <section className="manufacturing-gallery" data-reveal>
        <RenaatusImage src="/images/film/factory-aerial.jpg" alt="Renacon aerial factory view" />
        <RenaatusImage src="/images/film/factory-line.jpg" alt="Renacon production line" />
        <RenaatusImage src="/images/film/factory-blocks.jpg" alt="Renacon AAC blocks" />
      </section>
      <section className="plants-section" data-reveal>
        <h2>Four locations. One standard.</h2>
        <article><h3>Arcot</h3><p>Ranipet District, Tamil Nadu</p></article>
        <article><h3>Tirunelveli</h3><p>Gangaikondan, Tamil Nadu</p></article>
        <article><h3>Perundurai</h3><p>SIPCOT, Tamil Nadu</p></article>
        <article><h3>Naidupeta</h3><p>Andhra Pradesh</p></article>
      </section>
      <section className="materials-section" data-reveal>
        <h2>Materials we make</h2>
        <ul>
          {['AAC blocks', 'Rapid wall panels', 'Block adhesives (Renabond)', 'Ready-mix cement plaster (Renaplast)', 'Tile adhesives & grouts', 'Wall putty', 'Brick joint mortar', 'Ready-mix concrete', 'Floor hardeners', 'Fibre cement board', 'M-Sand', 'Bluemetal & aggregates'].map((item, index) => (
            <li key={item} data-index={String(index + 1).padStart(2, '0')}><span>{item}</span></li>
          ))}
        </ul>
      </section>
      <section className="manufacturing-cta">
        <h2>Looking for Renacon materials?</h2>
        <Link className="button button--gold" to="/contact">Talk to the team <ArrowUpRight /></Link>
      </section>
    </main>
  )
}
