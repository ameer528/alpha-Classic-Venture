import { useEffect, useRef, useState } from 'react'
import { gallery } from '../data.js'
import Photo from './Photo.jsx'
export default function Gallery() {
  const [i, setI] = useState(0)
  const ref = useRef(null)
  const step = (d) => setI((n) => (n + d + gallery.length) % gallery.length)
  useEffect(() => {
    const key = (e) => ref.current.open && ({ ArrowLeft: () => step(-1), ArrowRight: () => step(1) })[e.key]?.()
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [])
  return (
    <section id="gallery" className="pad">
      <h2>Moments we love to set</h2>
      <div className="grid">
        {gallery.map(([name, src], n) => (
          <button key={name} onClick={() => { setI(n); ref.current.showModal() }}>
            <Photo src={src} alt={name} /><span className="cap">{name}</span>
          </button>
        ))}
      </div>
      <dialog ref={ref} aria-label="Photo viewer">
        <img src={gallery[i][1]} alt={gallery[i][0]} />
        <p>{gallery[i][0]}</p>
        <div>
          <button className="btn" onClick={() => step(-1)}>Previous</button>
          <button className="btn" onClick={() => ref.current.close()}>Close</button>
          <button className="btn" onClick={() => step(1)}>Next</button>
        </div>
      </dialog>
    </section>
  )
}
