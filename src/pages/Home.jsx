import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight, Play } from 'lucide-react'
import ProjectCard from '../components/ProjectCard'
import Magnetic from '../components/Magnetic'
import RenaatusImage from '../components/RenaatusImage'
import RenaatusVideo from '../components/RenaatusVideo'
import { projects, renaatusImage } from '../data/projects'
import { publicAsset } from '../utils/publicAsset'
import {
  initHeroAnimation,
  initHorizontalProjects,
  initPageAnimations,
} from '../animations/gsap'

const heroPoster = publicAsset('/images/film/aerial-context.jpg')

export default function Home() {
  const ref = useRef(null)
  const heroRef = useRef(null)
  const projectsRef = useRef(null)

  useEffect(() => {
    const heroCtx = initHeroAnimation(heroRef.current)
    const pageCtx = initPageAnimations(ref.current)
    const projectCtx = initHorizontalProjects(projectsRef.current)
    return () => {
      heroCtx?.revert()
      pageCtx?.revert()
      projectCtx?.revert()
    }
  }, [])

  return (
    <main ref={ref} className="home">
      <section className="hero" ref={heroRef}>
        <div className="hero__media" data-hero-media>
          <RenaatusImage src={heroPoster} alt="" loading="eager" />
          <RenaatusVideo
            poster={heroPoster}
            sources={[
              { src: publicAsset('/videos/brand-1080.mp4'), media: '(min-width: 1024px)' },
              { src: publicAsset('/videos/brand-720.mp4') },
            ]}
            autoPlay
            muted
            loop
          />
        </div>
        <div className="hero__overlay" />
        <div className="hero__particles" aria-hidden="true">
          {Array.from({ length: 15 }, (_, index) => <i key={index} style={{ '--particle': index }} />)}
        </div>
        <div className="hero__content">
          <p className="hero__kicker" data-hero-item>Renaatus Group · India · Maldives · Mauritius</p>
          <h1 data-hero-item>
            Rooted in Tradition,
            <em>Elevated for Tomorrow.</em>
          </h1>
          <p className="hero__copy" data-hero-item>
            Four generations of building excellence — public landmarks, roads and bridges,
            Renacon materials and homes across three countries.
          </p>
          <div className="hero__actions" data-hero-item>
            <Magnetic>
              <Link className="button button--gold" to="/projects" data-cursor="Explore">
                Explore Projects <ArrowUpRight />
              </Link>
            </Magnetic>
            <Magnetic>
              <Link className="button button--glass" to="/journey" data-cursor="Discover">
                Discover Our Legacy
              </Link>
            </Magnetic>
          </div>
          <dl className="hero__stats" data-hero-item>
            <div><dt>Building since</dt><dd>1974</dd></div>
            <div><dt>Major projects</dt><dd>56</dd></div>
            <div><dt>Countries</dt><dd>3</dd></div>
            <div><dt>Families housed</dt><dd>10,000+</dd></div>
          </dl>
        </div>
        <a className="hero__scroll" href="#introduction" aria-label="Scroll to introduction">
          <span>Scroll to discover</span><ArrowDown />
        </a>
        <span className="hero__line" data-gold-line />
      </section>

      <section className="intro section-dark" id="introduction">
        <div className="section-label" data-reveal>
          <span>01</span><p>Est. 1974 · Erode</p>
        </div>
        <div className="intro__grid">
          <h2 data-reveal>A family name,<br /><em>built over four generations.</em></h2>
          <div className="intro__copy" data-reveal>
            <p>
              Renaatus began with Erode Railway Station and RPP Punkodi Bluemetal. Fifty years on,
              the group delivers EPC construction, makes its own building materials through Renacon,
              and builds homes across India, Maldives and Mauritius.
            </p>
            <p>
              We honour time-tested values — Vastu, honest materials and work finished on schedule —
              while building with the methods of tomorrow.
            </p>
            <Link className="text-link" to="/about" data-cursor="Discover">
              About Renaatus <ArrowUpRight />
            </Link>
          </div>
        </div>
        <div className="stats-ribbon">
          {[
            ['50+', 'Years in construction', 50, '+', 0],
            ['1,000+', 'People across the group', 1000, '+', 0],
            ['56', 'Major projects executed', 56, '', 0],
            ['16.25M', 'Sq. ft constructed', 16.25, 'M', 2],
            ['10,000+', 'Families housed', 10000, '+', 0],
            ['4', 'Manufacturing plants', 4, '', 0],
          ].map(([value, label, counter, suffix, decimals], index) => (
            <div key={label} data-reveal>
              <strong
                data-counter={counter}
                data-suffix={suffix}
                data-decimals={decimals}
              >
                {value}
              </strong>
              <span>{label}</span>
              <i>{String(index + 1).padStart(2, '0')}</i>
            </div>
          ))}
        </div>
      </section>

      <section className="project-showcase" ref={projectsRef}>
        <div className="project-showcase__head">
          <div className="section-label" data-reveal><span>02</span><p>Selected work</p></div>
          <h2 data-reveal>One approach.<br /><em>Many landmarks.</em></h2>
          <p data-reveal>From homes to infrastructure, public buildings and manufacturing — built across India and beyond.</p>
        </div>
        <div className="project-showcase__track" data-project-track>
          {projects.slice(0, 7).map((project, index) => (
            <ProjectCard project={project} index={index} key={project.id} />
          ))}
          <div className="project-showcase__end">
            <p>More work across<br />three countries.</p>
            <Link className="button button--gold" to="/projects" data-cursor="Explore">View all projects</Link>
          </div>
        </div>
      </section>

      <section className="varam">
        <div className="varam__image" data-image-reveal>
          <RenaatusImage src={renaatusImage('/images/varam/elevation-dusk.jpg')} alt="Renaatus Varam twin towers at dusk" />
          <span>Renaatus Varam · Coimbatore</span>
        </div>
        <div className="varam__copy">
          <div className="section-label" data-reveal><span>03</span><p>Now building · Coimbatore</p></div>
          <h2 data-reveal>Renaatus <em>Varam</em></h2>
          <p className="varam__tagline" data-reveal>Rooted in tradition.<br />Elevated for tomorrow.</p>
          <p data-reveal>
            Vastu-compliant 2 and 3 BHK homes across two blocks in Kalapatti — with private rooftop
            gardens, a central clubhouse and little to no shared walls.
          </p>
          <dl data-reveal>
            <div><dt>Homes</dt><dd>144 across 2 blocks</dd></div>
            <div><dt>Configurations</dt><dd>2 & 3 BHK</dd></div>
            <div><dt>Super built-up</dt><dd>1,139–1,407 sq ft</dd></div>
            <div><dt>RERA</dt><dd>TN/11/BUILDING/0202/2025</dd></div>
          </dl>
          <Magnetic>
            <Link className="button button--gold" to="/projects/renaatus-varam" data-cursor="Explore">
              Explore Varam <ArrowUpRight />
            </Link>
          </Magnetic>
        </div>
      </section>

      <section className="film-section">
        <div className="film-section__media" data-image-reveal>
          <RenaatusImage src={renaatusImage('/images/film/living-dining.jpg')} alt="Renaatus Varam interior" />
          <span data-parallax />
        </div>
        <div className="film-section__copy" data-reveal>
          <p className="eyebrow">Walk through the finished home</p>
          <h2>Details that<br /><em>feel like living.</em></h2>
          <p>Oak joinery, hand-glazed tile, amber lighting and full-height glazing — the same finishes specified for every home.</p>
          <Link className="button button--glass" to="/projects/renaatus-varam" data-cursor="View">
            <Play /> View the experience
          </Link>
        </div>
      </section>

      <section className="renacon section-dark">
        <div className="renacon__copy" data-reveal>
          <div className="section-label"><span>04</span><p>House of Renacon</p></div>
          <h2>We make what<br /><em>we build with.</em></h2>
          <p>
            Renacon began making AAC blocks in 2012 — among the earliest in India —
            and every Renaatus home is built with them.
          </p>
          <ul>
            <li>Arcot</li><li>Tirunelveli</li><li>Perundurai</li><li>Naidupeta</li>
          </ul>
          <Link className="text-link" to="/manufacturing" data-cursor="Discover">
            Inside Renacon <ArrowUpRight />
          </Link>
        </div>
        <div className="renacon__media">
          <div className="renacon__image" data-image-reveal>
            <RenaatusImage src={renaatusImage('/images/film/factory-aerial.jpg')} alt="Renacon AAC manufacturing plant" />
          </div>
          <div className="renacon__stat" data-reveal>
            <strong>1,500 m³</strong>
            <span>Per day · Perundurai</span>
          </div>
        </div>
      </section>

      <section
        className="journey-preview"
        style={{ '--journey-image': `url("${publicAsset('/images/journey/erode-junction.jpg')}")` }}
      >
        <div className="section-label" data-reveal><span>05</span><p>Our journey</p></div>
        <h2 data-reveal>From Erode to<br /><em>three countries.</em></h2>
        <p data-reveal>18 milestones across four chapters — the projects, plants and people that shaped Renaatus.</p>
        <div className="journey-preview__years">
          {[
            ['1974', 'The beginning'],
            ['2008', 'Renaatus Group'],
            ['2012', 'Renacon AAC'],
            ['2019', 'Mauritius'],
            ['2026', 'Renaatus Varam'],
          ].map(([year, label], index) => (
            <div key={year} data-timeline>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{year}</strong>
              <p>{label}</p>
            </div>
          ))}
        </div>
        <Link className="button button--outline" to="/journey" data-cursor="Legacy">Explore the timeline</Link>
      </section>

      <section className="awards section-dark">
        <div className="section-label" data-reveal><span>06</span><p>Markers of trust</p></div>
        <h2 data-reveal>13 awards from<br /><em>government and industry.</em></h2>
        <div className="awards__grid">
          {[
            ['2021', 'Lifetime Achievement Award', 'Global Real Estate Congress'],
            ['2019', 'Early completion memento', 'Chief Minister of Tamil Nadu'],
            ['2018', 'South India’s No. 1 AAC Brand', 'Times Network National Awards'],
            ['2011', 'Vishwakarma Award', 'Construction Industry Development Council'],
          ].map(([year, title, source]) => (
            <article key={year} data-reveal>
              <span>{year}</span><h3>{title}</h3><p>{source}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cta">
        <div className="cta__media" data-image-reveal>
          <RenaatusImage src={renaatusImage('/images/film/dining-view.jpg')} alt="Renaatus architectural view" />
        </div>
        <div className="cta__copy" data-reveal>
          <p className="eyebrow">Start a conversation</p>
          <h2>Build the next chapter<br /><em>with Renaatus.</em></h2>
          <p>Talk to us about a project, a partnership or a home.</p>
          <div>
            <Magnetic><Link className="button button--gold" to="/contact" data-cursor="Enquire">Enquire now</Link></Magnetic>
            <a className="button button--glass" href="tel:+919500444222" data-cursor="Call">Call +91 95004 44222</a>
          </div>
        </div>
      </section>

      <section className="video-showcase">
        <div data-reveal>
          <p className="eyebrow">Renaatus film</p>
          <h2>See the story<br /><em>in motion.</em></h2>
          <p>Play the official Renaatus brand film, with controls for desktop and mobile viewing.</p>
        </div>
        <div className="video-showcase__player" data-image-reveal>
          <RenaatusVideo
            src={publicAsset('/videos/brand-1080.mp4')}
            poster={heroPoster}
            controls
            muted={false}
            fallbackAlt="Renaatus architectural film poster"
            audioAvailable={false}
          />
        </div>
      </section>
    </main>
  )
}
