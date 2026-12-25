import { forwardRef, useEffect, useState } from 'react'

const fallback = '/images/film/aerial-context.jpg'

const RenaatusImage = forwardRef(function RenaatusImage({
  src,
  alt,
  fallbackSrc = fallback,
  loading = 'lazy',
  decoding = 'async',
  ...props
}, ref) {
  const [currentSrc, setCurrentSrc] = useState(src)

  useEffect(() => {
    setCurrentSrc(src)
  }, [src])

  const handleError = () => {
    if (currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc)
    }
  }

  return (
    <img
      ref={ref}
      {...props}
      src={currentSrc}
      alt={alt}
      loading={loading}
      decoding={decoding}
      onError={handleError}
    />
  )
})

export default RenaatusImage
