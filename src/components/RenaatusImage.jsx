import { forwardRef, useEffect, useState } from 'react'
import { publicAsset } from '../utils/publicAsset'

const fallback = publicAsset('/images/film/aerial-context.jpg')

const RenaatusImage = forwardRef(function RenaatusImage({
  src,
  alt,
  fallbackSrc = fallback,
  loading = 'lazy',
  decoding = 'async',
  ...props
}, ref) {
  const [currentSrc, setCurrentSrc] = useState(publicAsset(src))

  useEffect(() => {
    setCurrentSrc(publicAsset(src))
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
