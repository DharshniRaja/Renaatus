import { useEffect, useRef, useState } from 'react'
import { gsap } from '../animations/gsap'

export default function Preloader() {
  const [visible, setVisible] = useState(true)
  const ref = useRef(null)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = reduceMotion
      ? null
      : gsap.context(() => {
          gsap.fromTo(
            '.preloader__brand',
            { autoAlpha: 0, y: 72 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 1.1,
              delay: 0.15,
              ease: 'power4.out',
              immediateRender: false,
            },
          )
        }, ref)
    const timer = window.setTimeout(() => setVisible(false), 1800)
    return () => {
      window.clearTimeout(timer)
      ctx?.revert()
    }
  }, [])

  if (!visible) return null

  return (
    <div ref={ref} className="preloader" aria-live="polite" aria-label="Loading Renaatus">
      <div className="preloader__mark">
        <span className="preloader__brand">RENAATUS</span>
        <i />
      </div>
      <p>Four generations of building excellence</p>
    </div>
  )
}
