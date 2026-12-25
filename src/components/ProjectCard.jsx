import { Link, useNavigate } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import RenaatusImage from './RenaatusImage'
import { transitionTo } from '../animations/gsap'

export default function ProjectCard({ project, index = 0 }) {
  const navigate = useNavigate()

  const handleClick = (event) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) return
    event.preventDefault()
    transitionTo(navigate, `/projects/${project.id}`)
  }

  return (
    <article className="project-card" data-reveal style={{ '--card-index': index }}>
      <Link
        to={`/projects/${project.id}`}
        className="project-card__media"
        data-cursor="View Project"
        onClick={handleClick}
      >
        <RenaatusImage src={project.image} alt={project.title} />
        <span className="project-card__status">{project.status}</span>
        <span className="project-card__number">{String(index + 1).padStart(2, '0')}</span>
      </Link>
      <div className="project-card__body">
        <p className="eyebrow">{project.category} · {project.year}</p>
        <h3><Link to={`/projects/${project.id}`} onClick={handleClick}>{project.title}</Link></h3>
        <p className="project-card__location">{project.location}</p>
        <p>{project.description}</p>
        {project.metric && <strong>{project.metric}</strong>}
        <Link className="text-link" to={`/projects/${project.id}`} data-cursor="Explore" onClick={handleClick}>
          View project <ArrowUpRight />
        </Link>
      </div>
    </article>
  )
}
