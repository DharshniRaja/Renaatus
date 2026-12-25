import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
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
      <section className="leadership-section">
        <div data-reveal>
          <p className="eyebrow">Leadership & recognition</p>
          <h2>Renaatus in the company of leaders.</h2>
        </div>
        <div className="leadership-grid">
          <article data-reveal>
            <RenaatusImage src="/images/about/record-sushma.jpg" alt="Renaatus leadership with Smt. Sushma Swaraj" />
            <h3>India–Maldives friendship</h3>
            <p>Mr R. P. Selvasundaram and Mr S. Manoj Poosappan with Smt. Sushma Swaraj.</p>
          </article>
          <article data-reveal>
            <RenaatusImage src="/images/about/record-vishwakarma.jpg" alt="Vishwakarma Award presentation" />
            <h3>Vishwakarma Award, 2011</h3>
            <p>Presented by the Construction Industry Development Council, New Delhi.</p>
          </article>
          <article data-reveal>
            <RenaatusImage src="/images/about/record-rob-award.jpg" alt="Road Over Bridge completion memento" />
            <h3>Erode Road Over Bridge, 2019</h3>
            <p>Memento for completing the bridge ahead of schedule.</p>
          </article>
        </div>
      </section>
      <section className="values-section" data-reveal>
        <p>What drives us</p>
        <article><h2>Care</h2><p>Every square foot is planned for the family who will live in it.</p></article>
        <article><h2>Quality</h2><p>Materials we make ourselves and brands we name in writing.</p></article>
        <article><h2>Trust</h2><p>Earned over four generations and 598+ families.</p></article>
        <article><h2>Tradition</h2><p>Vastu-compliant planning that honours timeless values.</p></article>
      </section>
      <section className="group-section" data-reveal>
        <p>The Renaatus Group</p>
        <h2>One family of companies.</h2>
        <p>Monolithic construction, precast systems, canal lining and large-scale, time-bound EPC execution.</p>
        <ul>
          {['Renaatus Procon', 'Renaatus Projects', 'Renaatus Products', 'Renaatus Readymix', 'RPP Bluemetal', 'M&M Agency', 'Renaatus Properties Pvt Ltd, Maldives', 'Renaatus Padmam Properties LLP'].map((company) => <li key={company}>{company}</li>)}
        </ul>
      </section>
      <section className="about-cta" data-reveal>
        <h2>Ready to see Renaatus Varam?</h2>
        <p>Visit the model house in Kalapatti or ask us for the brochure.</p>
        <Link to="/contact">Enquire</Link>
      </section>
    </main>
  )
}
