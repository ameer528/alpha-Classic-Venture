export default function Photo({ src, alt, eager }) {
  return (
    <span className="photo">
      <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} onError={(e) => (e.currentTarget.style.display = 'none')} />
    </span>
  )
}
