import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { links } from '../data.js'
export default function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav">
      <a href="#home" className="brand">Alpha Classic <small>Venture</small></a>
      <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav className={open ? 'open' : ''}>
        {links.map((l) => <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>{l}</a>)}
        <a className="btn gold" href="#contact" onClick={() => setOpen(false)}>Book an Event</a>
      </nav>
    </header>
  )
}
