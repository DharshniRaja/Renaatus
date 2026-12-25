import { useRef } from 'react'

export default function Magnetic({ children, className = '' }) {
  const ref = useRef(null)

  const move = (event) => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const rect = ref.current.getBoundingClientRect()
    const x = event.clientX - rect.left - rect.width / 2
    const y = event.clientY - rect.top - rect.height / 2
    ref.current.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`
  }

  const reset = () => {
    ref.current.style.transform = ''
  }

  return (
    <span ref={ref} className={`magnetic ${className}`} onMouseMove={move} onMouseLeave={reset}>
      {children}
    </span>
  )
}
