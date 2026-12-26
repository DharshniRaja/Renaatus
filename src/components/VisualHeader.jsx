import RenaatusImage from './RenaatusImage'

export default function VisualHeader({
  eyebrow,
  title,
  copy,
  image,
  alt,
  position = 'center',
}) {
  return (
    <header className="visual-header">
      <div
        className="visual-header__media"
        data-image-reveal
        style={{ '--image-position': position }}
      >
        <RenaatusImage src={image} alt={alt} loading="eager" />
      </div>
      <div className="visual-header__overlay" />
      <div className="visual-header__copy">
        <p className="eyebrow" data-reveal>{eyebrow}</p>
        <h1 data-reveal>{title}</h1>
        <p data-reveal>{copy}</p>
      </div>
    </header>
  )
}
