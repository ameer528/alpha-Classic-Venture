import { wa } from '../data.js'
import { Phone, MapPin, MessageCircle } from 'lucide-react'
const fields = [['name', 'Full name'], ['phone', 'Phone number', 'tel'], ['type', 'Event type'], ['date', 'Event date', 'date'], ['location', 'Event location'], ['guests', 'Number of guests', 'number']]
export default function Contact() {
  const send = (e) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const lines = [...fields, ['details', 'Additional details']].map(([k, label]) => `${label}: ${d.get(k) || '-'}`)
    location.href = wa(`Hello Alpha Classic Venture, I have an event enquiry.\n\n${lines.join('\n')}`)
  }
  return (
    <section id="contact" className="pad contact">
      <div>
        <h2>Let’s plan your celebration</h2>
        <p><Phone size={18} /> <a href="tel:+2348033319387">+234 803 331 9387</a></p>
        <p><Phone size={18} /> <a href="tel:+2348179956044">+234 817 995 6044</a></p>
        <p><MapPin size={18} /> 4, Abeokuta Expressway, Agege, Lagos, Nigeria.</p>
        <a className="btn gold" href={wa()} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Book on WhatsApp</a>
      </div>
      <form onSubmit={send}>
        {fields.map(([k, label, type = 'text']) => (
          <label key={k}>{label}<input name={k} type={type} min={type === 'number' ? 1 : undefined} required /></label>
        ))}
        <label className="wide">Additional details<textarea name="details" rows="4" /></label>
        <button className="btn solid wide">Continue to WhatsApp</button>
        <small className="wide">WhatsApp opens with your message ready. Press send there to reach us.</small>
      </form>
    </section>
  )
}
