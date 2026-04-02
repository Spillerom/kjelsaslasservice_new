import { useState, useEffect, useCallback } from 'react'
import './App.css'

const CAROUSEL_SLIDES = [
  {
    url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&q=80',
    alt: 'Låsesmed i arbeid',
    heading: 'Rask hjelp når du trenger det',
    sub: 'Låst ute? Ring oss – vi er der på kort tid.',
  },
  {
    url: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1400&q=80',
    alt: 'Sikker dør med lås',
    heading: 'Trygghet for hjem og bedrift',
    sub: 'Moderne sikkerhetslåser og låssystemer.',
  },
]

function Carousel() {
  const [active, setActive] = useState(0)

  const next = useCallback(() => setActive((i) => (i + 1) % CAROUSEL_SLIDES.length), [])
  const prev = useCallback(() => setActive((i) => (i - 1 + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length), [])

  useEffect(() => {
    const id = setInterval(next, 5000)
    return () => clearInterval(id)
  }, [next])

  return (
    <div className="carousel">
      {CAROUSEL_SLIDES.map((slide, i) => (
        <div
          key={i}
          className={`carousel-slide${i === active ? ' carousel-slide--active' : ''}`}
          aria-hidden={i !== active}
        >
          <img src={slide.url} alt={slide.alt} className="carousel-img" />
          <div className="carousel-overlay" />
          <div className="carousel-caption container">
            <h2>{slide.heading}</h2>
            <p>{slide.sub}</p>
            <a href="tel:+4740099500" className="btn btn-gold">📞 Ring {PHONE}</a>
          </div>
        </div>
      ))}

      <button className="carousel-btn carousel-btn--prev" onClick={prev} aria-label="Forrige bilde">
        &#8249;
      </button>
      <button className="carousel-btn carousel-btn--next" onClick={next} aria-label="Neste bilde">
        &#8250;
      </button>

      <div className="carousel-dots">
        {CAROUSEL_SLIDES.map((_, i) => (
          <button
            key={i}
            className={`carousel-dot${i === active ? ' carousel-dot--active' : ''}`}
            onClick={() => setActive(i)}
            aria-label={`Gå til bilde ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

const PHONE = '400 99 500'
const PHONE_HREF = 'tel:+4740099500'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="container header-inner">
        <div className="logo">
          <span className="logo-icon">🔐</span>
          <div>
            Kjelsås Låsservice
            <span className="logo-sub">Din lokale låsesmed</span>
          </div>
        </div>

        <nav>
          <a href="#tjenester">Tjenester</a>
          <a href="#om-oss">Om oss</a>
          <a href="#kontakt">Kontakt</a>
        </nav>

        <a href={PHONE_HREF} className="header-phone">
          📞 {PHONE}
        </a>

        <button
          className="mobile-menu-btn"
          aria-label="Åpne meny"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span /><span /><span />
        </button>
      </div>

      {menuOpen && (
        <div style={{
          background: 'var(--navy-light)',
          padding: '16px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}>
          <a href="#tjenester" style={{ color: 'rgba(255,255,255,0.85)', fontWeight: 500 }} onClick={() => setMenuOpen(false)}>Tjenester</a>
          <a href="#om-oss" style={{ color: 'rgba(255,255,255,0.85)', fontWeight: 500 }} onClick={() => setMenuOpen(false)}>Om oss</a>
          <a href="#kontakt" style={{ color: 'rgba(255,255,255,0.85)', fontWeight: 500 }} onClick={() => setMenuOpen(false)}>Kontakt</a>
          <a href={PHONE_HREF} style={{ color: 'var(--gold)', fontWeight: 700 }}>📞 {PHONE}</a>
        </div>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div>
          <div className="hero-badge">
            <span>⚡</span> Rask utrykning
          </div>
          <h1>
            Din lokale <span>låsesmed</span> på Kjelsås – alltid klar til å hjelpe
          </h1>
          <p>
            Låst ute? Mistet nøklene? Skadet lås? Vi er tilgjengelige hele dagen og
            rykker raskt ut i Oslo-området. Ring oss nå for profesjonell hjelp.
          </p>
          <div className="hero-actions">
            <a href={PHONE_HREF} className="btn btn-gold">
              📞 Ring {PHONE}
            </a>
            <a href="#kontakt" className="btn btn-outline">
              Send melding
            </a>
          </div>
        </div>

        <div className="hero-card">
          <h3>🔑 Våre løsninger</h3>
          {[
            { icon: '🚪', title: 'Låst ute', desc: 'Rask åpning uten skade' },
            { icon: '🔑', title: 'Mistet nøkler', desc: 'Ny lås eller nøkkel' },
            { icon: '🛡️', title: 'Etter innbrudd', desc: 'Sikring og nytt lås' },
            { icon: '🔒', title: 'Oppgradering', desc: 'Sikkerhetslåser og systemer' },
          ].map((item) => (
            <div key={item.title} className="hero-stat">
              <div className="hero-stat-icon">{item.icon}</div>
              <div className="hero-stat-text">
                <strong>{item.title}</strong>
                <span>{item.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function TrustBar() {
  const items = [
    { icon: '⚡', text: 'Rask responstid' },
    { icon: '✅', text: 'Sertifisert fagmann' },
    { icon: '💰', text: 'Konkurransedyktige priser' },
    { icon: '🌍', text: 'Lokalt i Oslo' },
  ]
  return (
    <div className="trust-bar">
      <div className="container trust-bar-inner">
        {items.map((item) => (
          <div key={item.text} className="trust-item">
            <span>{item.icon}</span>
            <span>{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const SERVICES = [
  {
    icon: '🚪',
    title: 'Døråpning',
    desc: 'Låst ute? Vi rykker raskt ut og åpner døren din uten unødvendig skade på lås eller dør.',
  },
  {
    icon: '🔄',
    title: 'Låsskift',
    desc: 'Vi bytter ut gamle eller kompromitterte låser og monterer nye, trygge løsninger.',
  },
  {
    icon: '📬',
    title: 'Postkasselåser',
    desc: 'Installasjon og utskifting av låser til postkasser – raskt og enkelt.',
  },
  {
    icon: '🛡️',
    title: 'Sikkerhetslåser',
    desc: 'Oppgrader hjemmets sikkerhet med godkjente sikkerhetslåser fra ledende merker.',
  },
  {
    icon: '🔑',
    title: 'Låssystemer',
    desc: 'Levering og montering av komplette låssystemer for bolig og næringseiendom.',
  },
  {
    icon: '🚪',
    title: 'Dørlukkere',
    desc: 'Montering av dørlukkere for enkel og sikker håndtering av inngangsdører.',
  },
]

function Services() {
  return (
    <section className="services" id="tjenester">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Våre tjenester</div>
          <h2 className="section-title">Hva kan vi hjelpe deg med?</h2>
          <p className="section-subtitle">
            Vi tilbyr et bredt spekter av låsesmedtjenester for private og næringsdrivende
            på Kjelsås og i hele Oslo-området.
          </p>
        </div>
        <div className="services-grid">
          {SERVICES.map((s) => (
            <div key={s.title} className="service-card">
              <div className="service-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function WhyUs() {
  return (
    <section className="why-us" id="om-oss">
      <div className="container why-us-inner">
        <div className="why-us-visual">
          <div className="why-big-number">15+</div>
          <div className="why-big-label">År med erfaring</div>
          <ul className="why-list">
            {[
              { title: 'Alltid tilgjengelig', desc: 'Rykker ut hele dagen, alle dager' },
              { title: 'Lokalkunnskap', desc: 'Vi kjenner Kjelsås og Oslo godt' },
              { title: 'Skadeløs åpning', desc: 'Minimal risiko for skade på lås og dør' },
              { title: 'Fast pris', desc: 'Ingen skjulte kostnader – pris avtales på forhånd' },
            ].map((item) => (
              <li key={item.title}>
                <div className="why-check">✓</div>
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.desc}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="why-content">
          <div className="section-label">Hvorfor velge oss?</div>
          <h2 className="section-title">Profesjonell låsesmed du kan stole på</h2>
          <p>
            Kjelsås Låsservice er din lokale partner for alle låsesmeds­behov. Vi
            kombinerer solid fagkunnskap med rask service og ærlig prissetting, slik at
            du alltid vet hva du betaler for.
          </p>
          <div className="why-features">
            {[
              {
                icon: '⚡',
                title: 'Rask utrykning',
                desc: 'Vi er raskt på plass – typisk innen 30–60 minutter i Oslo-området.',
              },
              {
                icon: '🔧',
                title: 'Sertifisert og erfaren',
                desc: 'Autorisert låsesmed med lang erfaring på alle typer låser og dører.',
              },
              {
                icon: '💬',
                title: 'Ærlighet og åpenhet',
                desc: 'Pris avklares alltid før arbeidet starter. Ingen ubehagelige overraskelser.',
              },
            ].map((f) => (
              <div key={f.title} className="why-feature">
                <div className="why-feature-icon">{f.icon}</div>
                <div>
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Testimonial() {
  return (
    <section className="testimonial">
      <div className="container">
        <div className="testimonial-stars">★★★★★</div>
        <blockquote>
          God jobb med konkurransedyktig priser. Tommel opp!
        </blockquote>
        <p className="testimonial-author">— Fornøyd kunde, Oslo</p>
      </div>
    </section>
  )
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="contact" id="kontakt">
      <div className="container contact-inner">
        <div className="contact-info">
          <div className="section-label">Kontakt oss</div>
          <h2>Vi er alltid klare til å hjelpe deg</h2>
          <p>
            Trenger du hjelp raskt? Ring oss direkte. Ønsker du å sende en forespørsel?
            Fyll ut skjemaet, så tar vi kontakt snarest.
          </p>
          <div className="contact-methods">
            <div className="contact-method">
              <div className="contact-method-icon">📞</div>
              <div>
                <h4>Telefon</h4>
                <a href={PHONE_HREF}>{PHONE}</a>
              </div>
            </div>
            <div className="contact-method">
              <div className="contact-method-icon">📍</div>
              <div>
                <h4>Område</h4>
                <p>Kjelsås og Oslo-området</p>
              </div>
            </div>
            <div className="contact-method">
              <div className="contact-method-icon">🕐</div>
              <div>
                <h4>Tilgjengelighet</h4>
                <p>Tilgjengelig hele dagen</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-card">
          <h3>Send oss en melding</h3>
          {submitted ? (
            <div className="form-success">
              ✅ Takk! Vi tar kontakt med deg snarest.
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Navn</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Ditt navn"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">E-post</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="din@epost.no"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="phone">Telefonnummer</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="Ditt telefonnummer"
                  value={form.phone}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Melding</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Beskriv hva du trenger hjelp med..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit" className="form-submit">
                Send melding →
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="logo">
              <span className="logo-icon">🔐</span>
              <div style={{ color: 'white' }}>
                Kjelsås Låsservice
                <span className="logo-sub">Din lokale låsesmed</span>
              </div>
            </div>
            <p>
              Profesjonell låsesmedservice på Kjelsås og i Oslo-området.
              Vi er alltid klare til å hjelpe deg – raskt, trygt og til riktig pris.
            </p>
          </div>
          <div>
            <h4>Tjenester</h4>
            <ul className="footer-links">
              <li><a href="#tjenester">Døråpning</a></li>
              <li><a href="#tjenester">Låsskift</a></li>
              <li><a href="#tjenester">Sikkerhetslåser</a></li>
              <li><a href="#tjenester">Låssystemer</a></li>
              <li><a href="#tjenester">Dørlukkere</a></li>
            </ul>
          </div>
          <div>
            <h4>Kontakt</h4>
            <ul className="footer-links">
              <li><a href={PHONE_HREF}>{PHONE}</a></li>
              <li><a href="#kontakt">Send melding</a></li>
              <li><span>Kjelsås, Oslo</span></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Kjelsås Låsservice. Alle rettigheter forbeholdt.</p>
          <p>Organisasjonsnummer: Kontakt oss for detaljer</p>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Carousel />
        <Hero />
        <TrustBar />
        <Services />
        <WhyUs />
        <Testimonial />
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}
