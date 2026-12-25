import { useEffect, useRef, useState } from 'react'
import RenaatusImage from './RenaatusImage'
import { gsap } from '../animations/gsap'

export default function ProjectGallery({ images, title }) {
  const [active, setActive] = useState(null)
  const lightboxImageRef = useRef(null)

  useEffect(() => {
    if (active === null) return
    const onKey = (event) => {
      if (event.key === 'Escape') setActive(null)
      if (event.key === 'ArrowRight') setActive((value) => (value + 1) % images.length)
      if (event.key === 'ArrowLeft') setActive((value) => (value - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, images.length])

  useEffect(() => {
    if (active === null || !lightboxImageRef.current) return
    gsap.fromTo(
      lightboxImageRef.current,
      { autoAlpha: 0, x: 24, scale: 0.985 },
      {
        autoAlpha: 1,
        x: 0,
        scale: 1,
        duration: 0.55,
        ease: 'power3.out',
        immediateRender: false,
      },
    )
  }, [active])

  return (
    <>
      <div className="gallery-grid">
        {images.map((image, index) => (
          <button type="button" key={image} onClick={() => setActive(index)}>
            <RenaatusImage src={image} alt={`${title} ${index + 1}`} />
          </button>
        ))}
      </div>
      {active !== null && (
        <section className="gallery-lightbox" role="dialog" aria-modal="true" aria-label={`${title} image viewer`}>
          <button type="button" onClick={() => setActive(null)}>Close</button>
          <button type="button" onClick={() => setActive((active - 1 + images.length) % images.length)}>Previous</button>
          <RenaatusImage ref={lightboxImageRef} src={images[active]} alt={`${title} ${active + 1}`} loading="eager" />
          <button type="button" onClick={() => setActive((active + 1) % images.length)}>Next</button>
          <p>{active + 1} / {images.length}</p>
        </section>
      )}
    </>
  )
}
