import { useEffect, useRef } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ProjectGallery from '../components/ProjectGallery'
import RenaatusImage from '../components/RenaatusImage'
import Magnetic from '../components/Magnetic'
import { projects } from '../data/projects'
import { initPageAnimations, initProjectDetailAnimation, transitionTo } from '../animations/gsap'

export default function ProjectDetails() {
  const { id } = useParams()
  const project = projects.find((item) => item.id === id)
  const ref = useRef(null)
  const navigate = useNavigate()
  const titleWords = project?.title.split(' ') || []

  useEffect(() => {
    const ctx = initPageAnimations(ref.current)
    const detailCtx = initProjectDetailAnimation(ref.current)
    return () => {
      ctx?.revert()
      detailCtx?.revert()
    }
  }, [id])

  const handleBack = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    transitionTo(navigate, '/projects')
  }

  if (!project) {
    return <main><h1>Project not found</h1><Link to="/projects">Return to projects</Link></main>
  }

  return (
    <main ref={ref} className="inner-page project-detail">
      <header data-project-hero style={{ '--detail-image': `url("${project.image}")` }}>
        <Link to="/projects" onClick={handleBack} data-project-meta>Back to projects</Link>
        <p className="project-detail__category" data-project-meta>
          <span>{project.category}</span>
          <i />
          <span>{project.year}</span>
        </p>
        <h1 data-project-title aria-label={project.title}>
          {titleWords.map((word, index) => (
            <span key={`${word}-${index}`} data-project-word>{word}</span>
          ))}
        </h1>
        <p data-project-meta>{project.description}</p>
      </header>
      <section className="project-detail__overview">
        <div className="project-detail__overview-image" data-project-overview-image>
          <RenaatusImage
            src={project.image}
            alt={`${project.title} project photograph`}
            data-parallax
          />
          <span>{project.location}</span>
        </div>
        <div className="project-detail__overview-copy">
          <p className="eyebrow" data-project-overview-copy>Overview</p>
          <h2 data-project-overview-copy>{project.details || project.description}</h2>
          <p data-project-overview-copy>{project.description}</p>
          <Magnetic>
            <Link className="button button--gold" to="/contact" data-project-overview-copy>
              Enquire about this project
            </Link>
          </Magnetic>
        </div>
      </section>
      <section className="project-detail__metadata">
        <p className="eyebrow">Project information</p>
        <dl>
          <div data-project-meta-row><dt>Location</dt><dd>{project.location}</dd></div>
          <div data-project-meta-row><dt>Category</dt><dd>{project.category}</dd></div>
          <div data-project-meta-row><dt>Year</dt><dd>{project.year}</dd></div>
          <div data-project-meta-row><dt>Status</dt><dd>{project.status}</dd></div>
          {project.facts?.map(([label, value]) => (
            <div key={label} data-project-meta-row><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </section>
      {project.gallery && <section className="project-detail__gallery"><h2 data-reveal>Gallery</h2><ProjectGallery images={project.gallery} title={project.title} /></section>}
      {project.amenities && <section><h2>Community amenities</h2><ul>{project.amenities.map((item) => <li key={item}>{item}</li>)}</ul></section>}
      <section className="project-detail__cta">
        <h2>Interested in {project.title}?</h2>
        <Magnetic><Link className="button button--gold" to="/contact">Start a conversation</Link></Magnetic>
      </section>
    </main>
  )
}
