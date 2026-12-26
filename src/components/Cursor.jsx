import { useEffect, useRef, useState } from 'react'

export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const labelRef = useRef(null)
  const [label, setLabel] = useState('')

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return

    let mouseX = 0
    let mouseY = 0
    let ringX = 0
    let ringY = 0
    let frame

    const move = (event) => {
      mouseX = event.clientX
      mouseY = event.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`
      }
    }

    const animate = () => {
      ringX += (mouseX - ringX) * 0.13
      ringY += (mouseY - ringY) * 0.13
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`
      }
      if (labelRef.current) {
        labelRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`
      }
      frame = requestAnimationFrame(animate)
    }

    const hover = (event) => {
      const target = event.target.closest('[data-cursor]')
      if (!target) {
        document.body.classList.remove('cursor-active')
        setLabel('')
        return
      }
      document.body.classList.add('cursor-active')
      setLabel(target.dataset.cursor || 'Explore')
    }

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', hover)
    frame = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', hover)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="cursor" aria-hidden="true">
      <span ref={dotRef} className="cursor__dot" />
      <span ref={ringRef} className="cursor__ring" />
      <span ref={labelRef} className="cursor__label">{label}</span>
    </div>
  )
}
