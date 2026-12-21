import Nav from './components/Nav.jsx'
import Gallery from './components/Gallery.jsx'
import Contact from './components/Contact.jsx'
import Photo from './components/Photo.jsx'
import { img, services, faqs, links, wa } from './data.js'
export default function App() {
  return (
    <>
      <Nav />
      <main>
        <section id="home" className="hero">
          <div>
            <h1>Every Celebration Deserves to Be Extraordinary.</h1>
            <p>From intimate gatherings to grand celebrations, we bring your vision to life through exceptional planning, exquisite catering, and unforgettable experiences.</p>
            <a className="btn gold" href="#services">Explore Our Services</a>
            <a className="btn" href="#contact">Plan Your Event</a>
          </div>
          <div className="arch"><Photo src={img.hero} alt="Elegantly set celebration tables" eager /></div>
        </section>
        <section id="about" className="pad split">
          <h2>More Than Events. We Create Experiences.</h2>
          <div>
            <p className="lead">Alpha Classic Venture turns ordinary occasions into remarkable ones.</p>
            <p>We care about the details your guests notice and the many they never see: how the table is dressed, when the food arrives, whether every glass is filled. From our base in Agege, we bring creativity, quality and attentive service, so you can be a guest at your own celebration.</p>
          </div>
        </section>
        <section id="services" className="pad wine">
          <h2>What we bring to your table</h2>
          <div className="services">
            {services.map(([name, text, src]) => (
              <article key={name}><Photo src={src} alt={name} /><h3>{name}</h3><p>{text}</p></article>
            ))}
          </div>
        </section>
        <section className="feature">
          <Photo src={img.venue} alt="Decorated reception venue" />
          <div>
            <h2>You Imagine It. We Bring It to Life.</h2>
            <p>Weddings, milestone birthdays, naming ceremonies or company dinners: we shape each one around its people.</p>
            <a className="btn gold" href="#contact">Book an Event</a>
          </div>
        </section>
        <Gallery />
        <section className="pad">
          <h2>How it works</h2>
          <ol className="steps">
            <li><h3>Tell Us Your Vision.</h3><p>Share your date, venue, guest count and ideas.</p></li>
            <li><h3>We Plan Every Detail.</h3><p>We agree the menu, styling and schedule with you.</p></li>
            <li><h3>Enjoy an Unforgettable Experience.</h3><p>We set up and serve while you celebrate.</p></li>
          </ol>
        </section>
        <section className="pad faq">
          <h2>Questions, answered</h2>
          <div>{faqs.map(([q, a]) => <details key={q} name="faq"><summary>{q}</summary><p>{a}</p></details>)}</div>
        </section>
        <Contact />
      </main>
      <footer className="pad">
        <div><p className="brand">Alpha Classic <small>Venture</small></p><p>Event planning, catering and celebrations in Lagos.</p></div>
        <div>{links.map((l) => <a key={l} href={`#${l.toLowerCase()}`}>{l}</a>)}</div>
        <div>{services.map(([n]) => <a key={n} href="#services">{n}</a>)}</div>
        <div>
          <a href="tel:+2348033319387">+234 803 331 9387</a><a href="tel:+2348179956044">+234 817 995 6044</a>
          <a href={wa()} target="_blank" rel="noreferrer">WhatsApp us</a>
          <span>4, Abeokuta Expressway, Agege, Lagos, Nigeria.</span>
        </div>
        <p className="copy">© {new Date().getFullYear()} Alpha Classic Venture. All rights reserved.</p>
      </footer>
    </>
  )
}
