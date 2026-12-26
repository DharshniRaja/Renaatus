import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'
import { initPageAnimations } from '../animations/gsap'
import VisualHeader from '../components/VisualHeader'

export default function Projects() {
  const [params] = useSearchParams()
  const [region, setRegion] = useState(params.get('region') === 'international' ? 'International' : params.get('region') === 'india' ? 'India' : 'All')
  const [category, setCategory] = useState('All')
  const ref = useRef(null)

  useEffect(() => {
    const ctx = initPageAnimations(ref.current)
    return () => ctx?.revert()
  }, [region, category])

  const filtered = useMemo(() => projects.filter((project) =>
    (region === 'All' || project.region === region) &&
    (category === 'All' || project.category === category)
  ), [region, category])

  return (
    <main ref={ref} className="inner-page">
      <VisualHeader
        eyebrow="Projects"
        title="Built across India and beyond."
        copy="Homes, public landmarks, roads and bridges, and the plants that make our materials — across India, Maldives and Mauritius."
        image="/images/portfolio/roads.jpg"
        alt="Renaatus infrastructure project"
      />
      <section className="projects-page">
        <div aria-label="Project region filters">
          {['All', 'India', 'International'].map((item) => <button type="button" key={item} onClick={() => setRegion(item)} aria-pressed={region === item}>{item}</button>)}
        </div>
        <div aria-label="Project category filters">
          {['All', 'Residential', 'Infrastructure', 'Manufacturing', 'Public & Institutional'].map((item) => <button type="button" key={item} onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</button>)}
        </div>
        <div className="projects-page__grid">
          {filtered.map((project, index) => <ProjectCard project={project} index={index} key={project.id} />)}
        </div>
        {filtered.length === 0 && <p>No projects match this filter.</p>}
      </section>
    </main>
  )
}
