import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { renaatusImage } from '../data/projects'
import RenaatusImage from '../components/RenaatusImage'
import VisualHeader from '../components/VisualHeader'
import { initPageAnimations } from '../animations/gsap'

export default function About() {
  const ref = useRef(null)
  useEffect(() => {
    const ctx = initPageAnimations(ref.current)
    return () => ctx?.revert()
  }, [])

  return (
    <main ref={ref} className="inner-page">
      <VisualHeader
        eyebrow="Four generations of building"
        title="About Renaatus"
        copy="Building has been the Renaatus family’s way of life for over 50 years — from Erode Railway Station and RPP to the Renaatus Group founded in 2008."
        image="/images/film/aerial-context.jpg"
        alt="Renaatus project context"
      />
      <section className="inner-page__feature">
        <RenaatusImage src={renaatusImage('/images/film/aerial-context.jpg')} alt="Renaatus project context" data-image-reveal />
        <p className="eyebrow" data-reveal>Our legacy</p>
        <h2 data-reveal>Every square foot should reflect care, quality and trust.</h2>
        <p>Today the group spans EPC construction, Renacon building materials and real estate across India, Maldives and Mauritius.</p>
        <dl>
          <div><dt>Years in construction</dt><dd>50+</dd></div>
          <div><dt>People across the group</dt><dd>1,000+</dd></div>
          <div><dt>Major projects executed</dt><dd>56</dd></div>
          <div><dt>Sq. ft constructed</dt><dd>16.25M</dd></div>
        </dl>
      </section>
      <section className="about-editorial" data-reveal>
        <div className="about-editorial__copy">
          <p className="eyebrow">Built across disciplines</p>
          <h2>Construction, materials and homes — one shared standard.</h2>
          <p>
            Today the Renaatus Group spans EPC construction, Renacon building materials and
            real estate across India, Maldives and Mauritius.
          </p>
          <p>
            The group brings together public infrastructure, residential development and
            manufacturing through a single long-term commitment to quality.
          </p>
        </div>
        <div className="about-editorial__images">
          <RenaatusImage src="/images/film/living-dining.jpg" alt="Renaatus residential interior" />
          <RenaatusImage src="/images/film/factory-aerial.jpg" alt="Renacon manufacturing facility" />
        </div>
      </section>
      <section className="about-cta" data-reveal>
        <h2>Ready to see Renaatus Varam?</h2>
        <p>Visit the model house in Kalapatti or ask us for the brochure.</p>
        <Link className="button button--gold" to="/contact">
          Enquire <ArrowUpRight />
        </Link>
      </section>
    </main>
  )
}
